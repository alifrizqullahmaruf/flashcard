'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Trophy } from 'lucide-react'
import { Confetti, Details, Front, IconBadge, haptic } from '@/components/de/WordFaces'
import { useCourse } from '@/components/learn/course'
import { recordEvent } from '@/lib/learn/engagement'
import { playUi } from '@/lib/learn/sound'

export type QuickCard = { level: string; cat: string; word: string }

type Grade = 'lupa' | 'sulit' | 'hafal'

/** Short review of a fixed list of cards (1-minute session, hard words). */
export default function QuickReview({
  cards,
  title,
  subtitle,
  backHref,
}: {
  cards: QuickCard[]
  title: string
  subtitle: string
  backHref: string
}) {
  const { course, findWord, review, bumpStreak } = useCourse()
  // Freeze the first non-empty queue: XP events re-render the parent, but the session order must not change.
  const [frozen, setFrozen] = useState<QuickCard[] | null>(null)
  if (!frozen && cards.length) setFrozen(cards)
  const list = frozen ?? cards

  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const [stats, setStats] = useState<Record<Grade, number>>({ lupa: 0, sulit: 0, hafal: 0 })
  const [done, setDone] = useState(false)
  const card = list[i]
  const w = card ? findWord(card.level, card.cat, card.word) : undefined

  if (!list.length)
    return (
      <div className="flex flex-col gap-4">
        <div className="bg-bg-soft rounded-card-lg p-4 text-sm text-ink-muted flex flex-col gap-3">
          Belum ada kartu untuk sesi ini. Pelajari beberapa kata di Hari ini dulu, atau kembali lagi nanti saat ada kartu jatuh tempo.
          <Link href={`/${course}/hari-ini`} className="h-11 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center">
            Belajar di Hari ini
          </Link>
        </div>
        <Link href={backHref} className="text-sm font-medium underline w-fit">
          Kembali
        </Link>
      </div>
    )

  if (done || !card || !w) {
    const total = stats.lupa + stats.sulit + stats.hafal
    return (
      <div className="paper-card border-2 border-ink-faint rounded-card-lg p-6 text-center flex flex-col gap-3 items-center bounce-in">
        {stats.lupa === 0 && <Confetti />}
        <IconBadge bg="#FFF7D6" color="#B45309">
          <Trophy size={30} />
        </IconBadge>
        <p className="font-display font-extrabold text-xl">Selesai · {total} kartu</p>
        <p className="text-sm text-ink-muted">
          Hafal {stats.hafal} · Sulit {stats.sulit} · Lupa {stats.lupa}
        </p>
        <div className="flex gap-2">
          <Link href={backHref} className="h-12 px-4 rounded-btn bg-surface border border-ink-faint font-medium btn-press flex items-center gap-1.5">
            <ArrowLeft size={17} /> Kembali
          </Link>
          <button
            onClick={() => {
              setI(0)
              setOpen(false)
              setStats({ lupa: 0, sulit: 0, hafal: 0 })
              setDone(false)
            }}
            className="h-12 px-5 rounded-btn bg-ink text-white font-medium btn-press"
          >
            Ulangi
          </button>
        </div>
      </div>
    )
  }

  function grade(g: Grade) {
    if (!card || !w) return
    review(card.level, card.cat, card.word, g)
    haptic(g === 'lupa' ? [25, 30, 25] : g === 'hafal' ? 15 : 10)
    playUi(course, g === 'lupa' ? 'bad' : 'good')
    setStats((s) => ({ ...s, [g]: s[g] + 1 }))
    setOpen(false)
    if (i + 1 >= list.length) {
      bumpStreak()
      recordEvent(course, 'session')
      setDone(true)
    } else {
      setI(i + 1)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm font-bold text-ink-muted">
        <span>
          {title} · {i + 1}/{list.length}
        </span>
        <span>{subtitle}</span>
      </div>
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-[width] duration-300" style={{ width: `${(i / list.length) * 100}%` }} />
      </div>

      <div key={`${i}-${open ? 'back' : 'front'}`} className="paper-card border-2 border-ink-faint rounded-card-lg min-h-[15rem] slide-up overflow-hidden">
        {open ? (
          <div className="p-5">
            <Details w={w} />
          </div>
        ) : (
          <Front w={w} hint={false} />
        )}
      </div>

      {open ? (
        <div className="grid grid-cols-3 gap-2">
          <button onClick={() => grade('lupa')} className="h-12 rounded-btn bg-surface border border-ink-faint text-ink font-medium btn-press">
            Lupa
          </button>
          <button onClick={() => grade('sulit')} className="h-12 rounded-btn bg-surface border border-ink-faint text-ink font-medium btn-press">
            Sulit
          </button>
          <button onClick={() => grade('hafal')} className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5">
            Hafal <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5">
          Lihat arti <ArrowRight size={16} />
        </button>
      )}
    </div>
  )
}
