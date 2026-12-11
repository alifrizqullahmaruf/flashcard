'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Bell, BookOpen, Check, GraduationCap, MessagesSquare, PencilLine, Repeat, Sparkles, Sprout, Type, X } from 'lucide-react'
import { RowLink } from '@/components/learn/ui'
import { Confetti } from '@/components/de/WordFaces'
import { useProgress } from '@/lib/de/useProgress'
import type { CourseId } from '@/lib/learn/keys'
import {
  claimQuest,
  claimedQuests,
  dismissReminder,
  getDailyLog,
  getLastRoute,
  getSettings,
  getXpState,
  levelInfo,
  questProgress,
  questsForDay,
  setLastRoute,
  shouldRemind,
} from '@/lib/learn/engagement'
import { getStreak } from '@/lib/learn/srs'
import { playUi } from '@/lib/learn/sound'

/* ── level chip (header) ───────────────────────────── */

export function LevelChip({ course, href }: { course: CourseId; href: string }) {
  const info = useProgress(() => levelInfo(getXpState(course).xp))
  if (!info) return null
  return (
    <Link href={href} title={`${info.xp} XP · ${info.title}`} className="flex items-center gap-1.5 shrink-0 pb-1">
      <span className="text-[11px] font-extrabold leading-none">Lv {info.level}</span>
      <span className="w-8 h-1 rounded-pill bg-bg-soft overflow-hidden">
        <span className="block h-full bg-ink transition-[width] duration-500" style={{ width: `${info.pct}%` }} />
      </span>
    </Link>
  )
}

/* ── daily quests ──────────────────────────────────── */

const QUEST_ICON = {
  review: Repeat,
  new: Sprout,
  grammar: BookOpen,
  context: PencilLine,
  dialog: MessagesSquare,
  kana: Type,
  section: GraduationCap,
  session: Check,
  sim: GraduationCap,
  quick: Check,
} as const

