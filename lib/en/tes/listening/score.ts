/** Marking a Listening part or test: 1 mark per question, raw /40 → estimated band (lib/en/score.ts). */
import { listeningBand } from '@/lib/en/score'
import { markGap, type Mark } from '../check'
import { GROUP_LABEL } from './index'
import type { Group, Part } from './types'

/** What the learner entered: question number → typed text or chosen letter. */
export type Answers = Record<number, string>

/** What a question's review needs, in Listening and Reading. */
export interface QBase {
  n: number
  mark: Mark
  given: string
  /** the correct answer as shown in review */
  expected: string
  explain: string
}

export interface QResult {
  n: number
  kind: Group['kind']
  mark: Mark
  given: string
  /** the correct answer as shown in review */
  expected: string
  explain: string
}

const LETTERS = 'ABCDEFGHIJ'
export const letter = (i: number) => LETTERS[i]

export function markGroup(g: Group, a: Answers): QResult[] {
  const choice = (n: number, answer: string, explain: string): QResult => {
    const given = a[n] ?? ''
    return { n, kind: g.kind, mark: !given ? 'blank' : given === answer ? 'correct' : 'wrong', given, expected: answer, explain }
  }
  switch (g.kind) {
    case 'gap':
      return g.items.map((it) => ({ n: it.n, kind: 'gap', mark: markGap(a[it.n], it.answer, g.limit), given: a[it.n] ?? '', expected: it.answer[0], explain: it.explain }))
    case 'mcq':
    case 'match':
    case 'map':
      return g.items.map((it) => choice(it.n, it.answer, it.explain))
    case 'multi': {
      // two marks, order doesn't matter: one mark per right letter chosen
      const chosen = [a[g.n[0]], a[g.n[1]]].filter(Boolean)
      const hits = chosen.filter((x) => g.answer.includes(x)).length
      const expected = [...g.answer].sort().join(' & ')
      return g.n.map((n, i) => ({
        n,
        kind: 'multi' as const,
        mark: (chosen.length === 0 ? 'blank' : hits > i ? 'correct' : 'wrong') as Mark,
        given: chosen.sort().join(' & '),
        expected,
        explain: g.explain,
      }))
    }
  }
}

export const markPart = (p: Part, a: Answers) => p.groups.flatMap((g) => markGroup(g, a))

export const rawScore = (r: QResult[]) => r.filter((x) => x.mark === 'correct').length

/** Correct / total per question type, for "where do I lose marks". */
export function byType(r: QResult[]): { kind: Group['kind']; label: string; correct: number; total: number }[] {
  const kinds = [...new Set(r.map((x) => x.kind))]
  return kinds.map((kind) => {
    const xs = r.filter((x) => x.kind === kind)
    return { kind, label: GROUP_LABEL[kind], correct: rawScore(xs), total: xs.length }
  })
}

export const bandFor = (raw: number) => listeningBand(raw)
