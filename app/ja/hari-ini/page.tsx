import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import DailySession from '@/components/de/DailySession'
import { TrackLastRoute } from '@/components/learn/Engagement'

export const metadata = { title: 'Hari ini' }

/** Daily queue (due cards + new words + pattern reviews) — the shared session screen, on course "ja". */
export default function JaHariIniPage() {
  return (
    <div className="flex flex-col gap-4">
      <TrackLastRoute course="ja" route="/ja/hari-ini" />
      <Link href="/ja" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Beranda
      </Link>
      <h1 className="font-display font-extrabold text-2xl leading-tight">Hari ini</h1>
      <DailySession />
    </div>
  )
}
