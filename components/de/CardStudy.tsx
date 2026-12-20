'use client'
import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Brain, Layers, MessagesSquare, Target, type LucideIcon } from 'lucide-react'
import { GENDER_STYLE, type Category, type Gender, type Word } from '@/lib/de/content'
import { getEasyWords } from '@/lib/de/progress'
import { useProgress } from '@/lib/de/useProgress'
import { useCourse } from '@/components/learn/course'
import SmartSession from '@/components/de/SmartSession'
import SwipeDeck, { setFlashcardMode } from '@/components/de/SwipeDeck'
import Dialogs from '@/components/learn/Dialogs'
import { Hint, IconBadge, haptic } from '@/components/de/WordFaces'

type Mode = 'pintar' | 'kartu' | 'artikel' | 'dialog'

const MODES: { id: Mode; label: string; Icon: LucideIcon }[] = [
  { id: 'kartu', label: 'Flashcard', Icon: Layers },
  { id: 'pintar', label: 'Sesi Pintar', Icon: Brain },
  { id: 'artikel', label: 'Artikel', Icon: Target },
  { id: 'dialog', label: 'Dialog', Icon: MessagesSquare },
]

const COLS: Record<number, string> = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' }

export default function CardStudy({ level, cat, subset }: {
  level: string
  cat: Category
  subset: boolean
}) {
  const { hasGender, loadDialogs } = useCourse()
  // Dialogs cover the whole category, not an individual word group.
  const articles = hasGender && cat.words.some((w) => w.gender && w.plural !== 'Pl.')
  const modes = MODES.filter(
    (m) => (m.id !== 'artikel' || articles) && (m.id !== 'dialog' || (!subset && loadDialogs && level !== 'kana')),
  )
  const [mode, setMode] = useState<Mode>('kartu')
  const [run, setRun] = useState(0) // bump to restart the current mode
  const [practiceStart, setPracticeStart] = useState(0)
  const restart = () => setRun((r) => r + 1)

  function switchMode(next: Mode) {
    setMode(next)
    setPracticeStart(0)
    restart()
  }

  function learnCards() {
    setFlashcardMode('lihat')
    switchMode('kartu')
  }

  function startRound(start: number) {
    setPracticeStart(start)
    restart()
  }

  return (
    <div className="flex flex-col gap-4">
      <div className={`grid ${COLS[modes.length]} gap-1 p-1 rounded-pill bg-bg-soft`}>
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => switchMode(m.id)}
            className={`py-2 rounded-pill ${modes.length > 3 ? 'text-[12px] gap-1' : 'text-[13px] gap-1.5'} font-extrabold transition-all flex items-center justify-center whitespace-nowrap ${
              mode === m.id ? 'bg-surface text-ink shadow scale-[1.03]' : 'text-ink-muted'
            }`}
          >
            <m.Icon size={modes.length > 3 ? 14 : 15} strokeWidth={2.4} className="shrink-0" />
            {m.label}
          </button>
        ))}
      </div>

      <div key={`${mode}-${run}`} className="tab-fade-in">
        {mode === 'pintar' && (
          <SmartSession
            level={level}
            cat={cat}
            onRestart={restart}
            practice={{ start: practiceStart, onStart: startRound }}
          />
        )}
        {mode === 'kartu' && <SwipeDeck level={level} cat={cat} onRestart={restart} />}
        {mode === 'artikel' && (
          <ArticlePractice
            level={level}
            categories={[cat]}
            onRestart={restart}
            learn={<button type="button" onClick={learnCards} className={LEARN_BUTTON}>Pelajari kartu dulu</button>}
          />
        )}
        {mode === 'dialog' && <Dialogs cat={cat} />}
      </div>
    </div>
  )
}

const LEARN_BUTTON = 'h-12 px-5 rounded-btn bg-ink text-white font-medium btn-press inline-flex items-center justify-center'

function dailyShuffle<T>(items: T[]): T[] {
  let seed = Number(new Date().toISOString().slice(0, 10).replace(/-/g, ''))
  const words = [...items]
  for (let i = words.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280
    const j = Math.floor((seed / 233280) * (i + 1))
    ;[words[i], words[j]] = [words[j], words[i]]
  }
  return words
}

