import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Layers } from 'lucide-react'
import CardGroups from '@/components/learn/CardGroups'
import { JA_GROUPS } from '@/lib/ja/card-groups'
import { groupsFor } from '@/lib/learn/card-groups'
import CardStats from '@/components/de/CardStats'
import { KanjiStrip } from '@/components/ja/KanjiStroke'
import { TrackLastRoute } from '@/components/learn/Engagement'
import { JA_CATEGORIES, getJaCategory } from '@/lib/ja/content'
import { JA_LEVELS } from '@/lib/ja/levels'
import { kanjiChars } from '@/lib/ja/text'

export function generateStaticParams() {
  return JA_LEVELS.flatMap((lv) => JA_CATEGORIES[lv.id].map((c) => ({ level: lv.id, cat: c.slug })))
}

export default async function JaCategoryPage({ params }: { params: Promise<{ level: string; cat: string }> }) {
  const { level, cat } = await params
  const lv = JA_LEVELS.find((l) => l.id === level)
  if (!lv) notFound()
  const c = getJaCategory(lv.id, cat)
  if (!c?.words.length) notFound()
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
      <CardGroups course="ja" level={lv.id} cat={c} groups={groupsFor(JA_GROUPS, lv.id, c.slug)} />
      <KanjiStrip kanji={kanji} />
    </div>
  )
}
