'use client'
import { Headphones, PencilLine } from 'lucide-react'
import { CountsCard, RowLink } from '@/components/learn/ui'
import { todaysKind } from '@/lib/de/context'
import { useProgress } from '@/lib/de/useProgress'
import { dailyNewTarget, getDueAll, getDueGrammar, getNewWords, getStreak, newLeftToday, newToday } from '@/lib/en/progress'

/** "Hari ini" card for Klar English — same card as Klar Deutsch. */
export function EnTodayCard() {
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
        { n: t.gram, label: 'Grammar' },
      ]}
      cta={{ href: '/en/hari-ini', label: t.doneToday ? 'Lanjut belajar' : 'Mulai' }}
      emptyText="Semua beres. Kartu berikutnya muncul saat waktunya diulang."
      footnote={`Kata baru hari ini ${t.learnedToday}/${t.target}`}
    />
  )
}

/** Home row: today's context practice (fill-in / dictation alternate by weekday), like Klar Deutsch. */
export function EnContextCard() {
  const kind = useProgress(() => todaysKind())
  if (!kind) return null
  const isCloze = kind === 'cloze'
  return (
    <RowLink
      href="/en/konteks"
      icon={isCloze ? <PencilLine size={18} className="text-ink-muted shrink-0" /> : <Headphones size={18} className="text-ink-muted shrink-0" />}
      title={`Latihan konteks · ${isCloze ? 'Kalimat rumpang' : 'Dikte'}`}
      subtitle="±10 menit · dikte melatih ejaan untuk Listening"
    />
  )
}
