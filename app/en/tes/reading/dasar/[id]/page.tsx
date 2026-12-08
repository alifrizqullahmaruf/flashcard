import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import ReadingPractice from '@/components/en/tes/ReadingPractice'
import { DRILLS, getDrill } from '@/lib/en/tes/reading'

export const generateStaticParams = () => DRILLS.map((d) => ({ id: d.id }))

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const d = getDrill((await params).id)
  return { title: d ? `Reading · ${d.title}` : 'Reading' }
}

export default async function ReadingDrillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const d = getDrill(id)
  if (!d) notFound()
  return (
    <div className="flex flex-col gap-4">
      <Link href="/en/tes/reading" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Reading
      </Link>
      <div>
        <p className="de-label">Reading · Latihan dasar B1</p>
        <h1 className="font-display font-extrabold text-2xl leading-tight">{d.title}</h1>
      </div>
      <ReadingPractice key={id} drill={id} />
    </div>
  )
}
