'use client'
import Link from 'next/link'
import { ChevronRight, GraduationCap } from 'lucide-react'
import { Heading, ListCard, Section, StatHero } from '@/components/learn/ui'
import { Disclaimer } from '@/components/ja/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { EXAM_SECTIONS, getExamResults } from '@/lib/ja/exam'
import { JA_LEVELS } from '@/lib/ja/levels'
import { readiness } from '@/lib/ja/readiness'

const label = (id: string) => JA_LEVELS.find((l) => l.id === id)?.label ?? id
const day = (iso: string) => new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })

export default function JaTes() {
  const data = useProgress(() => ({ sims: getExamResults().sims, practice: getExamResults().practice, r: readiness() }))
  const sims = data?.sims

  return (
    <div className="flex flex-col gap-5 stagger-up">
      <Heading label="試験 · Test" title="Tes JFT-Basic" subtitle="Simulasi 4 bagian dengan format tes komputer" />

      {data && (
        <StatHero
          label={`Siap JFT-Basic ${data.r.targetLabel}`}
          value={`${data.r.pct}%`}
          pct={data.r.pct}
          stats={[
            { value: `${data.r.mature}/${data.r.total}`, label: 'kata matang (50%)' },
            { value: `${data.r.grammarMastered}/${data.r.grammarTotal}`, label: 'pola dikuasai (50%)' },
            { value: data.r.bestSimPct == null ? '–' : `${data.r.bestSimPct}%`, label: 'simulasi terbaik' },
          ]}
          note="Perkiraan kesiapan dari progres belajar, bukan skor resmi JFT-Basic."
        />
      )}

      <Link href="/ja/tes/simulasi" className="rounded-card-lg bg-ink text-white p-5 flex items-center gap-4 btn-press transition-transform duration-150 active:scale-[0.99]">
        <GraduationCap size={28} strokeWidth={1.6} />
        <div className="flex-1">
          <p className="font-semibold text-lg leading-tight">Simulasi lengkap</p>
          <p className="text-sm opacity-80">
            {EXAM_SECTIONS.map((s) => s.label).join(' · ')}
            {sims?.[0] && <> · terakhir {sims[0].pct}%</>}
          </p>
        </div>
        <ChevronRight size={20} />
      </Link>

      <Section label="Latihan per bagian">
        <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
          {EXAM_SECTIONS.map((s) => {
            const best = data ? data.practice[`${data.r.target}:${s.id}`]?.best : undefined
            return (
              <Link key={s.id} href={`/ja/tes/latihan/${s.id}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="font-medium leading-tight">{s.label}</p>
                  <p lang="ja" className="text-[13px] text-ink-subtle">
                    {s.ja} · ±{s.size} soal
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums">{best == null ? '–' : `${best}%`}</span>
                <ChevronRight className="text-ink-subtle" size={18} />
              </Link>
            )
          })}
        </div>
        <p className="text-[11px] text-ink-subtle">Angka kanan = skor terbaikmu di level target.</p>
      </Section>

      <Section label="Tentang JFT-Basic">
        <div className="text-sm text-ink-muted flex flex-col gap-2">
          <p>Tes komputer dari The Japan Foundation, ±60 menit, diadakan berkali-kali dalam setahun (tidak hanya 2× seperti JLPT). Hasil keluar langsung setelah tes.</p>
          <p>
            Skor 10–250. Sejak Agustus 2026: <b>A1</b> 145–174 · <b>A2.1</b> 175–199 · <b>A2.2</b> 200–250. Visa kerja SSW (Tokutei Ginou) meminta <b>A2.2</b>.
          </p>
          <a href="https://www.jpf.go.jp/jft-basic/" target="_blank" rel="noreferrer" className="text-xs font-bold text-ink-subtle underline w-fit">
            Situs resmi JFT-Basic
          </a>
        </div>
      </Section>

      {sims && sims.length > 0 && (
        <Section label="Riwayat simulasi">
          <ListCard>
            {sims.slice(0, 10).map((s) => (
              <div key={s.id} className="px-4 py-3 flex items-center gap-3 text-sm">
                <span className="flex-1">
                  {day(s.id)} · materi {label(s.level)}
                </span>
                <span className="font-semibold tabular-nums">{s.pct}%</span>
              </div>
            ))}
          </ListCard>
        </Section>
      )}

      <Disclaimer />
    </div>
  )
}
