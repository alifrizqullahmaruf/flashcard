'use client'
import { BookOpen, Headphones, PencilLine } from 'lucide-react'
import { todaysKind } from '@/lib/de/context'
import { LEVELS } from '@/lib/de/content'
import { dailyNewTarget, getDueAll, getDueGrammar, getNewWords, getStreak, getTopicStatus, levelReadiness, newLeftToday, newToday, topicStage } from '@/lib/de/progress'
import { useProgress } from '@/lib/de/useProgress'
import { CountsCard, ProgressRow, RowLink, StreakChip as SharedStreakChip } from '@/components/learn/ui'

export function StreakChip() {
  return <SharedStreakChip course="de" />
}

export function TodayCard() {
  const t = useProgress(() => ({
    due: getDueAll().length,
    fresh: getNewWords(newLeftToday()).length,
    learnedToday: newToday(),
    target: dailyNewTarget(),
    gram: getDueGrammar(5).length,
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
      cta={{ href: '/de/hari-ini', label: t.doneToday ? 'Lanjut belajar' : 'Mulai' }}
      emptyText="Semua beres. Kartu berikutnya muncul saat waktunya diulang."
      footnote={`Kata baru hari ini ${t.learnedToday}/${t.target}`}
    />
  )
}

/** First grammar topic that is not mastered yet. */
export function NextTopicCard() {
  const lv = LEVELS[0]
  const ready = lv.topics.filter((t) => t.body)
  // null = not loaded yet (server render); { slug: null } = everything mastered
  const res = useProgress(() => ({ slug: ready.find((t) => topicStage(getTopicStatus(lv.id, t.slug)) !== 'dikuasai')?.slug ?? null }))
  const allDone = res !== null && res.slug === null
  const t = allDone ? null : (ready.find((x) => x.slug === res?.slug) ?? ready[0])
  return (
    <RowLink
      href={t ? `/de/materi/${lv.id}/${t.slug}` : '/de/materi'}
      icon={<BookOpen size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
      title={allDone ? 'Semua materi A1 yang tersedia sudah dikuasai' : (t?.title ?? ready[0].title)}
      subtitle={allDone ? 'Materi berikutnya segera hadir.' : (t?.summary ?? ready[0].summary)}
    />
  )
}

/** "Target ujian" row: exam name + readiness %, links to Progress. */
export function ReadinessRow() {
  const lv = LEVELS[0]
  const r = useProgress(() => levelReadiness(lv.id))
  const pct = r?.pct ?? 0
  return <ProgressRow href="/de/progress" title={lv.exam.split(':')[0]} subtitle={lv.exam.split(':')[1]?.trim()} value={r ? `${pct}%` : '–'} unit="siap" pct={pct} />
}

/** Home card: today's context practice (cloze / dictation alternate by weekday). */
export function ContextCard() {
  const kind = useProgress(() => todaysKind())
  if (!kind) return null
  const isCloze = kind === 'cloze'
  return (
    <RowLink
      href="/de/konteks"
      icon={isCloze ? <PencilLine size={18} className="text-ink-muted shrink-0" /> : <Headphones size={18} className="text-ink-muted shrink-0" />}
      title={`Latihan konteks · ${isCloze ? 'Kalimat rumpang' : 'Dikte'}`}
      subtitle="±10 menit · kata yang sudah kamu pelajari, di dalam kalimat"
    />
  )
}
