import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Heading } from '@/components/learn/ui'
import KanaChart from '@/components/ja/KanaChart'

export const metadata = { title: 'Tabel kana' }

export default function JaKanaPage() {
  return (
    <div className="flex flex-col gap-5 stagger-up">
      <Link href="/ja/kartu" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Kartu
      </Link>
      <Heading label="かな · Kana" title="Tabel kana" subtitle="Ketuk huruf untuk mendengar. Matikan romaji untuk menguji diri." />
      <KanaChart />
    </div>
  )
}
