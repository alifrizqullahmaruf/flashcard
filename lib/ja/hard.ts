/** Cards the learner keeps forgetting (FSRS lapse ≥ 4) across every Japanese deck. */
import type { Word } from '@/lib/de/content'
import { getSrs, stateOf } from '@/lib/learn/srs'
import { JA_CATEGORIES } from './content'
import type { JaLevelId } from './levels'

export type HardRef = { level: JaLevelId; cat: string; word: string; w: Word; lapses: number }

export function hardWords(): HardRef[] {
  const out: HardRef[] = []
  for (const [level, cats] of Object.entries(JA_CATEGORIES) as [JaLevelId, (typeof JA_CATEGORIES)[JaLevelId]][]) {
    for (const c of cats) {
      const map = getSrs('ja', level, c.slug)
      for (const w of c.words) {
        const card = map[w.de]
        if (card && stateOf(card) === 'sulit') out.push({ level, cat: c.slug, word: w.de, w, lapses: card.lapses })
      }
    }
  }
  return out.sort((a, b) => b.lapses - a.lapses)
}
