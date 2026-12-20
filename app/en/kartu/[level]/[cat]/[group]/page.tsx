import { notFound } from 'next/navigation'
import CardGroupStudy from '@/components/learn/CardGroupStudy'
import { EN_GROUPS } from '@/lib/en/card-groups'
import { getEnCategory } from '@/lib/en/content'
import { EN_LEVELS } from '@/lib/en/levels'
import { groupsFor, selectGroup } from '@/lib/learn/card-groups'

export default async function EnCardGroupPage({ params }: { params: Promise<{ level: string; cat: string; group: string }> }) {
  const { level, cat, group } = await params
  const lv = EN_LEVELS.find((l) => l.id === level)
  if (!lv) notFound()
  const c = getEnCategory(lv.id, cat)
  if (!c?.words.length) notFound()
  const selected = selectGroup(c, groupsFor(EN_GROUPS, level, cat), group)
  if (!selected) notFound()
  const selection = { ...c, words: selected.words }
  return <CardGroupStudy course="en" level={level} levelLabel={lv.label} selection={selection} group={group} title={selected.title} />
}
