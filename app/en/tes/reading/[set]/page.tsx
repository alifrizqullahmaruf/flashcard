import { notFound } from 'next/navigation'
import ReadingTest from '@/components/en/tes/ReadingTest'
import { getReading, READING } from '@/lib/en/tes/reading'

export const generateStaticParams = () => READING.map((t) => ({ set: t.id }))

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }) {
  const t = getReading((await params).set)
  return { title: t ? `Reading ${t.title}` : 'Reading' }
}

export default async function ReadingTestPage({ params }: { params: Promise<{ set: string }> }) {
  const { set } = await params
  if (!getReading(set)) notFound()
  return <ReadingTest set={set} />
}
