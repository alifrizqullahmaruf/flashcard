'use client'
import { Heading } from '@/components/learn/ui'
import QuickReview, { type QuickCard } from '@/components/learn/QuickReview'
import { TrackLastRoute } from '@/components/learn/Engagement'
import { Disclaimer } from '@/components/ja/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { getDueAll, getNewWords, newLeftToday } from '@/lib/ja/progress'

/** Five-ish cards in one minute: due reviews first, then new words. */
export default function JaQuickPage() {
  const cards = useProgress<QuickCard[]>(() => [...getDueAll(), ...getNewWords(newLeftToday())].slice(0, 6))

  return (
    <div className="flex flex-col gap-4 stagger-up">
      <TrackLastRoute course="ja" route="/ja/cepat" />
      <Heading label="1分 · Quick" title="Sesi 1 menit" subtitle="Ulang cepat beberapa kartu. Cocok saat waktu mepet." />
      {cards ? (
        <QuickReview cards={cards} title="Sesi cepat" subtitle="ulang & kata baru" backHref="/ja" />
      ) : (
        <div className="skeleton h-72 rounded-card-lg" />
      )}
      <Disclaimer />
    </div>
  )
}
