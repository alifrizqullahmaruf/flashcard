'use client'
/** Practice one Listening part: pause/replay allowed (or "like the test": once, no pausing), then marks, explanations and transcript. */
import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { bumpStreak } from '@/lib/en/progress'
import { getListening, partAudioId } from '@/lib/en/tes/listening'
import { markPart, rawScore, type Answers, type QResult } from '@/lib/en/tes/listening/score'
import { recordListeningPractice } from '@/lib/en/tes/store'
import type { Part } from '@/lib/en/tes/listening/types'
import { PartQuestions, Transcript } from './ListeningQuestions'
import { getClip, PlayerBar, usePlayer } from './ListeningPlayer'

/** Script line index that holds the answer to question n (first one). */
export const answerLine = (part: Part, n: number) => part.script.findIndex((l) => 'q' in l && l.q?.includes(n))

/** Index of the script line playing at second t. */
export function lineAt(marks: number[], t: number) {
  let i = -1
  for (let k = 0; k < marks.length; k++) if (marks[k] <= t) i = k
  return i
}

export default function ListeningPractice({ set, n }: { set: string; n: number }) {
  const part = getListening(set)!.parts[n - 1]
  const clip = getClip(partAudioId(set, n))
  const player = usePlayer()
  const [examLike, setExamLike] = useState(false)
  const [started, setStarted] = useState(false)
  const [answers, setAnswers] = useState<Answers>({})
  const [review, setReview] = useState<Record<number, QResult> | null>(null)

  const check = () => {
    const r = markPart(part, answers)
    setReview(Object.fromEntries(r.map((x) => [x.n, x])))
    recordListeningPractice(set, n, rawScore(r))
    bumpStreak()
    player.pause()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const restart = () => {
    setAnswers({})
    setReview(null)
    setStarted(false)
    player.pause()
    player.seek(0)
  }
  const playFromLine = (i: number) => clip && player.play(clip.src, Math.max(0, (clip.marks[i] ?? 0) - 0.3))
  const listen = (q: number) => playFromLine(answerLine(part, q))
  const locked = examLike && !review
  const score = review ? Object.values(review).filter((x) => x.mark === 'correct').length : 0

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-ink-muted">{part.context}</p>

      {!review && !started && (
        <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-3">
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={examLike} onChange={(e) => setExamLike(e.target.checked)} className="mt-1 accent-[var(--color-ink)]" />
            <span>
              <b>Seperti ujian</b>: audio diputar sekali tanpa jeda. Kalau tidak dicentang, kamu bisa menjeda dan mengulang.
            </span>
          </label>
          <button
            type="button"
            onClick={() => {
              setStarted(true)
              if (clip) player.play(clip.src, 0)
            }}
            disabled={!clip}
            className="h-12 rounded-btn bg-ink text-white font-extrabold btn-press disabled:opacity-40"
          >
            Mulai dengarkan
          </button>
          <p className="text-[12px] text-ink-subtle">Tips: rekaman dimulai dengan waktu membaca soal, sama seperti tes asli. Pakai waktu itu untuk membaca soal di bawah.</p>
        </div>
      )}

      {(started || review) && (
        <div className="sticky top-2 z-10">
          <PlayerBar player={player} clip={clip} locked={locked} label={`Part ${n}`} />
        </div>
      )}

      {review && (
        <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex items-center justify-between">
          <div>
            <p className="font-semibold">Skor Part {n}</p>
            <p className="text-[13px] text-ink-muted">Ketuk “Dengar bagian ini” di soal yang salah untuk mendengar ulang jawabannya.</p>
          </div>
          <span className="text-2xl font-semibold tabular-nums">{score}/10</span>
        </div>
      )}

      <PartQuestions part={part} answers={answers} onAnswer={(q, v) => setAnswers((a) => ({ ...a, [q]: v }))} review={review} onListen={clip ? listen : undefined} />

      {review ? (
        <>
          <Transcript part={part} active={clip ? lineAt(clip.marks, player.time) : undefined} onPlayLine={clip ? playFromLine : undefined} />
          <button type="button" onClick={restart} className="h-12 rounded-btn bg-surface border border-ink-faint font-medium btn-press flex items-center justify-center gap-1.5">
            <RotateCcw size={16} />
            Ulangi part ini
          </button>
        </>
      ) : (
        <button type="button" onClick={check} className="h-12 rounded-btn bg-ink text-white font-extrabold btn-press">
          Periksa jawaban
        </button>
      )}
    </div>
  )
}
