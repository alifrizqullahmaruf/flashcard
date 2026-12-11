'use client'
import { Headphones, PencilLine } from 'lucide-react'
import { CountsCard, RowLink } from '@/components/learn/ui'
import { useProgress } from '@/lib/de/useProgress'
import { jaTodayKind } from '@/lib/ja/context'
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

/** Home card: today's context practice (cloze / dictation alternate by weekday). */
export function JaContextCard() {
  const kind = useProgress(() => jaTodayKind())
  if (!kind) return null
  const isCloze = kind === 'cloze'
  return (
    <RowLink
      href="/ja/konteks"
      icon={isCloze ? <PencilLine size={18} className="text-ink-muted shrink-0" /> : <Headphones size={18} className="text-ink-muted shrink-0" />}
      title={`Latihan konteks · ${isCloze ? 'Kalimat rumpang' : 'Dikte'}`}
      subtitle="±10 menit · kata yang sudah kamu pelajari, di dalam kalimat"
    />
  )
}
