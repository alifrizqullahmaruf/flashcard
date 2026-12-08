'use client'
/**
 * Full Reading test (IELTS General Training, computer-delivered): 3 sections, 40 questions, 60
 * minutes on one clock; answers can be changed anywhere until time runs out, then the test is
 * marked (raw /40 → estimated GT band) with the evidence for every answer.
 */
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { AlertTriangle, ArrowLeft, BookOpen, Clock } from 'lucide-react'
import { bumpStreak } from '@/lib/en/progress'
import { getEnProfile } from '@/lib/en/profile'
import { getReading, READING_MINUTES, sectionNumbers } from '@/lib/en/tes/reading'
import { bandFor, byType, markSection, rawScore, type Answers, type RResult } from '@/lib/en/tes/reading/score'
import { recordReadingSim } from '@/lib/en/tes/store'
import { mmss } from './ListeningPlayer'
import { ReadingWorkspace, type Page } from './ReadingWorkspace'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

type Phase = { kind: 'intro' } | { kind: 'test'; start: number } | { kind: 'result'; results: RResult[]; minutes: number }

function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [active])
  return now
}

export default function ReadingTest({ set }: { set: string }) {
  const test = getReading(set)!
  const pages: Page[] = test.sections.flatMap((s) => s.blocks.map((block) => ({ block, group: `S${s.n}` })))
  const [phase, setPhase] = useState<Phase>({ kind: 'intro' })
  const [answers, setAnswers] = useState<Answers>({})
  const [confirmEnd, setConfirmEnd] = useState(false)

  const now = useNow(phase.kind === 'test')
  const until = phase.kind === 'test' ? phase.start + READING_MINUTES * 60_000 : 0
  const left = phase.kind === 'test' ? Math.max(0, Math.ceil((until - now) / 1000)) : 0
  const answered = Object.values(answers).filter((v) => v.trim()).length

  function finish() {
    if (phase.kind !== 'test') return
    const results = test.sections.flatMap((s) => markSection(s, answers))
    const bySection = test.sections.map((s) => {
      const ns = new Set(sectionNumbers(s))
      return rawScore(results.filter((r) => ns.has(r.n)))
    })
    const raw = rawScore(results)
    const minutes = Math.min(READING_MINUTES, Math.max(1, Math.round((Date.now() - phase.start) / 60_000)))
    recordReadingSim(set, raw, bandFor(raw), bySection, minutes)
    bumpStreak()
    setPhase({ kind: 'result', results, minutes })
    window.scrollTo({ top: 0 })
  }

  // time over → mark the test
  const finishRef = useRef(finish)
  useEffect(() => {
    finishRef.current = finish
  })
  useEffect(() => {
    if (phase.kind !== 'test') return
    const id = setTimeout(() => finishRef.current(), Math.max(0, phase.start + READING_MINUTES * 60_000 - Date.now()))
    return () => clearTimeout(id)
  }, [phase])

  // leaving mid-test loses the answers: ask first
  useEffect(() => {
    if (phase.kind !== 'test') return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [phase.kind])

  const back = (
    <Link href="/en/tes/reading" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
      <ArrowLeft size={16} strokeWidth={2.6} />
      Reading
    </Link>
  )

  if (phase.kind === 'intro')
    return (
      <div className="flex flex-col gap-4">
        {back}
        <div>
          <p className="de-label">Reading · General Training · {test.title}</p>
          <h1 className="font-display font-extrabold text-2xl leading-tight">Simulasi tes lengkap</h1>
        </div>
        <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2 text-[15px]">
          <p className="flex items-center gap-2 font-semibold">
            <BookOpen size={18} />3 section · 40 soal · {READING_MINUTES} menit
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1 text-ink-muted text-sm">
            <li>
              Satu jam untuk semuanya, <b>tanpa waktu tambahan</b>. Saat waktu habis, jawaban langsung dinilai.
            </li>
            <li>Section 1 paling mudah, Section 3 paling panjang. Jangan habiskan lebih dari ±20 menit per section.</li>
            <li>Pindah antara Teks dan Soal dengan tombol di atas. Ketuk kalimat di teks untuk menandainya.</li>
            <li>Ejaan harus benar dan patuhi batas kata (mis. NO MORE THAN TWO WORDS). Huruf besar/kecil tidak penting.</li>
            <li>Soal kosong tidak mengurangi nilai, jadi isi semuanya.</li>
          </ul>
        </div>
        <button
          type="button"
          onClick={() => {
            setPhase({ kind: 'test', start: Date.now() })
            window.scrollTo({ top: 0 })
          }}
          className="h-12 rounded-btn bg-ink text-white font-extrabold btn-press"
        >
          Mulai tes
        </button>
      </div>
    )

  if (phase.kind === 'result')
    return (
      <Result
        set={set}
        pages={pages}
        results={phase.results}
        minutes={phase.minutes}
        answers={answers}
        onRestart={() => {
          setAnswers({})
          setConfirmEnd(false)
          setPhase({ kind: 'intro' })
          window.scrollTo({ top: 0 })
        }}
      />
    )

  const low = left <= 5 * 60
  return (
    <div className="flex flex-col gap-4">
      <ReadingWorkspace
        pages={pages}
        answers={answers}
        onAnswer={(q, v) => setAnswers((a) => ({ ...a, [q]: v }))}
        review={null}
        top={
          <div className={`rounded-card-lg px-3 py-2 flex items-center gap-3 ${low ? 'bg-coral text-white' : 'bg-ink text-white'}`}>
            <Clock size={18} />
            <p className="flex-1 text-sm font-semibold">{answered}/40 terjawab</p>
            <span className="text-lg font-semibold tabular-nums">{mmss(left)}</span>
          </div>
        }
      />

      {confirmEnd ? (
        <div className="bg-coral-soft rounded-card-lg p-4 flex flex-col gap-3">
          <p className="text-sm flex gap-2">
            <AlertTriangle size={18} className="shrink-0 text-coral-deep" />
            Kumpulkan sekarang? {answered < 40 && `Masih ada ${40 - answered} soal kosong.`}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => setConfirmEnd(false)} className="flex-1 h-11 rounded-btn bg-surface border border-ink-faint font-medium">
              Lanjutkan tes
            </button>
            <button type="button" onClick={finish} className="flex-1 h-11 rounded-btn bg-ink text-white font-extrabold">
              Kumpulkan
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirmEnd(true)} className="h-12 rounded-btn bg-surface border border-ink-faint font-medium btn-press">
          Kumpulkan jawaban
        </button>
      )}
    </div>
  )
}

