import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import ListeningPractice from '@/components/en/tes/ListeningPractice'
import { getListening, LISTENING } from '@/lib/en/tes/listening'

export const generateStaticParams = () => LISTENING.flatMap((t) => t.parts.map((p) => ({ set: t.id, part: String(p.n) })))

export async function generateMetadata({ params }: { params: Promise<{ set: string; part: string }> }) {
  const { set, part } = await params
  const t = getListening(set)
  return { title: t ? `Listening ${t.title} · Part ${part}` : 'Listening' }
}

export default async function ListeningPartPage({ params }: { params: Promise<{ set: string; part: string }> }) {
  const { set, part } = await params
  const t = getListening(set)
  const n = Number(part)
  if (!t || !(n >= 1 && n <= 4)) notFound()
  return (
    <div className="flex flex-col gap-4">
      <Link href="/en/tes/listening" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Listening
      </Link>
      <div>
        <p className="de-label">
          Listening · {t.title} · Latihan
        </p>
        <h1 className="font-display font-extrabold text-2xl leading-tight">Part {n}</h1>
      </div>
      <ListeningPractice key={`${set}-${n}`} set={set} n={n} />
    </div>
  )
}
