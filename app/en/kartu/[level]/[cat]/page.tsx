import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Layers } from 'lucide-react'
import CardStudy from '@/components/de/CardStudy'
import CardStats from '@/components/de/CardStats'
import { getEnCategory } from '@/lib/en/content'
import { EN_LEVELS } from '@/lib/en/levels'

/** One English deck — the same study screen as Klar Deutsch (Sesi Pintar · Flashcard), running on course "en". */
export default async function EnCategoryPage({ params }: { params: Promise<{ level: string; cat: string }> }) {
  const { level, cat } = await params
  const lv = EN_LEVELS.find((l) => l.id === level)
  const c = getEnCategory(level, cat)
  if (!lv || !c) notFound()

  return (
    <div className="flex flex-col gap-4">
      <Link href="/en/kartu" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Kartu
      </Link>
      <div className="flex items-center gap-3">
        <Layers size={22} />
        <div>
          <p className="de-label">
            {lv.label} · {c.titleDe}
          </p>
          <h1 className="font-display font-extrabold text-2xl leading-tight">{c.title}</h1>
        </div>
      </div>
      <CardStats level={lv.id} cat={c} />
      <CardStudy level={lv.id} cat={c} />
    </div>
  )
}
