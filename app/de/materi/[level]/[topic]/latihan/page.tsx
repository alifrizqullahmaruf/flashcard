import { notFound } from 'next/navigation'
import { LatihanView } from '@/components/learn/Materi'
import { getLevel } from '@/lib/de/content'
import { getPractice } from '@/lib/de/exercises'

export default async function LatihanPage({
  params,
  searchParams,
}: {
  params: Promise<{ level: string; topic: string }>
  searchParams: Promise<{ bagian?: string }>
}) {
  const { level, topic } = await params
  const { bagian } = await searchParams
  const lv = getLevel(level)
  const t = lv?.topics.find((x) => x.slug === topic)
  const practice = getPractice(level, topic)
  if (!lv || !t || !practice) notFound()
  return <LatihanView lv={lv} t={t} base="/de" practice={practice} bagian={bagian} />
}
