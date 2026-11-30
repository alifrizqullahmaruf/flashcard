'use client'
import Link from 'next/link'
import { BookOpenText, CalendarDays, Headphones, Layers, PenLine, Mic } from 'lucide-react'
import { EnLogo } from '@/components/en/EnLogo'
import { TargetBands } from '@/components/en/TargetBands'
import { Disclaimer } from '@/components/en/Disclaimer'
import { AccountChip } from '@/components/de/Account'
import { useProgress } from '@/lib/de/useProgress'
import { daysUntil, getEnProfile } from '@/lib/en/profile'
import { destination } from '@/lib/en/targets'

// What the learner will be able to do, in the order we build it (Listening first: it is the weakest
// skill of Indonesian GT test takers, mean band 5.59 in the official 2024–25 data).
const NEXT = [
  { Icon: Layers, title: 'Kosakata kerja & sehari-hari', hint: '±3.000 kata inti, dengan audio dan latihan ejaan' },
  { Icon: Headphones, title: 'Listening', hint: 'Prioritas: skill paling lemah peserta Indonesia' },
  { Icon: BookOpenText, title: 'Reading General Training', hint: 'Teks sehari-hari, teks kerja, teks panjang' },
  { Icon: PenLine, title: 'Writing', hint: 'Surat (3 poin wajib, nada yang tepat) & esai' },
  { Icon: Mic, title: 'Speaking', hint: 'Rekam jawaban, bandingkan contoh' },
]

export default function EnHome() {
  const data = useProgress(() => ({ p: getEnProfile() }))
  if (!data?.p) return <div className="skeleton h-96 rounded-card-lg" />
  const p = data.p
  const d = destination(p.destination)
  const days = daysUntil(p.examDate)

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center justify-between">
        <EnLogo />
        <AccountChip />
      </header>

      <div>
        <p className="de-label">Persiapan IELTS General Training</p>
        <h1 className="text-[2rem] font-semibold tracking-tight leading-tight mt-1">{d.label}</h1>
        <p className="text-sm text-ink-muted mt-1 flex items-center gap-1.5">
          <CalendarDays size={15} />
          {days == null ? 'Tanggal tes belum diatur' : days === 0 ? 'Tes hari ini. Semangat!' : `Tes ${days} hari lagi`}
        </p>
      </div>

      <TargetBands target={p.target} />
      <p className="text-xs text-ink-subtle -mt-2">Perkiraan band muncul setelah kamu mengerjakan latihan atau tes simulasi.</p>

      <section className="flex flex-col gap-3">
        <p className="de-label">Segera hadir</p>
        <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint">
          {NEXT.map(({ Icon, title, hint }) => (
            <div key={title} className="flex items-center gap-3 px-4 py-3">
              <Icon size={18} className="text-ink-subtle shrink-0" />
              <span className="flex-1">
                <span className="block font-medium text-sm">{title}</span>
                <span className="block text-[13px] text-ink-subtle">{hint}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <Link href="/en/mulai-belajar" className="text-sm font-bold text-ink-muted underline w-fit">
        Ubah negara tujuan, target, atau tanggal tes
      </Link>
      <Disclaimer />
    </div>
  )
}
