'use client'
/**
 * Text + questions for one or more Reading blocks, phone-sized: a "Teks / Soal" switch (the
 * computer test shows both side by side; on a phone they take turns) and, with several texts,
 * a row of tabs "1–7", "8–14" … In review, "Lihat di teks" jumps to the evidence.
 */
import { useState, type ReactNode } from 'react'
import { BookOpen, ListChecks } from 'lucide-react'
import type { Answers } from '@/lib/en/tes/listening/score'
import { blockNumbers } from '@/lib/en/tes/reading/shared'
import type { RResult } from '@/lib/en/tes/reading/score'
import type { Block } from '@/lib/en/tes/reading/types'
import { PassageView } from './ReadingPassage'
import { BlockQuestions } from './ReadingQuestions'

export interface Page {
  block: Block
  /** shown above the tabs in a full test, e.g. "Section 2" */
  group?: string
}

const range = (b: Block) => {
  const ns = blockNumbers(b)
  return `${ns[0]}–${ns[ns.length - 1]}`
}

export function ReadingWorkspace({
  pages,
  answers,
  onAnswer,
  review,
  top,
}: {
  pages: Page[]
  answers: Answers
  onAnswer: (n: number, v: string) => void
  review: Record<number, RResult> | null
  /** extra sticky content above the switch (timer) */
  top?: ReactNode
}) {
  const [page, setPage] = useState(0)
  const [tab, setTab] = useState<'text' | 'questions'>('text')
  const [marks, setMarks] = useState<Record<number, Set<string>>>({})
  const [focus, setFocus] = useState<string | null>(null)
  const block = pages[page].block

  const go = (i: number) => {
    setPage(i)
    setFocus(null)
    window.scrollTo({ top: 0 })
  }
  const toggleMark = (key: string) =>
    setMarks((m) => {
      const s = new Set(m[page] ?? [])
      if (s.has(key)) s.delete(key)
      else s.add(key)
      return { ...m, [page]: s }
    })
  const showSource = (n: number) => {
    const q = review?.[n]?.quote
    setFocus(q ?? null)
    setTab('text')
    if (!q) window.scrollTo({ top: 0 })
  }
  const switchTab = (t: 'text' | 'questions') => {
    setTab(t)
    if (t === 'questions') setFocus(null)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="sticky top-2 z-10 flex flex-col gap-2 bg-bg/95 backdrop-blur rounded-card-lg">
        {top}
        {pages.length > 1 && (
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
            {pages.map((p, i) => {
              const ns = blockNumbers(p.block)
              const done = ns.filter((n) => (answers[n] ?? '').trim()).length
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  className={`shrink-0 px-3 h-9 rounded-pill text-[13px] font-extrabold tabular-nums transition ${page === i ? 'bg-ink text-white' : 'bg-bg-soft text-ink-muted'}`}
                >
                  {p.group && <span className="opacity-70 font-semibold">{p.group} · </span>}
                  {range(p.block)}
                  {!review && <span className="ml-1 opacity-70 font-semibold">{done}/{ns.length}</span>}
                </button>
              )
            })}
          </div>
        )}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-pill bg-bg-soft">
          {(
            [
              ['text', 'Teks', BookOpen],
              ['questions', `Soal ${range(block)}`, ListChecks],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => switchTab(id)}
              className={`h-9 rounded-pill text-[13px] font-extrabold flex items-center justify-center gap-1.5 transition ${tab === id ? 'bg-surface text-ink shadow' : 'text-ink-muted'}`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'text' ? (
        <>
          {!review && <p className="text-[12px] text-ink-subtle px-1">Ketuk kalimat untuk menandainya, seperti stabilo.</p>}
          {review && focus === null && <p className="text-[12px] text-ink-subtle px-1">Ketuk “Lihat di teks” di soal untuk melihat buktinya di sini.</p>}
          <PassageView passage={block.passage} marks={marks[page] ?? new Set()} onMark={toggleMark} focus={focus} />
          <button type="button" onClick={() => switchTab('questions')} className="h-11 rounded-btn bg-ink text-white font-extrabold btn-press">
            Ke soal {range(block)}
          </button>
        </>
      ) : (
        <>
          <BlockQuestions block={block} answers={answers} onAnswer={onAnswer} review={review} onListen={review ? showSource : undefined} />
          {page < pages.length - 1 && (
            <button type="button" onClick={() => { go(page + 1); setTab('text') }} className="h-11 rounded-btn bg-surface border border-ink-faint font-medium btn-press">
              Teks berikutnya ({range(pages[page + 1].block)})
            </button>
          )}
        </>
      )}
    </div>
  )
}
