import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import ContextPractice from '@/components/de/ContextPractice'
import { Heading } from '@/components/learn/ui'

export const metadata = { title: 'Latihan konteks' }

/** Fill-in & dictation with studied words — the same screen as Klar Deutsch; spelling: UK and US both accepted (IELTS rule). */
export default function EnKonteksPage() {
  return (
    <div className="flex flex-col gap-4">
      <Link href="/en" className="text-sm font-medium text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} />
        Beranda
      </Link>
      <Heading label="In context" title="Latihan konteks" subtitle="Kalimat rumpang & dikte. Ejaan UK dan US sama-sama diterima, seperti di tes IELTS." />
      <ContextPractice />
    </div>
  )
}
