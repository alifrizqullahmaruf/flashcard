import { notFound } from 'next/navigation'
import ListeningTest from '@/components/en/tes/ListeningTest'
import { getListening, LISTENING } from '@/lib/en/tes/listening'

export const generateStaticParams = () => LISTENING.map((t) => ({ set: t.id }))

export async function generateMetadata({ params }: { params: Promise<{ set: string }> }) {
  const t = getListening((await params).set)
  return { title: t ? `Listening ${t.title}` : 'Listening' }
}

export default async function ListeningTestPage({ params }: { params: Promise<{ set: string }> }) {
  const { set } = await params
  if (!getListening(set)) notFound()
  return <ListeningTest set={set} />
}
