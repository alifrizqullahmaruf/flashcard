import { notFound } from 'next/navigation'
import { TopicView } from '@/components/learn/Materi'
import { getLevel } from '@/lib/de/content'
import { getPractice } from '@/lib/de/exercises'

export default async function TopicPage({ params }: { params: Promise<{ level: string; topic: string }> }) {
  const { level, topic } = await params
  const lv = getLevel(level)
  const t = lv?.topics.find((x) => x.slug === topic)
  if (!lv || !t?.body) notFound()
  return (
    <TopicView
      lv={lv}
      t={{ ...t, body: t.body }}
      base="/de"
      getPractice={getPractice}
      vocabDrillHref={t.slug === 'artikel' ? '/de/latihan-artikel' : undefined}
    />
  )
}
