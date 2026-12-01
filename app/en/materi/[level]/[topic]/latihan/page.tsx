import { notFound } from 'next/navigation'
import { LatihanView } from '@/components/learn/Materi'
import { getEnGrammarLevel, getEnPractice } from '@/lib/en/grammar'

export const metadata = { title: 'Latihan' }

export default async function EnLatihanPage({
  params,
  searchParams,
}: {
  params: Promise<{ level: string; topic: string }>
  searchParams: Promise<{ bagian?: string }>
}) {
  const { level, topic } = await params
  const { bagian } = await searchParams
  const lv = getEnGrammarLevel(level)
  const t = lv?.topics.find((x) => x.slug === topic)
  const practice = getEnPractice(level, topic)
  if (!lv || !t || !practice) notFound()
  return <LatihanView lv={lv} t={t} base="/en" practice={practice} bagian={bagian} />
}
