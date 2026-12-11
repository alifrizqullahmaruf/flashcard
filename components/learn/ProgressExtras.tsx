'use client'
import { Activity, BookOpen, CalendarCheck, CalendarPlus, Flame, GraduationCap, Lock, Target, Volume2, type LucideIcon } from 'lucide-react'
import { useProgress } from '@/lib/de/useProgress'
import type { CourseId } from '@/lib/learn/keys'
import { getRecap, getSettings, getXpState, levelInfo, saveSettings } from '@/lib/learn/engagement'
import { allBadges, TIER_STYLE, type BadgeId, type BadgeMetrics, type BadgeProgress } from '@/lib/learn/badges'
import { playUi } from '@/lib/learn/sound'
import { downloadExamIcs } from '@/lib/learn/ics'

/* ── level & XP ────────────────────────────────────── */

export function XpCard({ course }: { course: CourseId }) {
  const info = useProgress(() => levelInfo(getXpState(course).xp))
  if (!info) return <div className="skeleton h-28 rounded-card-lg" />
  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <p className="de-label">Level</p>
        <span className="text-[11px] font-bold text-ink-subtle">{info.title}</span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-3xl font-semibold tracking-tight leading-none">Lv {info.level}</p>
        <p className="text-[12px] text-ink-muted tabular-nums">
          {info.into}/{info.needed} XP ke level {info.level + 1}
        </p>
      </div>
      <div className="h-1.5 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-[width] duration-500" style={{ width: `${info.pct}%` }} />
      </div>
      <p className="text-[11px] text-ink-subtle">Total {info.xp} XP dari review, pola, konteks, dialog, dan tes.</p>
    </div>
  )
}

/* ── badges ────────────────────────────────────────── */

export function BadgeWall({ metrics }: { metrics: BadgeMetrics }) {
  const badges = allBadges(metrics)
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <p className="de-label">Badge</p>
        <span className="text-[11px] text-ink-subtle">
          {badges.filter((b) => b.tier).length}/{badges.length} terbuka
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {badges.map((b) => (
          <BadgeCard key={b.def.id} b={b} />
        ))}
      </div>
    </section>
  )
}

const BADGE_ICON: Record<BadgeId, LucideIcon> = {
  streak: Flame,
  words: BookOpen,
  reviews: Activity,
  accuracy: Target,
  days: CalendarCheck,
  exams: GraduationCap,
}

function BadgeCard({ b }: { b: BadgeProgress }) {
  const style = b.tier ? TIER_STYLE[b.tier] : null
  const nextLabel = b.nextValue == null ? 'Maksimal' : `${b.value}/${b.nextValue} ${b.def.unit}`
  const Icon = BADGE_ICON[b.def.id]
  return (
    <div className="rounded-card-lg border border-ink-faint bg-surface p-3 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <span
          className="w-9 h-9 rounded-[10px] flex items-center justify-center border"
          style={{ background: style?.soft ?? '#F4F4F5', color: style?.color ?? '#A1A1AA', borderColor: style ? `${style.color}33` : '#E4E4E7' }}
          aria-hidden
        >
          <Icon size={18} strokeWidth={2} />
        </span>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.08em] flex items-center gap-1" style={{ color: style?.color ?? '#A1A1AA' }}>
          {b.tier ? (
            style!.label
          ) : (
            <>
              <Lock size={9} strokeWidth={2.4} /> Terkunci
            </>
          )}
        </span>
      </div>
      <div>
        <p className="text-[13px] font-semibold leading-tight">{b.def.name}</p>
        <p className="text-[11px] text-ink-subtle leading-snug">{b.def.description}</p>
      </div>
      <div className="mt-auto flex flex-col gap-1">
        <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
          <div className="h-full transition-[width] duration-500" style={{ width: `${b.pct * 100}%`, background: style?.color ?? '#A1A1AA' }} />
        </div>
        <p className="text-[10px] text-ink-subtle tabular-nums">{nextLabel}</p>
      </div>
    </div>
  )
}

/* ── weekly recap ──────────────────────────────────── */

