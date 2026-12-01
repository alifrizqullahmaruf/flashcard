'use client'
import Link from 'next/link'
import { ArrowLeft, ChevronRight, Timer } from 'lucide-react'
import { useProgress } from '@/lib/de/useProgress'
import { LISTENING } from '@/lib/en/tes/listening'
import { getListeningResults, listeningSummary, practiceKey } from '@/lib/en/tes/store'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

const PART_INFO = [
  'Percakapan sehari-hari · isian formulir',
  'Monolog sehari-hari · denah & pilihan',
  'Diskusi pelatihan · pilihan & menjodohkan',
  'Ceramah singkat · isian catatan',
]

export default function ListeningHome() {
  const data = useProgress(() => {
    const r = getListeningResults()
    return { practice: r.practice, sims: r.sims.slice(0, 5), sum: listeningSummary(r) }
  })

  return (
    <div className="flex flex-col gap-5">
      <Link href="/en/tes" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Tes
      </Link>
      <header>
        <p className="de-label">Test · Listening</p>
        <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">Listening</h1>
        <p className="text-ink-muted mt-1">Sama untuk General Training dan Academic. Rekaman diputar sekali, seperti tes komputer.</p>
      </header>

      {LISTENING.map((t) => (
        <section key={t.id} className="flex flex-col gap-2">
          <p className="de-label">{t.title}</p>
          <Link href={`/en/tes/listening/${t.id}`} className="rounded-card-lg bg-ink text-white p-4 flex items-center gap-3 btn-press">
            <Timer size={24} strokeWidth={1.6} />
            <div className="flex-1">
              <p className="font-semibold leading-tight">Simulasi tes lengkap</p>
              <p className="text-[13px] opacity-80">40 soal · ±25 menit · perkiraan band</p>
            </div>
            <ChevronRight size={18} />
          </Link>
          <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
            {t.parts.map((p, i) => {
              const best = data?.practice[practiceKey(t.id, p.n)]?.best
              return (
                <Link key={p.n} href={`/en/tes/listening/${t.id}/${p.n}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                  <span className="text-sm tabular-nums w-6 shrink-0 font-semibold">P{p.n}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium leading-tight">Latihan Part {p.n}</p>
                    <p className="text-[13px] text-ink-subtle">{PART_INFO[i]}</p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">{best == null ? '–' : `${best / 10}/10`}</span>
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
                  {new Date(s.id).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} · {LISTENING.find((t) => t.id === s.set)?.title}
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