function ArticlePractice({ level, categories, daily = false, onRestart, learn }: {
  level: string
  categories: Category[]
  daily?: boolean
  onRestart: () => void
  learn: ReactNode
}) {
  const { course } = useCourse()
  const easyOnly = course === 'de' && level === 'a1'
  const deck = useProgress(() => {
    const words = categories.flatMap((category) => {
      const easy = easyOnly ? getEasyWords(level, category.slug) : null
      return category.words.filter((w) => w.gender && w.plural !== 'Pl.' && (!easy || easy.has(w.de)))
    })
    return daily ? dailyShuffle(words).slice(0, 30) : words
  })
  const [round, setRound] = useState<Word[] | null>(null)
  if (!round && deck?.length) setRound(deck)

  if (round) return <ArticleQuiz deck={round} onRestart={onRestart} />
  if (!deck) return <div className="skeleton h-56 rounded-card-lg" />

  const hasNouns = categories.some((category) => category.words.some((w) => w.gender && w.plural !== 'Pl.'))
  return (
    <div className="paper-card border border-ink-faint rounded-card-lg p-6 flex flex-col items-center gap-3 text-center">
      <p className="font-semibold">{hasNouns ? 'Belum ada kata benda yang ditandai Hafal' : 'Tidak ada kata benda untuk latihan artikel'}</p>
      {hasNouns && <p className="text-sm text-ink-muted">Tandai kata benda sebagai Hafal di Flashcard agar muncul di latihan ini.</p>}
      {learn}
    </div>
  )
}

function ArticleQuiz({ deck, onRestart }: { deck: Word[]; onRestart: () => void }) {
  const { speaker } = useCourse()
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<Gender | null>(null)
  const [score, setScore] = useState(0)
  const [anim, setAnim] = useState('')
  const w = deck[i]

  if (!w) {
    return (
      <div className="paper-card border-2 border-ink-faint rounded-card-lg p-6 text-center flex flex-col gap-3 items-center bounce-in">
        <IconBadge><Target size={30} /></IconBadge>
        <p className="font-display font-extrabold text-xl">Skor {score} / {deck.length}</p>
        <button onClick={onRestart} className="h-12 px-5 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5">Ulangi</button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm font-bold text-ink-muted">
        <span>{i + 1} / {deck.length}</span>
        <span>Skor: {score}</span>
      </div>
      <div
        key={i}
        className={`paper-card border-2 border-ink-faint rounded-card-lg p-6 min-h-[14rem] flex flex-col items-center justify-center text-center gap-2 slide-up ${anim}`}
        onAnimationEnd={() => setAnim('')}
      >
        <p className="font-display font-extrabold text-4xl">
          {pick ? <span style={{ color: GENDER_STYLE[w.gender!].color }}>{w.gender} </span> : <span className="text-ink-faint">___ </span>}
          {w.de}
        </p>
        <p className="text-ink-muted">{w.id}</p>
        {pick && (
          <p className={`font-extrabold mt-2 ${pick === w.gender ? 'text-success' : 'text-error'}`}>
            {pick === w.gender ? 'Benar!' : `Kurang tepat, yang benar: ${w.gender}`}
          </p>
        )}
        {pick && w.hint && <div className="mt-1"><Hint text={w.hint} /></div>}
      </div>
      {pick ? (
        <button
          onClick={() => {
            setPick(null)
            setI((x) => x + 1)
          }}
          className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5"
        >
          Lanjut <ArrowRight size={18} strokeWidth={2.6} />
        </button>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {(['der', 'die', 'das'] as Gender[]).map((g) => (
            <button
              key={g}
              onClick={() => {
                const ok = g === w.gender
                setPick(g)
                setAnim(ok ? 'pop-good' : 'shake')
                haptic(ok ? 15 : [30, 40, 30])
                speaker.speak(w)
                if (ok) setScore((s) => s + 1)
              }}
              className="py-4 rounded-btn font-display font-extrabold text-xl text-white btn-press"
              style={{ background: GENDER_STYLE[g].color }}
            >
              {g}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/** Standalone der/die/das drill (used after the Artikel lesson). */
export function ArticleDrill({ categories }: { categories: Category[] }) {
  const [run, setRun] = useState(0)
  return (
    <ArticlePractice
      key={run}
      level="a1"
      categories={categories}
      daily
      onRestart={() => setRun((r) => r + 1)}
      learn={<Link href="/de/kartu" className={LEARN_BUTTON}>Pelajari kartu dulu</Link>}
    />
  )
}
