import { notFound } from 'next/navigation'
import { TopicView } from '@/components/learn/Materi'
import { JA_GRAMMAR, getJaGrammarLevel, getJaPractice } from '@/lib/ja/grammar'

export function generateStaticParams() {
  return JA_GRAMMAR.flatMap((lv) => lv.topics.map((t) => ({ level: lv.id, topic: t.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ level: string; topic: string }> }) {
  const { level, topic } = await params
  return { title: getJaGrammarLevel(level)?.topics.find((t) => t.slug === topic)?.title ?? 'Materi' }
}

export default async function JaTopicPage({ params }: { params: Promise<{ level: string; topic: string }> }) {
  const { level, topic } = await params
  const lv = getJaGrammarLevel(level)
  const t = lv?.topics.find((x) => x.slug === topic)
  if (!lv || !t?.body) notFound()
  return (
    <div className="tab-fade-in">
      <TopicView lv={lv} t={{ ...t, body: t.body }} base="/ja" getPractice={getJaPractice} />
    </div>
  )
}
