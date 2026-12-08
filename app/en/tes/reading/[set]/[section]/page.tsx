import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import ReadingPractice from '@/components/en/tes/ReadingPractice'
import { getReading, READING } from '@/lib/en/tes/reading'

export const generateStaticParams = () => READING.flatMap((t) => t.sections.map((s) => ({ set: t.id, section: String(s.n) })))

export async function generateMetadata({ params }: { params: Promise<{ set: string; section: string }> }) {
  const { set, section } = await params
  const t = getReading(set)
  return { title: t ? `Reading ${t.title} · Section ${section}` : 'Reading' }
}

export default async function ReadingSectionPage({ params }: { params: Promise<{ set: string; section: string }> }) {
  const { set, section } = await params
  const t = getReading(set)
  const n = Number(section)
  if (!t || !(n >= 1 && n <= 3)) notFound()
  return (
    <div className="flex flex-col gap-4">
      <Link href="/en/tes/reading" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Reading
      </Link>
      <div>
        <p className="de-label">Reading · {t.title} · Latihan tanpa waktu</p>
        <h1 className="font-display font-extrabold text-2xl leading-tight">Section {n}</h1>
      </div>
      <ReadingPractice key={`${set}-${n}`} set={set} section={n} />
    </div>
  )
}
