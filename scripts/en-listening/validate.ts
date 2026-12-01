/**
 * Checks the Klar English Listening tests against docs/plans/ielts-roadmap/04-spec-listening.md.
 * Run:  npx tsx scripts/en-listening/validate.ts      (exit 1 on any ERROR)
 */
import { LISTENING, groupNumbers } from '../../lib/en/tes/listening'
import { overLimit } from '../../lib/en/tes/check'
import type { Part } from '../../lib/en/tes/listening/types'

export type Problem = { level: 'ERROR' | 'WARN'; where: string; msg: string }

const WORDS: Record<number, [number, number]> = { 1: [600, 750], 2: [650, 800], 3: [700, 850], 4: [750, 900] }
const letters = (n: number) => 'ABCDEFGHIJ'.slice(0, n).split('')

/** Spoken words in a part, narrator excluded. */
export function wordCount(p: Part): number {
  return p.script.reduce((n, l) => ('text' in l && l.who !== 'narrator' ? n + l.text.split(/\s+/).filter(Boolean).length : n), 0)
}

export function validatePart(p: Part, where: string, first: number): Problem[] {
  const out: Problem[] = []
  const err = (msg: string) => out.push({ level: 'ERROR', where, msg })
  const warn = (msg: string) => out.push({ level: 'WARN', where, msg })

  if (!p.context) err('no context')
  const nums = p.groups.flatMap(groupNumbers)
  const want = Array.from({ length: 10 }, (_, i) => first + i)
  if (nums.join(',') !== want.join(',')) err(`questions ${nums.join(',')} — want ${first}–${first + 9} in order`)

  const voices = Object.values(p.speakers).map((s) => s.voice)
  if (new Set(voices).size !== voices.length) err('two speakers share a voice')
  const tagged = new Set<number>()
  const order: number[] = []
  for (const l of p.script) {
    if ('pause' in l) {
      if (l.pause < 3 || l.pause > 30) warn(`pause ${l.pause}s`)
      continue
    }
    if (l.who !== 'narrator' && !p.speakers[l.who]) err(`unknown speaker "${l.who}"`)
    if (!l.text.trim()) err('empty line')
    if (/\b(Dr|St|approx|e\.g|i\.e|etc)\./.test(l.text)) warn(`abbreviation may be read oddly: ${l.text.slice(0, 60)}`)
    if (/\d{5,}/.test(l.text)) warn(`long digit string (write it as words): ${l.text.slice(0, 60)}`)
    for (const q of l.q ?? []) {
      if (!want.includes(q)) err(`line tagged with q${q}, not in this part`)
      tagged.add(q)
      order.push(q)
    }
  }
  for (const n of want) if (!tagged.has(n)) err(`no script line tagged q${n}`)
  // answers come in question order within a group (not required for match / choose-two)
  for (const g of p.groups) {
    if (g.kind === 'multi' || g.kind === 'match') continue
    const gn = groupNumbers(g)
    const firsts = gn.map((n) => order.indexOf(n))
    if (firsts.some((x, i) => i > 0 && x < firsts[i - 1])) warn(`answers for ${gn.join(',')} not heard in order`)
  }
  const wc = wordCount(p)
  const [lo, hi] = WORDS[p.n]
  if (wc < lo * 0.9 || wc > hi * 1.1) err(`script has ${wc} words (want ${lo}–${hi})`)
  else if (wc < lo || wc > hi) warn(`script has ${wc} words (want ${lo}–${hi})`)

  for (const g of p.groups) {
    if (!g.instruction) err('group without instruction')
    if (g.kind === 'gap') {
      const text = g.lines.join('\n')
      for (const it of g.items) {
        if ((text.match(new RegExp(`\\{\\{${it.n}\\}\\}`, 'g')) ?? []).length !== 1) err(`gap {{${it.n}}} must appear once in lines`)
        if (!it.answer.length) err(`q${it.n}: no answer`)
        for (const a of it.answer) if (overLimit(a, g.limit)) err(`q${it.n}: answer "${a}" over the word limit`)
        if (!it.explain || it.explain.length < 15) err(`q${it.n}: explain missing/short`)
      }
      const rows = g.lines.filter((l) => l.includes(' | '))
      if (rows.length && rows.some((r) => r.split(' | ').length !== rows[0].split(' | ').length)) err('table rows with different column counts')
    } else if (g.kind === 'mcq') {
      for (const it of g.items) {
        if (it.options.length !== 3) err(`q${it.n}: ${it.options.length} options (want 3)`)
        if (!letters(it.options.length).includes(it.answer)) err(`q${it.n}: answer ${it.answer} not an option letter`)
        if (!it.explain || it.explain.length < 15) err(`q${it.n}: explain missing/short`)
      }
    } else if (g.kind === 'multi') {
      if (g.options.length !== 5) err(`multi ${g.n}: ${g.options.length} options (want 5)`)
      if (g.answer[0] === g.answer[1] || g.answer.some((a) => !letters(g.options.length).includes(a))) err(`multi ${g.n}: bad answers`)
      if (g.n[1] !== g.n[0] + 1) err(`multi numbers ${g.n} not consecutive`)
      if (!g.explain || g.explain.length < 15) err(`multi ${g.n}: explain missing/short`)
    } else if (g.kind === 'match') {
      if (g.options.length <= g.items.length) err('match needs more options than questions')
      for (const it of g.items) if (!letters(g.options.length).includes(it.answer)) err(`q${it.n}: answer ${it.answer} not an option letter`)
      if (new Set(g.items.map((x) => x.answer)).size !== g.items.length) warn('match: two questions share an answer letter')
    } else if (g.kind === 'map') {
      const onMap = g.map.shapes.map((s) => s.letter).filter(Boolean) as string[]
      if (onMap.length <= g.items.length) err('map needs more letters than questions')
      if (new Set(onMap).size !== onMap.length) err('map letter used twice')
      for (const it of g.items) if (!onMap.includes(it.answer)) err(`q${it.n}: letter ${it.answer} not on the map`)
      if (new Set(g.items.map((x) => x.answer)).size !== g.items.length) err('map: two questions share a letter')
      for (const s of g.map.shapes) if (s.x < 0 || s.y < 0 || s.x + s.w > g.map.w || s.y + s.h > g.map.h) err(`shape outside the map: ${s.label ?? s.letter ?? s.kind}`)
    }
  }
  return out
}

export function validate(): Problem[] {
  const out: Problem[] = []
  for (const t of LISTENING) t.parts.forEach((p, i) => out.push(...validatePart(p, `${t.id}/p${i + 1}`, i * 10 + 1)))
  return out
}

if (process.argv[1] && /validate\.ts$/.test(process.argv[1])) {
  const problems = validate()
  for (const p of problems) console.log(`${p.level.padEnd(5)} ${p.where.padEnd(8)} ${p.msg}`)
  const errors = problems.filter((p) => p.level === 'ERROR').length
  console.log(`\n${LISTENING.length} sets · ${errors} ERROR · ${problems.length - errors} WARN`)
  process.exit(errors ? 1 : 0)
}
