'use client'
import Link from 'next/link'
import { Heading, ListCard, Section, StatHero } from '@/components/learn/ui'
import { Disclaimer } from '@/components/ja/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { getStreak } from '@/lib/learn/srs'
import { JA_LEVELS } from '@/lib/ja/levels'
import { readiness } from '@/lib/ja/readiness'

/** Klar Japanese progress — same frame as the other courses: readiness card, then per level. */
export default function JaProgress() {
  const data = useProgress(() => ({ r: readiness(), streak: getStreak('ja').count }))
  if (!data) return <div className="skeleton h-96 rounded-card-lg" />
  const { r } = data

  return (
    <div className="flex flex-col gap-5">
      <Heading label="進歩 · My progress" title="Progress" />

      <StatHero
        label={`Siap JFT-Basic ${r.targetLabel}`}
        value={`${r.pct}%`}
        aside={<span className="text-xs font-extrabold text-ink-muted">Streak {data.streak} hari</span>}
        pct={r.pct}
        stats={[
          { value: `${r.mature}/${r.total}`, label: 'kata dikuasai (≥ 21 hari)' },
          { value: r.lastSim ? `${r.lastSim.pct}%` : '–', label: `simulasi terakhir${r.simCount ? ` · ${r.simCount}×` : ''}` },
        ]}
        note="Siap = kata sampai level targetmu yang sudah dikuasai (jadwal ulang ≥ 21 hari). Ini perkiraan kesiapan, bukan skor resmi."
      />

      <Section label="Per level">
        <ListCard>
          {r.levels.map((l) => {
            const lv = JA_LEVELS.find((x) => x.id === l.level)!
            const pct = l.total ? Math.round((l.mature / l.total) * 100) : 0
            return (
              <div key={l.level} className="px-4 py-3 flex flex-col gap-2">
                <div className="flex items-baseline gap-2 text-sm">
                  <span className="font-semibold">{lv.label}</span>
                  <span className="text-ink-subtle flex-1 truncate">{lv.use}</span>
                  <span className="tabular-nums text-ink-muted">{pct}%</span>
                </div>
                <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
                  <div className="h-full bg-ink" style={{ width: `${pct}%` }} />
                </div>
                <p className="text-xs text-ink-subtle">
                  {l.seen} dipelajari · {l.mature} dikuasai · {l.total} kartu
                </p>
              </div>
            )
          })}
        </ListCard>
      </Section>

      <div className="flex flex-col gap-1 text-xs font-bold text-ink-subtle">
        <Link href="/ja/mulai-belajar" className="underline w-fit">
          Ubah target & kecepatan belajar
        </Link>
        <Link href="/ja/kredit" className="underline w-fit">
          Kredit & sumber
        </Link>
      </div>
      <Disclaimer />
    </div>
  )
}
