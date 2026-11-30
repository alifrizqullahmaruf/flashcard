'use client'
import Link from 'next/link'
import { TargetBands } from '@/components/en/TargetBands'
import { Disclaimer } from '@/components/en/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { getEnProfile } from '@/lib/en/profile'
import { CHECKED, destination } from '@/lib/en/targets'

const DESCRIPTORS = [
  { label: 'Writing (kriteria penilaian resmi)', href: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf' },
  { label: 'Speaking (kriteria penilaian resmi)', href: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf' },
  { label: 'Cara skor & band dihitung', href: 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail' },
]

export default function EnProgress() {
  const data = useProgress(() => ({ p: getEnProfile() }))
  if (!data?.p) return <div className="skeleton h-96 rounded-card-lg" />
  const p = data.p
  const d = destination(p.destination)

  return (
    <div className="flex flex-col gap-5">
      <header>
        <p className="de-label">Progress</p>
        <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">Band-mu</h1>
      </header>

      <TargetBands target={p.target} />
      <div className="text-sm text-ink-muted flex flex-col gap-1">
        <p>
          Target: <b>{d.label}</b> · {d.detail}
        </p>
        {d.overall != null && <p>Syarat resmi: band keseluruhan {String(d.overall).replace('.', ',')}.</p>}
        {d.source && (
          <a href={d.source} target="_blank" rel="noreferrer" className="text-xs font-bold text-ink-subtle underline w-fit">
            Sumber resmi (dicek {CHECKED})
          </a>
        )}
        <Link href="/en/mulai-belajar" className="text-xs font-bold text-ink-subtle underline w-fit">
          Ubah target
        </Link>
      </div>

      <section className="flex flex-col gap-2">
        <p className="de-label">Dokumen resmi</p>
        <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint">
          {DESCRIPTORS.map((x) => (
            <a key={x.href} href={x.href} target="_blank" rel="noreferrer" className="flex items-center justify-between px-4 py-3 text-sm">
              <span>{x.label}</span>
              <span className="text-ink-subtle">↗</span>
            </a>
          ))}
        </div>
      </section>

      <Disclaimer />
    </div>
  )
}
