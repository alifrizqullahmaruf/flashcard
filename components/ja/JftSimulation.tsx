'use client'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CircleCheck, CircleX, Clock, Volume2 } from 'lucide-react'
import { useCourse } from '@/components/learn/course'
import { ChoiceList, StepTitle } from '@/components/learn/ui'
import { haptic } from '@/components/de/WordFaces'
import { EXAM_SECONDS_PER_QUESTION, EXAM_SECTIONS, buildExam, estimateLevel, recordExam, scoreExam, type ExamQuestion, type JaSim } from '@/lib/ja/exam'
import { JA_LEVELS, type JaLevelId } from '@/lib/ja/levels'
import { getJaProfile } from '@/lib/ja/profile'
import { recordEvent } from '@/lib/learn/engagement'
import { playUi } from '@/lib/learn/sound'

type Run = { level: JaLevelId; questions: ExamQuestion[]; endsAt: number }

const LEVEL_CHOICES = JA_LEVELS.filter((l) => l.id !== 'kana')
const sectionOf = (id: string) => EXAM_SECTIONS.find((s) => s.id === id)!

/** JFT-Basic simulation: 4 sections, a timer, no romaji or furigana; results stay out of the card schedule. */
export default function JftSimulation() {
  const { course } = useCourse()
  const [level, setLevel] = useState<JaLevelId>(() => (typeof window === 'undefined' ? 'a22' : (getJaProfile()?.target ?? 'a22')))
  const [run, setRun] = useState<Run | null>(null)
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<JaSim | null>(null)
  const finished = useRef(false)
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  function start() {
    const questions = buildExam(level)
    setRun({ level, questions, endsAt: Date.now() + questions.length * EXAM_SECONDS_PER_QUESTION * 1000 })
    setI(0)
    setAnswers({})
    setResult(null)
    finished.current = false
  }

  function finish(final: Record<string, string>) {
    if (!run || finished.current) return
    finished.current = true
    const { pct, bySection } = scoreExam(run.questions, final)
    setResult(recordExam(run.level, pct, bySection))
    recordEvent(course, 'sim')
    playUi(course, 'claim')
  }

  if (!isClient) return <div className="skeleton h-96 rounded-card-lg" />

  if (!run)
    return (
      <div className="flex flex-col gap-5">
        <StepTitle title="Simulasi JFT-Basic" hint="Seperti tes asli: tanpa romaji, tanpa furigana, dengan batas waktu. Hasilnya tidak mengubah jadwal kartumu." />
        <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint">
          {EXAM_SECTIONS.map((s) => (
            <div key={s.id} className="flex items-center gap-3 px-4 py-3">
              <span className="flex-1">
                <span className="block font-medium">{s.label}</span>
                <span lang="ja" className="block text-xs text-ink-subtle">
                  {s.ja}
                </span>
              </span>
              <span className="text-sm text-ink-muted">±{s.size} soal</span>
            </div>
          ))}
        </div>
        <p className="de-label">Materi sampai level</p>
        <ChoiceList items={LEVEL_CHOICES.map((l) => ({ id: l.id, label: l.label, hint: `skor ${l.score}` }))} value={level} onPick={setLevel} />
        <button onClick={start} className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-2">
          Mulai simulasi <ArrowRight size={17} />
        </button>
      </div>
    )

  if (result) return <Result run={run} answers={answers} sim={result} onAgain={() => setRun(null)} />

  const q = run.questions[i]
  const choose = (opt: string) => {
    const next = { ...answers, [q.qid]: opt }
    setAnswers(next)
    haptic(10)
    if (i + 1 < run.questions.length) setI(i + 1)
    else finish(next)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm text-ink-muted">
        <span>
          {sectionOf(q.section).label} · {i + 1}/{run.questions.length}
        </span>
        <Timer endsAt={run.endsAt} onEnd={() => finish(answers)} />
      </div>
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-all" style={{ width: `${(i / run.questions.length) * 100}%` }} />
      </div>
      <Question key={q.qid} q={q} onChoose={choose} />
    </div>
  )
}

function Timer({ endsAt, onEnd }: { endsAt: number; onEnd: () => void }) {
  const [now, setNow] = useState(() => Date.now())
  const ended = useRef(false)
  const left = Math.max(0, Math.round((endsAt - now) / 1000))
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    if (left === 0 && !ended.current) {
      ended.current = true
      onEnd()
    }
  }, [left, onEnd])
  return (
    <span className={`flex items-center gap-1 tabular-nums ${left < 60 ? 'text-error font-semibold' : ''}`}>
      <Clock size={14} />
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
    </span>
  )
}

