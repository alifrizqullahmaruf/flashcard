import { notFound } from 'next/navigation'
import { KanjiStrip } from '@/components/ja/KanjiStroke'
import CardGroupStudy from '@/components/learn/CardGroupStudy'
import { TrackLastRoute } from '@/components/learn/Engagement'
import { JA_GROUPS } from '@/lib/ja/card-groups'
import { JA_CATEGORIES, getJaCategory } from '@/lib/ja/content'
import { JA_LEVELS } from '@/lib/ja/levels'
import { kanjiChars } from '@/lib/ja/text'
import { groupsFor, groupSlugs, selectGroup } from '@/lib/learn/card-groups'

export function generateStaticParams() {
  return JA_LEVELS.flatMap(({ id: level }) => JA_CATEGORIES[level].flatMap(({ slug: cat }) =>
    groupSlugs(groupsFor(JA_GROUPS, level, cat)).map((group) => ({ level, cat, group })),
  ))
}

export default async function JaCardGroupPage({ params }: { params: Promise<{ level: string; cat: string; group: string }> }) {
  const { level, cat, group } = await params
  const lv = JA_LEVELS.find((l) => l.id === level)
  if (!lv) notFound()
  const c = getJaCategory(lv.id, cat)
  if (!c?.words.length) notFound()
  const selected = selectGroup(c, groupsFor(JA_GROUPS, level, cat), group)
  if (!selected) notFound()
  const selection = { ...c, words: selected.words }
  const kanji = kanjiChars(selection.words.map((w) => w.de).join(''))
  return (
    <div className="flex flex-col gap-4 stagger-up">
      <TrackLastRoute course="ja" route={`/ja/kartu/${level}/${cat}/${group}`} />
      <CardGroupStudy course="ja" level={level} levelLabel={lv.label} selection={selection} group={group} title={selected.title} />
      <KanjiStrip kanji={kanji} />
    </div>
  )
}
