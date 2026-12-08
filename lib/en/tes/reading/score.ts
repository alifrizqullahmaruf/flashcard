/** Marking Reading: 1 mark per question, raw /40 → estimated GT band (lib/en/score.ts READING_GT). */
import { readingBandGT } from '@/lib/en/score'
import { markGap, type Mark } from '../check'
import type { Answers, QBase } from '../listening/score'
import { READING_LABEL } from './shared'
import type { Block, RGroup, Section } from './types'

export type { Answers }

export interface RResult extends QBase {
  kind: RGroup['kind']
  /** evidence in the text (none for NOT GIVEN) */
  quote?: string
}

const choice = (given: string | undefined, answer: string): Mark => (!given ? 'blank' : given.trim().toLowerCase() === answer.toLowerCase() ? 'correct' : 'wrong')

export function markGroup(g: RGroup, a: Answers): RResult[] {
  switch (g.kind) {
    case 'gap':
      return g.items.map((it) => ({ n: it.n, kind: g.kind, mark: markGap(a[it.n], it.answer, g.limit), given: a[it.n] ?? '', expected: it.answer[0], explain: it.explain, quote: it.quote }))
    case 'tfng':
      return g.items.map((it) => ({ n: it.n, kind: g.kind, mark: choice(a[it.n], it.answer), given: a[it.n] ?? '', expected: it.answer, explain: it.explain, quote: it.quote }))
    case 'mcq':
    case 'match':
    case 'para':
    case 'headings':
      return g.items.map((it) => ({ n: it.n, kind: g.kind, mark: choice(a[it.n], it.answer), given: a[it.n] ?? '', expected: it.answer, explain: it.explain, quote: it.quote }))
    case 'multi': {
      // two marks, order doesn't matter: one mark per right letter chosen
      const chosen = [a[g.n[0]], a[g.n[1]]].filter(Boolean)
      const hits = chosen.filter((x) => g.answer.includes(x)).length
      const expected = [...g.answer].sort().join(' & ')
      return g.n.map((n, i) => ({
        n,
        kind: 'multi' as const,
        mark: (chosen.length === 0 ? 'blank' : hits > i ? 'correct' : 'wrong') as Mark,
        given: [...chosen].sort().join(' & '),
        expected,
        explain: g.explain,
        quote: g.quotes[i],
      }))
    }
  }
}

export const markBlock = (b: Block, a: Answers) => b.groups.flatMap((g) => markGroup(g, a))
export const markSection = (s: Section, a: Answers) => s.blocks.flatMap((b) => markBlock(b, a))

export const rawScore = (r: { mark: Mark }[]) => r.filter((x) => x.mark === 'correct').length

/** Correct / total per question type, for "where do I lose marks". */
export function byType(r: RResult[]): { kind: RGroup['kind']; label: string; correct: number; total: number }[] {
  const kinds = [...new Set(r.map((x) => x.kind))]
  return kinds.map((kind) => {
    const xs = r.filter((x) => x.kind === kind)
    return { kind, label: READING_LABEL[kind], correct: rawScore(xs), total: xs.length }
  })
}

export const bandFor = (raw: number) => readingBandGT(raw)
