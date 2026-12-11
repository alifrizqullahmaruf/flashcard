'use client'
import { useProgress } from '@/lib/de/useProgress'
import { useCourse } from './course'

/** Only the headwords are needed on the client: the full Word objects stay on the server. */
export type ProgressCategory = { slug: string; words: string[] }

/**
 * Shared progress bars for the Kartu lists: one for a whole level and one per deck.
 * They use the course context, so DE, EN and JA all read their own FSRS states.
 */
export function LevelProgressBar({ level, cats }: { level: string; cats: ProgressCategory[] }) {
  const { cardStates } = useCourse()
  const data = useProgress(() => {
    let total = 0
    let mastered = 0
    for (const c of cats) {
      const states = cardStates(level, c.slug)
      for (const w of c.words) {
        total++
        if (states[w] === 'hafal') mastered++
      }
    }
    return { total, mastered }
  })
  if (!data || !data.total) return null
  const pct = Math.round((data.mastered / data.total) * 100)
  return (
    <div className="flex flex-col gap-1" aria-label={`${data.mastered} dari ${data.total} kata dikuasai`}>
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-[11px] text-ink-subtle tabular-nums">
        {data.mastered}/{data.total} dikuasai · {pct}%
      </p>
    </div>
  )
}

export function DeckProgressBar({ level, cat }: { level: string; cat: ProgressCategory }) {
  const { cardStates } = useCourse()
  const data = useProgress(() => {
    const states = cardStates(level, cat.slug)
    let mastered = 0
    for (const w of cat.words) if (states[w] === 'hafal') mastered++
    return { total: cat.words.length, mastered }
  })
  const pct = data ? Math.round((data.mastered / Math.max(1, data.total)) * 100) : 0
  return (
    <span className="block h-0.5 rounded-pill bg-bg-soft overflow-hidden" aria-hidden>
      <span className="block h-full bg-ink transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </span>
  )
}
