'use client'
import Link from 'next/link'
import { Heading } from '@/components/learn/ui'
import QuickReview, { type QuickCard } from '@/components/learn/QuickReview'
import { TrackLastRoute } from '@/components/learn/Engagement'
import { Disclaimer } from '@/components/ja/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { hardWords } from '@/lib/ja/hard'

/** Cards with lapse ≥ 4 — the ones the learner keeps forgetting. */
export default function JaHardWordsPage() {
  const data = useProgress(() => {
    const all = hardWords()
    const cards: QuickCard[] = all.slice(0, 10).map((h) => ({ level: h.level, cat: h.cat, word: h.word }))
    return { cards, total: all.length }
  })

  return (
    <div className="flex flex-col gap-4 stagger-up">
      <TrackLastRoute course="ja" route="/ja/kata-sulit" />
      <Heading
        label="苦手 · Focus"
        title="Kata sulit"
        subtitle="Kata yang paling sering kamu lupa. Ulangi sebentar, lalu kembali ke sesi biasa."
      />
      {data ? (
        <>
          {data.total > 0 ? (
            <>
              <p className="text-sm text-ink-muted">
                {data.total} kata sering lupa. Sesi ini menampilkan maksimal 10, mulai dari yang paling sering.
              </p>
              <QuickReview cards={data.cards} title="Kata sulit" subtitle={`${data.total} kata`} backHref="/ja" />
            </>
          ) : (
            <div className="bg-bg-soft rounded-card-lg p-4 text-sm text-ink-muted flex flex-col gap-3">
              Belum ada kata yang sering lupa. Terus review di Hari ini — kata yang lupa 4× akan muncul di sini.
              <Link href="/ja/hari-ini" className="h-11 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center">
                Belajar di Hari ini
              </Link>
            </div>
          )}
        </>
      ) : (
        <div className="skeleton h-72 rounded-card-lg" />
      )}
      <Disclaimer />
    </div>
  )
}