function Result({
  set,
  pages,
  results,
  minutes,
  answers,
  onRestart,
}: {
  set: string
  pages: Page[]
  results: RResult[]
  minutes: number
  answers: Answers
  onRestart: () => void
}) {
  const test = getReading(set)!
  const raw = rawScore(results)
  const band = bandFor(raw)
  const target = useMemo(() => getEnProfile()?.target.reading ?? null, [])
  const review = Object.fromEntries(results.map((r) => [r.n, r]))
  const types = byType(results).sort((a, b) => a.correct / a.total - b.correct / b.total)

  return (
    <div className="flex flex-col gap-4">
      <Link href="/en/tes/reading" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Reading
      </Link>
      <div className="rounded-card-lg bg-ink text-white p-5 flex flex-col gap-1">
        <p className="text-sm opacity-80">
          Hasil Reading GT · {test.title} · {minutes} menit
        </p>
        <p className="text-4xl font-semibold tabular-nums">
          {raw}
          <span className="text-xl opacity-70">/40</span>
        </p>
        <p className="text-lg">
          Perkiraan band <b>{fmt(band)}</b>
          {target != null && (
            <span className="opacity-80">
              {' '}
              · target {fmt(target)} {band >= target ? '✓ tercapai' : `(kurang ${fmt(target - band)})`}
            </span>
          )}
        </p>
        <p className="text-[11px] opacity-70 mt-1">Perkiraan dari tabel skor General Training; bukan nilai resmi IELTS.</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {test.sections.map((s) => {
          const ns = new Set(sectionNumbers(s))
          return (
            <div key={s.n} className="bg-surface border border-ink-faint rounded-card p-2 text-center">
              <p className="text-[11px] text-ink-muted">Section {s.n}</p>
              <p className="font-semibold tabular-nums">
                {rawScore(results.filter((r) => ns.has(r.n)))}/{ns.size}
              </p>
            </div>
          )
        })}
      </div>

      <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
        <p className="de-label">Per jenis soal (terlemah di atas)</p>
        {types.map((t) => (
          <div key={t.kind} className="flex items-center gap-3 text-sm">
            <span className="flex-1">{t.label}</span>
            <div className="w-24 h-2 rounded-full bg-bg-soft overflow-hidden">
              <div className="h-full bg-ink" style={{ width: `${(t.correct / t.total) * 100}%` }} />
            </div>
            <span className="w-10 text-right tabular-nums font-semibold">
              {t.correct}/{t.total}
            </span>
          </div>
        ))}
        {types[0] && types[0].correct < types[0].total && (
          <p className="text-[13px] text-ink-muted mt-1">
            Latih dulu jenis terlemah di <Link href="/en/tes/reading" className="underline font-semibold">Latihan dasar</Link>.
          </p>
        )}
      </div>

      <p className="de-label mt-2">Pembahasan</p>
      <ReadingWorkspace pages={pages} answers={answers} onAnswer={() => {}} review={review} />

      <button type="button" onClick={onRestart} className="h-12 rounded-btn bg-surface border border-ink-faint font-medium btn-press">
        Ulangi tes ini
      </button>
    </div>
  )
}
