import { notFound } from 'next/navigation'
import CardGroupStudy from '@/components/learn/CardGroupStudy'
import { DE_GROUPS } from '@/lib/de/card-groups'
import { getCategory, getLevel } from '@/lib/de/content'
import { groupsFor, selectGroup } from '@/lib/learn/card-groups'

export default async function CardGroupPage({ params }: { params: Promise<{ level: string; cat: string; group: string }> }) {
  const { level, cat, group } = await params
  const lv = getLevel(level)
  if (!lv) notFound()
  const c = getCategory(lv.id, cat)
  if (!c?.words.length) notFound()
  const selected = selectGroup(c, groupsFor(DE_GROUPS, level, cat), group)
  if (!selected) notFound()
  const selection = { ...c, words: selected.words }
  return <CardGroupStudy course="de" level={level} levelLabel={lv.label} selection={selection} group={group} title={selected.title} />
}
