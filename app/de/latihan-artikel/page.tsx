import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ArticleDrill } from '@/components/de/CardStudy'
import { CATEGORIES } from '@/lib/de/content'

export const metadata = { title: 'Latihan der/die/das' }

export default function LatihanArtikelPage() {
  return (
    <div className="flex flex-col gap-4">
      <Link href="/de/materi/a1/artikel" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />Materi Artikel
      </Link>
      <div>
        <p className="text-xs font-extrabold text-mint-deep">A1 · Latihan kosakata</p>
        <h1 className="font-display font-extrabold text-2xl leading-tight">der, die, atau das?</h1>
        <p className="text-sm text-ink-muted mt-1">Hingga 30 kata benda A1 yang sudah kamu tandai Hafal.</p>
      </div>
      <ArticleDrill categories={CATEGORIES.a1} />
    </div>
  )
}
