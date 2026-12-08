/**
 * Checks Klar English Reading content against docs/plans/ielts-roadmap/05-spec-reading.md.
 * Run: npx tsx scripts/en-reading/validate.ts            (everything that exists)
 *      npx tsx scripts/en-reading/validate.ts s1n2 drills/tfng   (only these files)
 * Exit code 1 when a rule is broken.
 */
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { overLimit } from '../../lib/en/tes/check'
import { roman } from '../../lib/en/tes/reading/shared'
import type { Block, Drill, RGroup, Section } from '../../lib/en/tes/reading/types'

const DIR = join(__dirname, '..', '..', 'lib', 'en', 'tes', 'reading')
const RANGE: Record<number, [number, number]> = { 1: [1, 14], 2: [15, 27], 3: [28, 40] }
const WORDS: Record<number, [number, number]> = { 1: [550, 700], 2: [600, 750], 3: [750, 950] }
const KINDS: RGroup['kind'][] = ['tfng', 'headings', 'para', 'match', 'mcq', 'multi', 'gap']
const LETTERS = 'ABCDEFGHIJ'

let errors = 0
const err = (where: string, msg: string) => {
  errors++
  console.log(`  ✗ ${where}: ${msg}`)
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length
const blockWords = (b: Block) => b.passage.paragraphs.reduce((n, p) => n + words(p.text) + (p.heading ? words(p.heading) : 0), 0)
const fullText = (b: Block) => b.passage.paragraphs.map((p) => p.text).join('\n')
const inText = (b: Block, s: string) => b.passage.paragraphs.some((p) => p.text.includes(s))
const inTextLoose = (b: Block, s: string) => fullText(b).toLowerCase().replace(/[’‘]/g, "'").includes(s.toLowerCase().replace(/[’‘]/g, "'"))

function checkQuote(where: string, b: Block, q: string | undefined, required: boolean) {
  if (!q) {
    if (required) err(where, 'quote missing')
    return
  }
  if (!inText(b, q)) err(where, `quote not found verbatim in one paragraph: "${q.slice(0, 60)}…"`)
  const n = words(q)
  if (n < 3 || n > 35) err(where, `quote should be 4–30 words (has ${n})`)
}

/** Numbers asked by a group, in order. */
const nums = (g: RGroup) => (g.kind === 'multi' ? [...g.n] : g.items.map((x) => x.n))

function checkGroup(where: string, b: Block, g: RGroup) {
  const labels = b.passage.paragraphs.map((p) => p.label).filter(Boolean) as string[]
  if (!g.instruction?.trim()) err(where, 'instruction missing')
  const explain = (n: number, e: string) => (!e?.trim() ? err(`${where} q${n}`, 'explain missing') : undefined)
  switch (g.kind) {
    case 'tfng': {
      const ans = new Set(g.items.map((x) => x.answer))
      if (g.items.length < 3) err(where, 'tfng needs at least 3 statements (4–7 in tests)')
      if (g.items.length >= 4 && !(ans.has('TRUE') && ans.has('FALSE') && ans.has('NOT GIVEN'))) err(where, 'tfng group needs TRUE, FALSE and NOT GIVEN')
      for (const it of g.items) {
        explain(it.n, it.explain)
        if (!['TRUE', 'FALSE', 'NOT GIVEN'].includes(it.answer)) err(`${where} q${it.n}`, `bad answer ${it.answer}`)
        checkQuote(`${where} q${it.n}`, b, it.quote, it.answer !== 'NOT GIVEN')
      }
      break
    }
    case 'headings': {
      if (!labels.length) err(where, 'headings need labelled paragraphs')
      if (b.passage.paragraphs.some((p) => p.heading)) err(where, 'paragraph `heading` gives the headings answers away')
      if (g.headings.length < g.items.length + 2) err(where, 'need at least 2 more headings than questions')
      const valid = g.headings.map((_, i) => roman(i))
      const used = new Set<string>()
      for (const it of g.items) {
        explain(it.n, it.explain)
        if (!valid.includes(it.answer)) err(`${where} q${it.n}`, `answer ${it.answer} is not one of ${valid.join(', ')}`)
        if (used.has(it.answer)) err(`${where} q${it.n}`, `heading ${it.answer} used twice`)
        used.add(it.answer)
        const m = /Paragraph ([A-Z])/.exec(it.text)
        if (!m || !labels.includes(m[1])) err(`${where} q${it.n}`, `text should be "Paragraph X" with a real label`)
        checkQuote(`${where} q${it.n}`, b, it.quote, true)
      }
      break
    }
    case 'para':
      if (!labels.length) err(where, 'para needs labelled paragraphs')
      for (const it of g.items) {
        explain(it.n, it.explain)
        if (!labels.includes(it.answer)) err(`${where} q${it.n}`, `answer ${it.answer} is not a paragraph label (${labels.join('')})`)
        checkQuote(`${where} q${it.n}`, b, it.quote, true)
        const p = b.passage.paragraphs.find((x) => x.label === it.answer)
        if (p && it.quote && !p.text.includes(it.quote)) err(`${where} q${it.n}`, `quote is not in paragraph ${it.answer}`)
      }
      break
    case 'match':
      if (g.options.length < g.items.length && !/more than once/i.test(g.instruction)) err(where, 'fewer options than questions (say "You may use any letter more than once")')
      for (const it of g.items) {
        explain(it.n, it.explain)
        if (!LETTERS.slice(0, g.options.length).includes(it.answer) || it.answer.length !== 1) err(`${where} q${it.n}`, `answer ${it.answer} not among options`)
        checkQuote(`${where} q${it.n}`, b, it.quote, true)
      }
      break
    case 'mcq':
      for (const it of g.items) {
        explain(it.n, it.explain)
        if (it.options.length !== 4) err(`${where} q${it.n}`, `mcq needs 4 options (has ${it.options.length})`)
        if (!LETTERS.slice(0, it.options.length).includes(it.answer) || it.answer.length !== 1) err(`${where} q${it.n}`, `answer ${it.answer} not among options`)
        checkQuote(`${where} q${it.n}`, b, it.quote, true)
      }
      break
    case 'multi':
      explain(g.n[0], g.explain)
      if (g.options.length !== 5) err(where, 'multi needs 5 options')
      if (g.n[1] !== g.n[0] + 1) err(where, 'multi numbers must be consecutive')
      if (g.answer.some((a) => !LETTERS.slice(0, g.options.length).includes(a)) || g.answer[0] === g.answer[1]) err(where, 'multi answers must be two different option letters')
      if (!g.quotes || g.quotes.length !== 2) err(where, 'multi needs two quotes')
      else g.quotes.forEach((q, i) => checkQuote(`${where} q${g.n[i]}`, b, q, true))
      break
    case 'gap': {
      const gaps = g.lines.join('\n').match(/\{\{(\d+)\}\}/g)?.map((m) => Number(m.slice(2, -2))) ?? []
      const items = g.items.map((x) => x.n)
      if (gaps.join() !== items.join()) err(where, `gaps in lines (${gaps.join()}) ≠ items (${items.join()})`)
      for (const it of g.items) {
        explain(it.n, it.explain)
        if (!it.answer.length) err(`${where} q${it.n}`, 'no answer')
        for (const a of it.answer) if (overLimit(a, g.limit)) err(`${where} q${it.n}`, `answer "${a}" is over the word limit`)
        if (it.answer[0] && !inTextLoose(b, it.answer[0])) err(`${where} q${it.n}`, `answer "${it.answer[0]}" is not taken from the text`)
        checkQuote(`${where} q${it.n}`, b, it.quote, true)
      }
      break
    }
  }
  return nums(g)
}

function checkBlock(where: string, b: Block) {
  if (!b.passage?.title?.trim()) err(where, 'passage title missing')
  const labels = b.passage.paragraphs.map((p) => p.label).filter(Boolean) as string[]
  if (labels.length && labels.join('') !== LETTERS.slice(0, labels.length)) err(where, `paragraph labels must run A, B, C… (got ${labels.join('')})`)
  for (const p of b.passage.paragraphs) if (/[{}|]/.test(p.text)) err(where, 'text contains { } or |')
  return b.groups.flatMap((g, i) => checkGroup(`${where} group ${i + 1} (${g.kind})`, b, g))
}

function checkSection(file: string, s: Section, expectN: number) {
  if (s.n !== expectN) err(file, `n is ${s.n}, file says ${expectN}`)
  if (!s.context?.trim()) err(file, 'context missing')
  const [lo, hi] = RANGE[expectN]
  const got = s.blocks.flatMap((b, i) => checkBlock(`${file} block ${i + 1}`, b))
  const want = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
  if (got.join() !== want.join()) err(file, `questions must be ${lo}–${hi} in order (got ${got.join(',')})`)
  const w = s.blocks.reduce((n, b) => n + blockWords(b), 0)
  const [min, max] = WORDS[expectN]
  if (w < min || w > max) err(file, `texts have ${w} words, want ${min}–${max}`)
  if (expectN !== 3 && s.blocks.length !== 2) err(file, `section ${expectN} needs 2 blocks`)
  if (expectN === 3 && s.blocks.length !== 1) err(file, 'section 3 needs 1 block')
  console.log(`${file}: ${got.length} questions, ${w} words, ${s.blocks.flatMap((b) => b.groups.map((g) => g.kind)).join(' + ')}`)
  return { words: w, kinds: s.blocks.flatMap((b) => b.groups.map((g) => g.kind)), shortAnswer: s.blocks.some((b) => b.groups.some((g) => g.kind === 'gap' && g.lines.some((l) => /\?\s*\{\{\d+\}\}/.test(l)))) }
}

function checkDrill(file: string, d: Drill) {
  if (!d.title?.trim()) err(file, 'title missing')
  if (d.tips.length < 3 || d.tips.length > 5) err(file, 'tips: 3–5 points')
  const got = checkBlock(file, d.block)
  const want = Array.from({ length: got.length }, (_, i) => i + 1)
  if (got.join() !== want.join()) err(file, `questions must run from 1 (got ${got.join(',')})`)
  if (got.length < 5 || got.length > 7) err(file, `5–7 questions (has ${got.length})`)
  const w = blockWords(d.block)
  if (w < 200 || w > 320) err(file, `text has ${w} words, want 200–320`)
  console.log(`${file}: ${got.length} questions, ${w} words`)
}

async function load<T>(rel: string, name: string): Promise<T | null> {
  const file = join(DIR, `${rel}.ts`)
  if (!existsSync(file)) return null
  return ((await import(pathToFileURL(file).href)) as Record<string, T>)[name] ?? null
}

async function main() {
  const only = process.argv.slice(2)
  const want = (rel: string) => !only.length || only.includes(rel)
  for (const set of ['s1', 's2']) {
    const info = []
    for (const n of [1, 2, 3]) {
      const rel = `${set}n${n}`
      if (!want(rel)) continue
      const s = await load<Section>(rel, 'SECTION')
      if (!s) {
        if (only.length) err(rel, 'file missing')
        continue
      }
      info.push(checkSection(rel, s, n))
    }
    if (info.length === 3) {
      const kinds = new Set(info.flatMap((x) => x.kinds))
      const missing = KINDS.filter((k) => !kinds.has(k))
      if (missing.length) err(set, `set misses question types: ${missing.join(', ')}`)
      if (!info.some((x) => x.shortAnswer)) err(set, 'set needs a short-answer gap group (questions ending in "? {{n}}")')
      const total = info.reduce((n, x) => n + x.words, 0)
      if (total < 2150 || total > 2375) err(set, `set has ${total} words, want 2150–2375`)
      console.log(`${set}: ${total} words in total`)
    }
  }
  for (const id of ['tfng', 'headings', 'para', 'match', 'gap', 'short', 'mcq']) {
    const rel = `drills/${id}`
    if (!want(rel)) continue
    const d = await load<Drill>(rel, 'DRILL')
    if (!d) {
      if (only.length) err(rel, 'file missing')
      continue
    }
    if (d.id !== id) err(rel, `id is ${d.id}`)
    checkDrill(rel, d)
  }
  console.log(errors ? `\n${errors} problem(s)` : '\nall good')
  process.exit(errors ? 1 : 0)
}
main()
