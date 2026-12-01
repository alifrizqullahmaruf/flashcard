'use client'
import Link from 'next/link'
import { ChevronRight, Clock, Headphones } from 'lucide-react'
import { Heading, ListCard } from '@/components/learn/ui'
import { Disclaimer } from '@/components/en/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { getEnProfile } from '@/lib/en/profile'
import { listeningSummary } from '@/lib/en/tes/store'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

const SOON = [
  'Reading General Training: teks sehari-hari, teks kerja, satu teks panjang',
  'Writing: surat dengan pemeriksa 3 poin wajib & nada, lalu esai',
  'Speaking: rekam jawaban Part 1–3, latihan pelafalan (th, v, konsonan akhir)',
  'Simulasi semua skill + rapor band per skill dibandingkan targetmu',
]

export default function EnTes() {
  const data = useProgress(() => ({ s: listeningSummary(), target: getEnProfile()?.target.listening ?? null }))

  return (
    <div className="flex flex-col gap-5">
      <Heading label="Test" title="Tes IELTS" subtitle="General Training · format komputer" />

      <Link href="/en/tes/listening" className="rounded-card-lg bg-ink text-white p-5 flex items-center gap-4 btn-press">
        <Headphones size={28} strokeWidth={1.6} />
        <div className="flex-1">
          <p className="font-semibold text-lg leading-tight">Listening</p>
          <p className="text-sm opacity-80">
            4 part · 40 soal · ±25 menit
            {data?.s.latest && <> · terakhir band {fmt(data.s.latest.band)}</>}
            {data?.target != null && <> · target {fmt(data.target)}</>}
          </p>
        </div>
        <ChevronRight size={20} />
      </Link>

      <section className="flex flex-col gap-3">
        <p className="de-label flex items-center gap-1">
          <Clock size={11} />
          Segera hadir
        </p>
        <ListCard>
          {SOON.map((x) => (
            <div key={x} className="px-4 py-3 text-sm">
              {x}
            </div>
          ))}
        </ListCard>
      </section>
      <Disclaimer />
    </div>
  )
}
