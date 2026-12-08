'use client'
import { CountsCard } from '@/components/learn/ui'
import { useProgress } from '@/lib/de/useProgress'
import { dailyNewTarget, getDueAll, getDueGrammar, getNewWords, getStreak, newLeftToday, newToday } from '@/lib/ja/progress'

/** "Hari ini" card for Klar Japanese — same card as the other courses. */
export function JaTodayCard() {
  const t = useProgress(() => ({
    due: getDueAll().length,
    fresh: getNewWords(newLeftToday()).length,
    gram: getDueGrammar(5).length,
    learnedToday: newToday(),
    target: dailyNewTarget(),
    doneToday: getStreak().doneToday,
  }))
  if (!t) return <div className="skeleton h-44 rounded-card-lg" />
  return (
    <CountsCard
      counts={[
        { n: t.due, label: 'Ulang' },
        { n: t.fresh, label: 'Kata baru' },
        { n: t.gram, label: 'Pola' },
      ]}
      cta={{ href: '/ja/hari-ini', label: t.doneToday ? 'Lanjut belajar' : 'Mulai' }}
      emptyText="Semua beres. Kartu berikutnya muncul saat waktunya diulang."
      footnote={`Kata baru hari ini ${t.learnedToday}/${t.target}`}
    />
  )
}