function Question({ q, onChoose }: { q: ExamQuestion; onChoose: (o: string) => void }) {
  const { speaker } = useCourse()
  const played = useRef(false)
  useEffect(() => {
    if (q.speak && !played.current) {
      played.current = true
      speaker.speak(q.speak)
    }
  }, [q.speak, speaker])

  return (
    <div className="flex flex-col gap-3 slide-up">
      <div className="paper-card border-2 border-ink-faint rounded-card-lg p-6 flex flex-col gap-3 items-center text-center min-h-[11rem] justify-center">
        <p className="text-sm text-ink-muted">{q.prompt}</p>
        {q.ja && (
          <p lang="ja" className={`${q.ja.length > 12 ? 'text-2xl' : 'text-4xl'} font-medium leading-snug break-words`}>
            {q.ja}
          </p>
        )}
        {q.text && <p className="text-ink-muted">{q.text}</p>}
        {q.speak && (
          <button onClick={() => speaker.speak(q.speak!)} aria-label="Putar lagi" className="w-20 h-20 rounded-pill bg-ink text-white flex items-center justify-center btn-press">
            <Volume2 size={34} />
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 gap-2">
        {q.options.map((o) => (
          <button key={o} lang={q.optionsJa ? 'ja' : undefined} onClick={() => onChoose(o)} className="py-3.5 px-4 rounded-btn border-2 border-ink-faint bg-surface text-left font-medium btn-press">
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function Result({ run, answers, sim, onAgain }: { run: Run; answers: Record<string, string>; sim: JaSim; onAgain: () => void }) {
  const wrong = run.questions.filter((q) => answers[q.qid] !== q.answer)
  const est = estimateLevel(sim.pct)
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface border border-ink-faint rounded-card-lg p-5 flex flex-col gap-3 bounce-in">
        <p className="de-label">Hasil simulasi · {JA_LEVELS.find((l) => l.id === run.level)?.label}</p>
        <p className="text-[2.5rem] font-semibold tracking-tight leading-none">{sim.pct}%</p>
        <p className="text-sm text-ink-muted">
          Perkiraan level: <b className="text-ink">{est.label}</b> ({est.range})
        </p>
        <div className="flex flex-col gap-2">
          {EXAM_SECTIONS.map((s) => {
            const sc = sim.bySection[s.id]
            const pct = sc.total ? Math.round((sc.correct / sc.total) * 100) : 0
            return (
              <div key={s.id} className="flex flex-col gap-1">
                <div className="flex justify-between text-sm">
                  <span>{s.label}</span>
                  <span className="text-ink-muted tabular-nums">
                    {sc.correct}/{sc.total}
                  </span>
                </div>
                <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
                  <div className="h-full bg-ink transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-[12px] text-ink-subtle">Persentase benar dari soal latihan Klar, bukan skor resmi JFT-Basic (10–250). Perkiraan level dihitung dari persentase, bukan konversi resmi.</p>
      </div>

      {wrong.length > 0 && (
        <section className="flex flex-col gap-2">
          <p className="de-label">Yang perlu diulang · {wrong.length}</p>
          <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint stagger-up">
            {wrong.map((q) => (
              <div key={q.qid} className="px-4 py-3 flex gap-3 items-start">
                <CircleX size={16} className="text-error mt-1 shrink-0" />
                <div className="min-w-0">
                  <p lang="ja" className="font-medium break-words">
                    {q.reveal.ja}
                  </p>
                  {q.reveal.romaji && <p className="text-sm text-ink-subtle">{q.reveal.romaji}</p>}
                  <p className="text-sm text-ink-muted">{q.reveal.meaning}</p>
                  <p className="text-xs text-ink-subtle mt-1">
                    Jawabanmu: {answers[q.qid] ?? '—'} · benar: <b>{q.answer}</b>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      {wrong.length === 0 && (
        <p className="text-sm text-ink-muted flex items-center gap-1.5">
          <CircleCheck size={16} className="text-[#15803D]" />
          Semua benar.
        </p>
      )}

      <div className="flex gap-2">
        <Link href="/ja/tes" className="h-12 px-4 rounded-btn bg-surface border border-ink-faint font-medium btn-press flex items-center gap-1.5">
          <ArrowLeft size={17} />
          Tes
        </Link>
        <button onClick={onAgain} className="flex-1 h-12 rounded-btn bg-ink text-white font-medium btn-press">
          Simulasi lagi
        </button>
      </div>
    </div>
  )
}
