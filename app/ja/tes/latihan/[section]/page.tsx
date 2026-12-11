import { notFound } from 'next/navigation'
import JftPractice from '@/components/ja/JftPractice'
import { EXAM_SECTIONS, type ExamSection } from '@/lib/ja/exam'

export function generateStaticParams() {
  return EXAM_SECTIONS.map((s) => ({ section: s.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  return { title: `Latihan ${EXAM_SECTIONS.find((s) => s.id === section)?.label ?? 'JFT'}` }
}

/** Practice one JFT-Basic section (Huruf & Kosakata / Percakapan / Mendengar / Membaca). */
export default async function JaSectionPracticePage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!EXAM_SECTIONS.some((s) => s.id === section)) notFound()
  return <JftPractice section={section as ExamSection} />
}
