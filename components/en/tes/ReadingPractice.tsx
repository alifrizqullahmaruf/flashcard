'use client'
/**
 * Untimed Reading practice: one test section, or one B1 drill (with Indonesian tips first).
 * Check → marks, explanations and the evidence in the text → try again.
 */
import { useState } from 'react'
import { Lightbulb, RotateCcw } from 'lucide-react'
import { bumpStreak } from '@/lib/en/progress'
import { getDrill, getReading } from '@/lib/en/tes/reading'
import { markBlock, rawScore, type Answers, type RResult } from '@/lib/en/tes/reading/score'
import { readingKey, recordReadingPractice } from '@/lib/en/tes/store'
import type { Block } from '@/lib/en/tes/reading/types'
import { ReadingWorkspace } from './ReadingWorkspace'

export default function ReadingPractice({ set, section, drill }: { set?: string; section?: number; drill?: string }) {
  let blocks: Block[]
  let key: string
  let context: string | undefined
  let tips: string[] | undefined
  if (drill) {
    const d = getDrill(drill)!
    blocks = [d.block]
    key = readingKey('drill', drill)
    tips = d.tips
  } else {
    const s = getReading(set!)!.sections[section! - 1]
    blocks = s.blocks
    key = readingKey(set!, section!)
    context = s.context
  }

  const [answers, setAnswers] = useState<Answers>({})
  const [review, setReview] = useState<Record<number, RResult> | null>(null)
  const [run, setRun] = useState(0) // remounts the workspace on restart

  const results = review ? Object.values(review) : []
  const score = rawScore(results)

  const check = () => {
    const r = blocks.flatMap((b) => markBlock(b, answers))
    setReview(Object.fromEntries(r.map((x) => [x.n, x])))
    recordReadingPractice(key, rawScore(r), r.length)
    bumpStreak()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const restart = () => {
    setAnswers({})
    setReview(null)
    setRun((x) => x + 1)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="flex flex-col gap-4">
      {context && <p className="text-sm text-ink-muted">{context}</p>}

      {tips && !review && (
        <div className="bg-sun-soft rounded-card-lg p-4 flex flex-col gap-2">
          <p className="font-extrabold flex items-center gap-1.5">
            <Lightbulb size={17} />
            Cara mengerjakan
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-1 text-[14px]">
            {tips.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </div>
      )}

      {review && (
        <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-semibold">Skor kamu</p>
            <p className="text-[13px] text-ink-muted">Ketuk “Lihat di teks” di soal untuk melihat kalimat buktinya.</p>
          </div>
          <span className="text-2xl font-semibold tabular-nums shrink-0">
            {score}/{results.length}
          </span>
        </div>
      )}

      <ReadingWorkspace key={`${run}-${review ? 'r' : 'q'}`} pages={blocks.map((block) => ({ block }))} answers={answers} onAnswer={(q, v) => setAnswers((a) => ({ ...a, [q]: v }))} review={review} />

      {review ? (
        <button type="button" onClick={restart} className="h-12 rounded-btn bg-surface border border-ink-faint font-medium btn-press flex items-center justify-center gap-1.5">
          <RotateCcw size={16} />
          Coba lagi
        </button>
      ) : (
        <button type="button" onClick={check} className="h-12 rounded-btn bg-ink text-white font-extrabold btn-press">
          Periksa jawaban
        </button>
      )}
    </div>
  )
}