export function WeeklyRecap({ course }: { course: CourseId }) {
  const r = useProgress(() => getRecap(course))
  if (!r) return <div className="skeleton h-36 rounded-card-lg" />
  const max = Math.max(10, ...r.rows.map((x) => x.xp))
  return (
    <section className="flex flex-col gap-2">
      <p className="de-label">7 hari terakhir</p>
      <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-semibold tracking-tight leading-none">{r.xp} XP</p>
            <p className="text-[11px] text-ink-subtle mt-1">{r.active} hari aktif · {r.reviews} review · {r.newWords} kata baru</p>
          </div>
          <span className="text-[11px] font-bold text-ink-subtle">{r.active}/7 hari</span>
        </div>
        <div className="flex items-end gap-1.5 h-14">
          {r.rows.map((d) => (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-1" title={`${d.date}: ${d.xp} XP`}>
              <div
                className={`w-full rounded-t ${d.xp ? 'bg-ink' : 'bg-bg-soft'} transition-[height] duration-500`}
                style={{ height: `${Math.max(3, (d.xp / max) * 100)}%` }}
              />
              <span className="text-[9px] text-ink-subtle">
                {new Date(`${d.date}T12:00:00`).toLocaleDateString('id-ID', { weekday: 'narrow' })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── exam plan ─────────────────────────────────────── */

export function PlanCard({
  course,
  targetLabel,
  days,
  wordsLeft,
  examDate,
}: {
  course: CourseId
  targetLabel: string
  days: number | null
  wordsLeft: number
  examDate: string | null | undefined
}) {
  const perDay = days && days > 0 ? Math.ceil(wordsLeft / days) : null
  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
      <p className="de-label">Rencana menuju tes</p>
      <p className="text-sm text-ink-muted">
        Target <b className="text-ink">{targetLabel}</b>
        {days == null ? (
          <> · tanggal tes belum diatur.</>
        ) : days === 0 ? (
          <> · tes hari ini. Fokus ke simulasi dan istirahat.</>
        ) : (
          <>
            {' '}· <b className="text-ink">{days} hari</b> lagi · sisa <b className="text-ink">{wordsLeft}</b> kata di level ini.
          </>
        )}
      </p>
      {perDay != null && days! > 0 && (
        <p className="text-sm text-ink-muted">
          Agar semua kata target selesai sebelum tes: <b className="text-ink">{perDay} kata baru/hari</b>.
        </p>
      )}
      <div className="flex flex-wrap gap-2 pt-1">
        <a href={`/${course}/mulai-belajar`} className="text-[12px] font-bold underline text-ink-muted">
          Ubah tanggal tes
        </a>
        {examDate && (
          <button
            onClick={() => downloadExamIcs('Tes bahasa — Klar', examDate, `Target ${targetLabel}`)}
            className="text-[12px] font-bold text-ink-muted flex items-center gap-1"
          >
            <CalendarPlus size={13} /> Simpan ke kalender
          </button>
        )}
      </div>
    </div>
  )
}

/* ── settings ──────────────────────────────────────── */

export function SettingsCard({ course, examDate }: { course: CourseId; examDate?: string | null }) {
  const s = useProgress(() => getSettings(course))
  if (!s) return <div className="skeleton h-40 rounded-card-lg" />
  return (
    <section className="flex flex-col gap-2">
      <p className="de-label">Preferensi</p>
      <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
        <Toggle
          on={s.sound}
          onChange={(v) => saveSettings(course, { sound: v })}
          title="Suara"
          hint="Bunyi kecil saat jawaban benar, salah, dan naik level."
          action={
            <button onClick={() => playUi(course, 'good')} className="text-[11px] font-bold text-ink-muted flex items-center gap-1" aria-label="Uji suara">
              <Volume2 size={13} /> Uji
            </button>
          }
        />
        <Toggle
          on={s.reminder}
          onChange={(v) => saveSettings(course, { reminder: v })}
          title="Pengingat harian"
          hint="Muncul di Beranda kalau kamu belum belajar setelah jam ini."
          action={
            <input
              type="time"
              value={s.reminderTime}
              disabled={!s.reminder}
              onChange={(e) => saveSettings(course, { reminderTime: e.target.value })}
              className="bg-transparent text-[12px] font-bold text-ink-muted disabled:opacity-40"
              aria-label="Jam pengingat"
            />
          }
        />
        {examDate && (
          <button
            onClick={() => downloadExamIcs('Tes bahasa — Klar', examDate, 'Disimpan dari Klar')}
            className="w-full px-4 py-3 flex items-center gap-3 text-left active:bg-bg-soft"
          >
            <CalendarPlus size={17} className="text-ink-muted" />
            <span className="flex-1 text-sm">Simpan tanggal tes ke kalender</span>
          </button>
        )}
      </div>
      <p className="text-[11px] text-ink-subtle">Pengingat saat ini hanya muncul saat app dibuka; notifikasi push menyusul.</p>
    </section>
  )
}

function Toggle({
  on,
  onChange,
  title,
  hint,
  action,
}: {
  on: boolean
  onChange: (v: boolean) => void
  title: string
  hint: string
  action?: React.ReactNode
}) {
  return (
    <div className="px-4 py-3 flex items-center gap-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium leading-tight">{title}</p>
        <p className="text-[12px] text-ink-subtle leading-snug">{hint}</p>
      </div>
      {action}
      <button
        role="switch"
        aria-checked={on}
        aria-label={title}
        onClick={() => onChange(!on)}
        className={`w-10 h-6 rounded-pill p-0.5 transition-colors ${on ? 'bg-ink' : 'bg-ink-faint'}`}
      >
        <span className={`block w-5 h-5 rounded-pill bg-white transition-transform ${on ? 'translate-x-4' : ''}`} />
      </button>
    </div>
  )
}