export function QuestsCard({ course }: { course: CourseId }) {
  const data = useProgress(() => ({
    quests: questsForDay(course),
    log: getDailyLog(course),
    claimed: claimedQuests(course),
  }))
  if (!data) return <div className="skeleton h-40 rounded-card-lg" />
  const done = data.quests.every((q) => data.claimed.includes(q.id))

  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg overflow-hidden">
      <div className="px-4 pt-3 pb-2 flex items-baseline justify-between">
        <p className="de-label">Misi hari ini</p>
        <span className="text-[11px] text-ink-subtle">{data.claimed.length}/3 selesai</span>
      </div>
      <div className="divide-y divide-ink-faint">
        {data.quests.map((q) => {
          const Icon = QUEST_ICON[q.event] ?? Check
          const progress = Math.min(q.target, questProgress(course, q))
          const complete = progress >= q.target
          const claimed = data.claimed.includes(q.id)
          return (
            <div key={q.id} className="px-4 py-2.5 flex items-center gap-3">
              <Icon size={16} className={claimed ? 'text-[#15803D] shrink-0' : 'text-ink-muted shrink-0'} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium leading-tight ${claimed ? 'text-ink-muted line-through' : ''}`}>{q.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex-1 h-1 rounded-pill bg-bg-soft overflow-hidden">
                    <span className="block h-full bg-ink transition-[width] duration-300" style={{ width: `${(progress / q.target) * 100}%` }} />
                  </span>
                  <span className="text-[11px] text-ink-subtle tabular-nums">
                    {progress}/{q.target}
                  </span>
                </div>
              </div>
              {claimed ? (
                <span className="text-[11px] font-extrabold text-[#15803D] flex items-center gap-0.5">
                  <Check size={13} /> OK
                </span>
              ) : complete ? (
                <button
                  onClick={() => {
                    const award = claimQuest(course, q)
                    if (award > 0) playUi(course, 'claim')
                  }}
                  className="h-8 px-3 rounded-pill bg-ink text-white text-[11px] font-extrabold btn-press shrink-0"
                >
                  +{q.reward} XP
                </button>
              ) : (
                <span className="text-[11px] text-ink-subtle shrink-0">+{q.reward} XP</span>
              )}
            </div>
          )
        })}
      </div>
      {done && <p className="px-4 py-2 text-[11px] text-[#15803D]">Semua misi hari ini selesai. Sampai besok!</p>}
    </div>
  )
}

/* ── in-app reminder ───────────────────────────────── */

export function ReminderBanner({ course, href }: { course: CourseId; href: string }) {
  const data = useProgress(() => ({
    show: shouldRemind(course, getStreak(course).doneToday),
    time: getSettings(course).reminderTime,
  }))
  if (!data?.show) return null
  return (
    <div className="rounded-card-lg border border-ink-faint bg-bg-soft px-4 py-3 flex items-center gap-3 slide-up">
      <Bell size={18} className="text-ink shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium leading-tight">Waktunya belajar</p>
        <p className="text-[12px] text-ink-muted">Target pengingatmu {data.time}. 10 menit cukup.</p>
      </div>
      <Link href={href} className="h-9 px-3 rounded-pill bg-ink text-white text-[12px] font-bold btn-press flex items-center">
        Mulai
      </Link>
      <button onClick={() => dismissReminder(course)} aria-label="Tutup pengingat" className="text-ink-subtle p-1">
        <X size={16} />
      </button>
    </div>
  )
}

/* ── continue where you left off ───────────────────── */

export function ContinueCard({ course }: { course: CourseId }) {
  const route = useProgress(() => getLastRoute(course))
  if (!route || route === `/${course}`) return null
  return (
    <RowLink
      href={route}
      icon={<Sparkles size={18} className="text-ink-muted shrink-0" />}
      title="Lanjutkan belajar"
      subtitle="Kembali ke tempat terakhir kamu berhenti"
    />
  )
}

export function TrackLastRoute({ course, route }: { course: CourseId; route: string }) {
  useEffect(() => {
    setLastRoute(course, route)
  }, [course, route])
  return null
}

/* ── XP toast & level up ───────────────────────────── */

type Toast = { id: number; amount: number; level: number; leveledUp: boolean }

export function EngagementToasts() {
  const [toast, setToast] = useState<Toast | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const id = useRef(0)

  useEffect(() => {
    function onEngage(e: Event) {
      const d = (e as CustomEvent<{ course: CourseId; amount: number; level: number; leveledUp: boolean }>).detail
      if (!d || d.amount <= 1) return // kana taps are too small for a toast
      if (d.leveledUp) playUi(d.course, 'levelup')
      id.current++
      setToast((prev) =>
        prev
          ? { ...prev, id: id.current, amount: prev.amount + d.amount, level: d.level, leveledUp: prev.leveledUp || d.leveledUp }
          : { id: id.current, amount: d.amount, level: d.level, leveledUp: d.leveledUp },
      )
      if (timer.current) clearTimeout(timer.current)
      timer.current = setTimeout(() => setToast(null), d.leveledUp ? 3200 : 1800)
    }
    window.addEventListener('klar-engage', onEngage)
    return () => {
      window.removeEventListener('klar-engage', onEngage)
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  if (!toast) return null
  return (
    <div className="fixed inset-x-0 bottom-24 z-[60] flex justify-center pointer-events-none px-4">
      {toast.leveledUp && <Confetti />}
      <div
        key={toast.id}
        className={`rounded-pill px-4 py-2 shadow-lg flex items-center gap-2 pop-in ${
          toast.leveledUp ? 'bg-ink text-white' : 'bg-surface border border-ink-faint text-ink'
        }`}
      >
        <Sparkles size={15} className={toast.leveledUp ? 'text-[#FFD23F]' : 'text-ink-subtle'} />
        <span className="text-sm font-extrabold">
          {toast.leveledUp ? `Naik ke level ${toast.level}!` : `+${toast.amount} XP`}
        </span>
      </div>
    </div>
  )
}
