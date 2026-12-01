import { notFound } from 'next/navigation'
import { TopicView } from '@/components/learn/Materi'
import { EN_GRAMMAR, getEnGrammarLevel, getEnPractice } from '@/lib/en/grammar'

export function generateStaticParams() {
  return EN_GRAMMAR.flatMap((lv) => lv.topics.map((t) => ({ level: lv.id, topic: t.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ level: string; topic: string }> }) {
  const { level, topic } = await params
  return { title: getEnGrammarLevel(level)?.topics.find((t) => t.slug === topic)?.title ?? 'Materi' }
}

export default async function EnTopicPage({ params }: { params: Promise<{ level: string; topic: string }> }) {
  const { level, topic } = await params
  const lv = getEnGrammarLevel(level)
  const t = lv?.topics.find((x) => x.slug === topic)
  if (!lv || !t?.body) notFound()
  return <TopicView lv={lv} t={{ ...t, body: t.body }} base="/en" getPractice={getEnPractice} />
}
