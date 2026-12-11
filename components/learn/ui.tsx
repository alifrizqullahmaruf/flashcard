'use client'
/**
 * Shared UI building blocks for every Klar course (Deutsch, English).
 * The markup is Klar Deutsch's original design ("Calm Swiss"): change a block here
 * and both courses change together — that is the point.
 */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, CircleCheck, Flame, Shield } from 'lucide-react'
import { getStreak } from '@/lib/learn/srs'
import type { CourseId } from '@/lib/learn/keys'
import { useProgress } from '@/lib/de/useProgress'

/* ── headings ─────────────────────────────────────── */

/** Small label in the target language + Indonesian title, e.g. "Fortschritt / Progress", "Today / Hari ini". */
export function Heading({ label, title, subtitle, as = 'header' }: { label: string; title: ReactNode; subtitle?: ReactNode; as?: 'header' | 'div' }) {
  const Tag = as
  return (
    <Tag>
      <p className="de-label">{label}</p>
      <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">{title}</h1>
      {subtitle && <p className="text-ink-muted mt-1">{subtitle}</p>}
    </Tag>
  )
}

/** A home/progress section: small label (optionally with a link on the right) + content. */
export function Section({ label, action, children }: { label: string; action?: { href: string; text: string }; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      {action ? (
        <div className="flex items-baseline justify-between">
          <p className="de-label">{label}</p>
          <Link href={action.href} className="text-xs font-medium text-ink-muted">
            {action.text}
          </Link>
        </div>
      ) : (
        <p className="de-label">{label}</p>
      )}
      {children}
    </section>
  )
}

/* ── header chips ─────────────────────────────────── */

/** "Deutsch · A1 ⌄": current course, opens the language picker. */
export function CourseSwitcher({ label }: { label: string }) {
  return (
    <Link href="/mulai" className="text-sm font-medium text-ink-muted flex items-center gap-1">
      {label}
      <ChevronDown size={15} strokeWidth={1.75} />
    </Link>
  )
}

export function StreakChip({ course }: { course: CourseId }) {
  const s = useProgress(() => getStreak(course))
  const n = s?.count ?? 0
  return (
    <span className="text-sm font-medium flex items-center gap-1" title={`Streak harian · ${s?.shields ?? 0} shield`}>
      <Flame size={16} strokeWidth={1.75} className={s?.doneToday ? 'text-[#EA580C]' : 'text-ink-subtle'} fill={s?.doneToday ? 'currentColor' : 'none'} />
      <span className={s?.doneToday ? 'text-ink' : 'text-ink-muted'}>{n}</span>
      {!!s?.shields && (
        <span className="flex items-center gap-0.5 text-ink-subtle text-[12px] font-bold">
          <Shield size={13} strokeWidth={2} />
          {s.shields}
        </span>
      )}
    </span>
  )
}

/* ── cards & rows ─────────────────────────────────── */

const ROW = 'bg-surface border border-ink-faint rounded-card-lg px-4 py-3.5 flex items-center gap-3 active:bg-bg-soft transition-colors'

/** Card-sized link: icon · title + one-line subtitle · chevron. */
export function RowLink({ href, icon, title, subtitle }: { href: string; icon: ReactNode; title: ReactNode; subtitle?: ReactNode }) {
  return (
    <Link href={href} className={ROW}>
      {icon}
      <div className="flex-1 min-w-0">
        <p className="font-medium leading-snug">{title}</p>
        {subtitle && <p className="text-sm text-ink-muted truncate">{subtitle}</p>}
      </div>
      <ChevronRight size={16} strokeWidth={1.75} className="text-ink-subtle shrink-0" />
    </Link>
  )
}

/** "Target ujian" row: name + value ("62% siap", "Band 6,0") + progress bar; links to Progress. */
export function ProgressRow({ href, title, subtitle, value, unit, pct }: { href: string; title: string; subtitle?: string; value: string; unit: string; pct: number }) {
  return (
    <Link href={href} className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3.5 flex flex-col gap-2.5 active:bg-bg-soft transition-colors">
      <div className="flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="font-medium leading-snug truncate">{title}</p>
          {subtitle && <p className="text-[13px] text-ink-subtle truncate">{subtitle}</p>}
        </div>
        <span className="text-sm shrink-0">
          <b className="font-semibold">{value}</b> <span className="text-ink-muted">{unit}</span>
        </span>
        <ChevronRight size={16} strokeWidth={1.75} className="text-ink-subtle shrink-0" />
      </div>
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-all" style={{ width: `${pct}%` }} />
      </div>
    </Link>
  )
}

