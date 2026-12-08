'use client'
import Link from 'next/link'
import { ArrowLeft, ChevronRight, Timer } from 'lucide-react'
import { useProgress } from '@/lib/de/useProgress'
import { DRILLS, READING, READING_LABEL, READING_MINUTES, sectionNumbers } from '@/lib/en/tes/reading'
import { getReadingResults, readingKey, readingSummary } from '@/lib/en/tes/store'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

const SECTION_INFO = ['Iklan & pengumuman sehari-hari', 'Teks seputar pekerjaan', 'Satu teks panjang, topik umum']

export default function ReadingHome() {
  const data = useProgress(() => {
    const r = getReadingResults()
    return { practice: r.practice, sims: r.sims.slice(0, 5), sum: readingSummary(r) }
  })
  const best = (key: string) => data?.practice[key]?.best

  return (
    <div className="flex flex-col gap-5">
      <Link href="/en/tes" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Tes
      </Link>
      <header>
        <p className="de-label">Test · Reading</p>
        <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">Reading GT</h1>
        <p className="text-ink-muted mt-1">General Training: teks dari kehidupan sehari-hari dan tempat kerja. 40 soal, {READING_MINUTES} menit.</p>
      </header>

      <section className="flex flex-col gap-2">
        <p className="de-label">Latihan dasar (B1) · satu jenis soal</p>
        <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
          {DRILLS.map((d) => {
            const b = best(readingKey('drill', d.id))
            const kind = d.block.groups[0].kind
            return (
              <Link key={d.id} href={`/en/tes/reading/dasar/${d.id}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="font-medium leading-tight">{d.title}</p>
                  <p className="text-[13px] text-ink-subtle">
                    {READING_LABEL[kind]} · {d.block.groups.reduce((s, g) => s + (g.kind === 'multi' ? 2 : g.items.length), 0)} soal + tips
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{b == null ? '–' : `${b}%`}</span>
                <ChevronRight className="text-ink-subtle" size={18} />
              </Link>
            )
          })}
        </div>
      </section>

      {READING.map((t) => (
        <section key={t.id} className="flex flex-col gap-2">
          <p className="de-label">{t.title}</p>
          <Link href={`/en/tes/reading/${t.id}`} className="rounded-card-lg bg-ink text-white p-4 flex items-center gap-3 btn-press">
            <Timer size={24} strokeWidth={1.6} />
            <div className="flex-1">
              <p className="font-semibold leading-tight">Simulasi tes lengkap</p>
              <p className="text-[13px] opacity-80">40 soal · {READING_MINUTES} menit · perkiraan band</p>
            </div>
            <ChevronRight size={18} />
          </Link>
          <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
            {t.sections.map((s, i) => {
              const b = best(readingKey(t.id, s.n))
              return (
                <Link key={s.n} href={`/en/tes/reading/${t.id}/${s.n}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                  <span className="text-sm tabular-nums w-6 shrink-0 font-semibold">S{s.n}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium leading-tight">Latihan Section {s.n}</p>
                    <p className="text-[13px] text-ink-subtle">
                      {SECTION_INFO[i]} · {sectionNumbers(s).length} soal · tanpa waktu
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">{b == null ? '–' : `${b}%`}</span>
                  <ChevronRight className="text-ink-subtle" size={18} />
                </Link>
              )
            })}
          </div>
        </section>
      ))}

      {data && data.sims.length > 0 && (
        <section className="flex flex-col gap-2">
          <p className="de-label">Riwayat simulasi</p>
          <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
            {data.sims.map((s) => (
              <div key={s.id} className="flex items-center gap-3 px-4 py-3 text-sm">
                <span className="flex-1">
                  {new Date(s.id).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} · {READING.find((t) => t.id === s.set)?.title}
                </span>
                <span className="tabular-nums">{s.raw}/40</span>
                <span className="font-semibold w-16 text-right">band {fmt(s.band)}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
