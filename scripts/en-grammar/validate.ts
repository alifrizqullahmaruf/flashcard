/**
 * Checks Klar English grammar topics (lib/en/grammar) against the spec
 * (docs/plans/ielts-roadmap/03-spec-grammar.md): data shape, answer keys, counts,
 * example blocks that get read aloud.
 *
 * Run:  npx tsx scripts/en-grammar/validate.ts      (exit 1 on any ERROR)
 */
import { EN_GRAMMAR, EN_PRACTICE } from '../../lib/en/grammar'
import { lessonExamples } from '../../lib/de/speech-texts'
import type { Exercise } from '../../lib/de/exercises'

export type Problem = { level: 'ERROR' | 'WARN'; where: string; msg: string }

export function validate(): Problem[] {
  const out: Problem[] = []
  const err = (where: string, msg: string) => out.push({ level: 'ERROR', where, msg })
  const warn = (where: string, msg: string) => out.push({ level: 'WARN', where, msg })

  for (const lv of EN_GRAMMAR) {
    for (const t of lv.topics) {
      const w = `${lv.id}/${t.slug}`
      if (!t.body || t.body.trim().split('\n').length < 40) err(w, 'lesson missing or shorter than 40 lines')
      if (t.summary.length > 60) warn(w, `summary longer than 60 characters (${t.summary.length})`)
      const body = t.body ?? ''
      if (!/### Kesalahan umum/.test(body)) err(w, 'lesson has no "### Kesalahan umum" section')
      if (!/### Untuk IELTS/.test(body)) err(w, 'lesson has no "### Untuk IELTS" section')

      // example lines are read aloud by the English voice
      const ex = lessonExamples(body)
      if (ex.length < 8) err(w, `only ${ex.length} example lines`)
      for (const [en, id] of ex) {
        if (!id) err(w, `example without translation: ${en}`)
        if (/[()]/.test(en)) err(w, `brackets in a spoken example: ${en}`)
        if (/~~/.test(en)) err(w, `wrong (struck) form in a spoken example: ${en}`)
        if (en.split(/\s+/).length > 18) warn(w, `long example (${en.split(/\s+/).length} words): ${en}`)
      }
      for (const block of body.matchAll(/~~~contoh\n([\s\S]*?)~~~/g))
        for (const line of block[1].trim().split('\n')) if ((line.match(/\|/g) ?? []).length !== 1) err(w, `example line needs exactly one |: ${line}`)

      const p = EN_PRACTICE[lv.id]?.[t.slug]
      if (!p) {
        err(w, 'no practice')
        continue
      }
      if (p.items.length < 22 || p.items.length > 30) err(w, `${p.items.length} exercises (want 22–28)`)
      if (p.sections.length < 3 || p.sections.length > 4) err(w, `${p.sections.length} sections (want 3–4)`)
      const types = new Set(p.items.map((x) => x.type))
      if (types.size < 5) err(w, `only ${types.size} exercise types: ${[...types].join(', ')}`)
      for (const s of p.sections) {
        const n = p.items.filter((x) => x.section === s.id)
        if (n.length < 4) err(w, `section ${s.id} has ${n.length} exercises`)
        if (new Set(n.map((x) => x.type)).size < 4) warn(w, `section ${s.id} uses fewer than 4 types`)
      }
      p.items.forEach((x, i) => checkItem(x, `${w}#${i}`, p.sections.map((s) => s.id), err, warn))
    }
  }
  return out
}

function checkItem(x: Exercise, w: string, sections: string[], err: (w: string, m: string) => void, warn: (w: string, m: string) => void) {
  if (!sections.includes(x.section)) err(w, `unknown section ${x.section}`)
  if (!x.explain || x.explain.length < 15) err(w, 'explain missing or too short')
  switch (x.type) {
    case 'mcq':
      if (x.options.length < 2 || x.options.length > 4) err(w, `${x.options.length} options`)
      if (!x.options.includes(x.answer)) err(w, `answer "${x.answer}" not in options`)
      if (new Set(x.options).size !== x.options.length) err(w, 'duplicate options')
      if (x.sentence?.includes('___') && x.sentence.split('___').length !== 2) err(w, 'more than one ___')
      break
    case 'gap':
      if (x.sentence.split('___').length !== 2) err(w, 'gap needs exactly one ___')
      if (!x.answer.length || x.answer.some((a) => !a.trim())) err(w, 'empty answer')
      if (x.answer.some((a) => /[’‘]/.test(a))) warn(w, 'curly apostrophe in answer (grading folds it, but keep keys straight)')
      if (!x.translation) err(w, 'no translation')
      break
    case 'order':
      if (x.tokens.length < 3 || x.tokens.length > 9) err(w, `${x.tokens.length} tokens (want 3–9)`)
      // commas may sit on a different token in another valid order (grading ignores them)
      const bag = (t: string[]) => t.map((s) => s.replace(/,/g, '').toLowerCase()).sort().join('|')
      for (const a of x.alt ?? []) if (bag(a) !== bag(x.tokens)) err(w, `alt uses different tokens: ${a.join(' ')}`)
      if (!x.translation) err(w, 'no translation')
      if (x.start && !x.tokens.includes(x.start)) err(w, `start "${x.start}" not a token`)
      break
    case 'tf':
      if (!x.statement) err(w, 'no statement')
      break
    case 'match':
      if (x.pairs.length < 3 || x.pairs.length > 5) err(w, `${x.pairs.length} pairs`)
      if (new Set(x.pairs.map((p) => p[1])).size !== x.pairs.length) err(w, 'right-hand sides not unique')
      if (new Set(x.pairs.map((p) => p[0])).size !== x.pairs.length) err(w, 'left-hand sides not unique')
      break
  }
}

if (process.argv[1] && /validate\.ts$/.test(process.argv[1])) {
  const problems = validate()
  for (const p of problems) console.log(`${p.level.padEnd(5)} ${p.where.padEnd(24)} ${p.msg}`)
  const topics = EN_GRAMMAR.reduce((n, l) => n + l.topics.length, 0)
  const items = Object.values(EN_PRACTICE).reduce((n, l) => n + Object.values(l).reduce((m, p) => m + p.items.length, 0), 0)
  const errors = problems.filter((p) => p.level === 'ERROR').length
  console.log(`\n${topics} topics · ${items} exercises · ${errors} ERROR · ${problems.length - errors} WARN`)
  process.exit(errors ? 1 : 0)
}