/** "Hari ini" card: three counters + start button (or an "all done" line) + footnote. */
export function CountsCard({
  counts,
  cta,
  emptyText,
  footnote,
}: {
  counts: { n: number; label: string }[]
  cta: { href: string; label: string } | null
  emptyText: string
  footnote: ReactNode
}) {
  const total = counts.reduce((a, c) => a + c.n, 0)
  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg overflow-hidden">
      <div className="grid grid-cols-3 divide-x divide-ink-faint">
        {counts.map((c) => (
          <div key={c.label} className="py-4 px-2 text-center">
            <p className={`text-[1.75rem] font-semibold leading-none tracking-tight ${c.n ? 'text-ink' : 'text-ink-faint'}`}>{c.n}</p>
            <p className="de-label mt-2">{c.label}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-ink-faint p-3 flex flex-col gap-2">
        {total === 0 || !cta ? (
          <p className="text-sm text-ink-muted flex items-center gap-1.5 px-1 py-1.5">
            <CircleCheck size={16} strokeWidth={1.75} className="text-[#15803D]" />
            {emptyText}
          </p>
        ) : (
          <Link href={cta.href} className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-2">
            {cta.label}
            <span className="text-white/60">· {total}</span>
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
        )}
        <p className="text-[11px] text-ink-subtle text-center">{footnote}</p>
      </div>
    </div>
  )
}

/**
 * Big readiness card (Progress / Ujian): label + large value + bar + a row of stats.
 * Two stats → Progress layout; three → Ujian layout (as in Klar Deutsch).
 */
export function StatHero({
  label,
  value,
  aside,
  pct,
  stats,
  note,
}: {
  label: string
  value: ReactNode
  aside?: ReactNode
  pct: number
  stats: { value: ReactNode; label: string }[]
  note?: ReactNode
}) {
  const three = stats.length === 3
  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg p-5 flex flex-col gap-4">
      {aside ? (
        <div className="flex items-end justify-between">
          <div>
            <p className="de-label">{label}</p>
            <p className="text-5xl font-semibold tracking-tight leading-none mt-2">{value}</p>
          </div>
          {aside}
        </div>
      ) : (
        <div>
          <p className="de-label">{label}</p>
          <p className="text-5xl font-semibold tracking-tight leading-none mt-2">{value}</p>
        </div>
      )}
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
      </div>
      <div className={`grid ${three ? 'grid-cols-3' : 'grid-cols-2'} divide-x divide-ink-faint border-t border-ink-faint pt-3 text-sm`}>
        {stats.map((s, i) => (
          <div key={s.label} className={three ? (i === 0 ? 'pr-2' : i === 2 ? 'pl-2' : 'px-2') : i === 0 ? 'pr-3' : 'pl-3'}>
            <p className={`${three ? 'text-lg' : 'text-xl'} font-semibold`}>{s.value}</p>
            <p className={`${three ? 'text-[11px]' : 'text-xs'} text-ink-muted`}>{s.label}</p>
          </div>
        ))}
      </div>
      {note && <p className="text-[11px] text-ink-subtle">{note}</p>}
    </div>
  )
}

/** Plain bordered list card (rows separated by lines). */
export function ListCard({ children }: { children: ReactNode }) {
  return <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">{children}</div>
}

/* ── onboarding ───────────────────────────────────── */

/** Tappable choice rows with a check on the selected one (goal, destination, daily pace …). */
export function ChoiceList<T extends string | number>({
  items,
  value,
  onPick,
}: {
  items: { id: T; label: string; hint?: string; lead?: ReactNode }[]
  value: T | null
  onPick: (id: T) => void
}) {
  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
      {items.map((x) => (
        <button key={String(x.id)} onClick={() => onPick(x.id)} className="w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-bg-soft transition-colors">
          {x.lead}
          <span className="flex-1">
            <span className="block font-medium">{x.label}</span>
            {x.hint && <span className="block text-[13px] text-ink-subtle">{x.hint}</span>}
          </span>
          {value === x.id && <Check size={18} className="text-ink" />}
        </button>
      ))}
    </div>
  )
}

/** Title + hint at the top of an onboarding step. */
export function StepTitle({ title, hint }: { title: string; hint?: ReactNode }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight leading-tight">{title}</h1>
      {hint && <p className="text-ink-muted text-sm mt-1">{hint}</p>}
    </div>
  )
}

/** Onboarding frame: logo, "Langkah x dari n", progress bar, the step, back / next buttons. */
export function OnboardingFrame({
  logo,
  step,
  steps,
  onBack,
  onNext,
  nextDisabled,
  onDone,
  children,
}: {
  logo: ReactNode
  step: number
  steps: number
  onBack: () => void
  onNext: () => void
  nextDisabled: boolean
  onDone: () => void
  children: ReactNode
}) {
  const last = step === steps - 1
  return (
    <div className="flex flex-col gap-6 min-h-[calc(100dvh-5rem)]">
      <header className="flex items-center justify-between">
        {logo}
        <span className="de-label">
          Langkah {step + 1} dari {steps}
        </span>
      </header>
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-all duration-300" style={{ width: `${((step + 1) / steps) * 100}%` }} />
      </div>

      {children}

      <div className="mt-auto flex gap-2">
        {step > 0 && (
          <button onClick={onBack} className="h-12 px-4 rounded-btn bg-surface border border-ink-faint font-medium btn-press flex items-center gap-1.5">
            <ArrowLeft size={17} />
            Kembali
          </button>
        )}
        {last ? (
          <button onClick={onDone} className="flex-1 h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5">
            Mulai belajar <ArrowRight size={17} />
          </button>
        ) : (
          <button
            onClick={onNext}
            disabled={nextDisabled}
            className="flex-1 h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5 disabled:opacity-40"
          >
            Lanjut <ArrowRight size={17} />
          </button>
        )}
      </div>
    </div>
  )
}

/* ── daily pace (same choice in every course) ─────── */

export type DailyPace = 5 | 10 | 20

export const DAILY_PACE: { n: DailyPace; label: string; hint: string }[] = [
  { n: 5, label: 'Santai', hint: '5 kata baru/hari · ±5 menit' },
  { n: 10, label: 'Normal', hint: '10 kata baru/hari · ±10 menit' },
  { n: 20, label: 'Intensif', hint: '20 kata baru/hari · ±20 menit' },
]

/** "Berapa kata baru per hari?" choice list (5 / 10 / 20). */
export function DailyPacePicker({ value, onChange }: { value: DailyPace; onChange: (n: DailyPace) => void }) {
  return (
    <ChoiceList
      items={DAILY_PACE.map((d) => ({ id: d.n, label: d.label, hint: d.hint, lead: <span className="text-xl font-semibold tracking-tight w-8 tabular-nums">{d.n}</span> }))}
      value={value}
      onPick={onChange}
    />
  )
}
