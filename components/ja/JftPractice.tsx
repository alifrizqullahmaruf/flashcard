'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, CircleX, Volume2 } from 'lucide-react'
import { useCourse } from '@/components/learn/course'
import { ChoiceList, StepTitle } from '@/components/learn/ui'
import { haptic } from '@/components/de/WordFaces'
import { EXAM_SECTIONS, buildSectionPractice, practiceBest, recordPractice, type ExamQuestion, type ExamSection } from '@/lib/ja/exam'
import { JA_LEVELS, type JaLevelId } from '@/lib/ja/levels'
import { getJaProfile } from '@/lib/ja/profile'
import { recordEvent } from '@/lib/learn/engagement'
import { playUi } from '@/lib/learn/sound'

const LEVEL_CHOICES = JA_LEVELS.filter((l) => l.id !== 'kana')
const sectionInfo = (id: ExamSection) => EXAM_SECTIONS.find((s) => s.id === id)!

/** One JFT-Basic section at a time: untimed practice with immediate feedback and a best score. */
export default function JftPractice({ section }: { section: ExamSection }) {
  const info = sectionInfo(section)
  const { course } = useCourse()
  const [level, setLevel] = useState<JaLevelId>(() => (typeof window === 'undefined' ? 'a22' : (getJaProfile()?.target ?? 'a22')))
  const [questions, setQuestions] = useState<ExamQuestion[] | null>(null)
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<string | null>(null)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState(false)

  function start() {
    setQuestions(buildSectionPractice(level, section))
    setI(0)
    setPick(null)
    setCorrect(0)
    setDone(false)
  }

  if (!questions)
    return (
      <div className="flex flex-col gap-5">
        <Link href="/ja/tes" className="text-sm font-medium text-ink-muted flex items-center gap-1 w-fit">
          <ArrowLeft size={16} />
          Tes
        </Link>
        <StepTitle title={`Latihan ${info.label}`} hint={`${info.ja} · soal pilihan ganda tanpa batas waktu, dengan pembahasan.`} />
        <p className="de-label">Materi sampai level</p>
        <ChoiceList items={LEVEL_CHOICES.map((l) => ({ id: l.id, label: l.label, hint: `skor ${l.score}` }))} value={level} onPick={setLevel} />
        <button onClick={start} className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-2">
          Mulai latihan <ArrowRight size={17} />
        </button>
      </div>
    )

  if (done) {
    const pct = questions.length ? Math.round((correct / questions.length) * 100) : 0
    const best = practiceBest(level, section)?.best ?? pct
    return (
      <div className="flex flex-col gap-5">
        <div className="bg-surface border border-ink-faint rounded-card-lg p-5 flex flex-col gap-2 items-start bounce-in">
          <p className="de-label">
            {info.label} · {JA_LEVELS.find((l) => l.id === level)?.label}
          </p>
          <p className="text-[2.5rem] font-semibold tracking-tight leading-none">{pct}%</p>
          <p className="text-sm text-ink-muted">
            {correct} benar dari {questions.length} soal · skor terbaikmu {best}%
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/ja/tes" className="h-12 px-4 rounded-btn bg-surface border border-ink-faint font-medium btn-press flex items-center gap-1.5">
            <ArrowLeft size={17} />
            Tes
          </Link>
          <button onClick={start} className="flex-1 h-12 rounded-btn bg-ink text-white font-medium btn-press">
            Ulangi
          </button>
        </div>
      </div>
    )
  }

  const q = questions[i]
  if (!q)
    return (
      <div className="flex flex-col gap-4">
        <p className="text-ink-muted">Belum ada soal untuk level ini. Coba level materi lain atau latihan simulasi.</p>
        <Link href="/ja/tes" className="text-sm font-medium underline w-fit">
          Kembali ke Tes
        </Link>
      </div>
    )

  const answer = (opt: string) => {
    if (pick) return
    setPick(opt)
    haptic(10)
    playUi(course, opt === q.answer ? 'good' : 'bad')
    if (opt === q.answer) setCorrect((n) => n + 1)
  }

  const next = () => {
    setPick(null)
    if (i + 1 >= questions.length) {
      const pct = questions.length ? Math.round((correct / questions.length) * 100) : 0
      recordPractice(level, section, pct)
      recordEvent(course, 'section')
      setDone(true)
    } else {
      setI(i + 1)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm text-ink-muted">
        <Link href="/ja/tes" className="flex items-center gap-1">
          <ArrowLeft size={14} />
          {info.label}
        </Link>
        <span className="tabular-nums">
          {i + 1} / {questions.length}
        </span>
      </div>
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-[width] duration-300 ease-out" style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>

      <div key={q.qid} className="slide-up flex flex-col gap-4">
        <div className="paper-card border-2 border-ink-faint rounded-card-lg p-6 flex flex-col gap-3 items-center text-center min-h-[11rem] justify-center">
          <p className="text-sm text-ink-muted">{q.prompt}</p>
          {q.ja && (
            <p lang="ja" className={`${q.ja.length > 12 ? 'text-2xl' : 'text-4xl'} font-medium leading-snug break-words`}>
              {q.ja}
            </p>
          )}
          {q.text && <p className="text-ink-muted">{q.text}</p>}
          {q.speak && <PlayOnce key={q.qid} text={q.speak} />}
        </div>

        <div className="grid grid-cols-1 gap-2">
          {q.options.map((o) => {
            const chosen = pick === o
            const isAnswer = o === q.answer
            const tone = pick && isAnswer ? 'border-[#15803D] bg-[#F0FDF4]' : chosen ? 'border-[#B91C1C] bg-[#FEF2F2]' : 'border-ink-faint bg-surface'
            const anim = pick ? (isAnswer ? 'pop-good' : chosen ? 'shake' : '') : ''
            return (
              <button
                key={o}
                lang={q.optionsJa ? 'ja' : undefined}
                onClick={() => answer(o)}
                disabled={!!pick}
                className={`py-3.5 px-4 rounded-btn border-2 text-left font-medium btn-press flex items-center gap-2 transition-colors ${tone} ${anim}`}
              >
                <span className="flex-1">{o}</span>
                {pick && isAnswer && <Check size={17} className="text-[#15803D] shrink-0" />}
                {chosen && !isAnswer && <CircleX size={17} className="text-[#B91C1C] shrink-0" />}
              </button>
            )
          })}
        </div>

        {pick && (
          <div className="rounded-card-lg border border-ink-faint bg-bg-soft p-4 flex flex-col gap-1 pop-in">
            <p className="text-sm">
              Jawaban: <b>{q.answer}</b>
              {q.reveal.romaji && <span className="text-ink-subtle"> · {q.reveal.romaji}</span>}
            </p>
            <p className="text-sm text-ink-muted break-words">{q.reveal.meaning}</p>
            <button
              onClick={next}
              className="mt-2 h-11 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5"
            >
              {i + 1 < questions.length ? 'Lanjut' : 'Lihat skor'}
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/** Listening question audio: play once on mount, with a button to replay. */
function PlayOnce({ text }: { text: string }) {
  const { speaker } = useCourse()
  const played = useRef(false)
  useEffect(() => {
    if (played.current) return
    played.current = true
    speaker.speak(text)
  }, [speaker, text])
  return (
    <button onClick={() => speaker.speak(text)} aria-label="Putar lagi" className="w-20 h-20 rounded-pill bg-ink text-white flex items-center justify-center btn-press">
      <Volume2 size={34} />
    </button>
  )
}
