import { notFound } from 'next/navigation'
import { LatihanView } from '@/components/learn/Materi'
import { getJaGrammarLevel, getJaPractice } from '@/lib/ja/grammar'

export const metadata = { title: 'Latihan' }

export default async function JaLatihanPage({
  params,
  searchParams,
}: {
  params: Promise<{ level: string; topic: string }>
  searchParams: Promise<{ bagian?: string }>
}) {
  const { level, topic } = await params
  const { bagian } = await searchParams
  const lv = getJaGrammarLevel(level)
  const t = lv?.topics.find((x) => x.slug === topic)
  const practice = getJaPractice(level, topic)
  if (!lv || !t || !practice) notFound()
  return (
    <div className="tab-fade-in">
      <LatihanView lv={lv} t={t} base="/ja" practice={practice} bagian={bagian} />
    </div>
  )
}
