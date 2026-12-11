import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Layers } from 'lucide-react'
import CardStudy from '@/components/de/CardStudy'
import CardStats from '@/components/de/CardStats'
import { KanjiStrip } from '@/components/ja/KanjiStroke'
import { TrackLastRoute } from '@/components/learn/Engagement'
import { JA_CATEGORIES, getJaCategory } from '@/lib/ja/content'
import { JA_LEVELS } from '@/lib/ja/levels'
import { kanjiChars } from '@/lib/ja/text'

export function generateStaticParams() {
  return JA_LEVELS.flatMap((lv) => JA_CATEGORIES[lv.id].map((c) => ({ level: lv.id, cat: c.slug })))
}

/** One Japanese deck — the same study screen as the other courses (Sesi Pintar · Flashcard), on course "ja". */
export default async function JaCategoryPage({ params }: { params: Promise<{ level: string; cat: string }> }) {
  const { level, cat } = await params
  const lv = JA_LEVELS.find((l) => l.id === level)
  const c = getJaCategory(level, cat)
  if (!lv || !c) notFound()
  const kanji = kanjiChars(c.words.map((w) => w.de).join(''))

  return (
    <div className="flex flex-col gap-4 stagger-up">
      <TrackLastRoute course="ja" route={`/ja/kartu/${level}/${cat}`} />
      <Link href="/ja/kartu" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Kartu
      </Link>
      <div className="flex items-center gap-3">
        <Layers size={22} />
        <div>
          <p className="de-label">
            {lv.label} · <span lang="ja">{c.titleDe}</span>
          </p>
          <h1 className="font-display font-extrabold text-2xl leading-tight">{c.title}</h1>
        </div>
      </div>
      <CardStats level={lv.id} cat={c} />
      <CardStudy level={lv.id} cat={c} />
      <KanjiStrip kanji={kanji} />
    </div>
  )
}
