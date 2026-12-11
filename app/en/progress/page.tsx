'use client'
import Link from 'next/link'
import { Heading, ListCard, Section, StatHero } from '@/components/learn/ui'
import { BadgeWall, SettingsCard, WeeklyRecap, XpCard } from '@/components/learn/ProgressExtras'
import { getXpState } from '@/lib/learn/engagement'
import { TargetBands } from '@/components/en/TargetBands'
import { Disclaimer } from '@/components/en/Disclaimer'
import { InstallCard, OfflineDownload } from '@/components/de/Pwa'
import { enOfflineUrls } from '@/components/en/offline-urls'
import { useProgress } from '@/lib/de/useProgress'
import { getStreak } from '@/lib/learn/srs'
import { EN_LEVELS, levelForBand } from '@/lib/en/levels'
import { getEnProfile } from '@/lib/en/profile'
import { matureWords } from '@/lib/en/progress'
import { overallBand } from '@/lib/en/score'
import { CHECKED, destination } from '@/lib/en/targets'
import { listeningSummary, readingSummary } from '@/lib/en/tes/store'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

const DOCS = [
  { label: 'Writing — kriteria penilaian resmi', href: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf' },
  { label: 'Speaking — kriteria penilaian resmi', href: 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf' },
  { label: 'Cara skor & band dihitung', href: 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail' },
]

/** Klar English progress — same frame as Klar Deutsch (big readiness card first), with bands instead of %. */
export default function EnProgress() {
  const data = useProgress(() => {
    const x = getXpState('en')
    const st = getStreak('en')
    return {
      p: getEnProfile(),
      streak: st.count,
      listening: listeningSummary().latest?.band ?? null,
      reading: readingSummary().latest?.band ?? null,
      metrics: {
        streak: Math.max(st.count, st.best),
        words: matureWords(),
        reviews: x.reviews,
        accuracy: x.reviews ? Math.round((x.correct / x.reviews) * 100) : 0,
        days: x.days,
        exams: x.sims + x.sections,
      },
    }
  })
  if (!data?.p) return <div className="skeleton h-96 rounded-card-lg" />
  const p = data.p
  const d = destination(p.destination)
  const target = overallBand(p.target)
  const level = EN_LEVELS.find((l) => l.id === levelForBand(target))!

  return (
    <div className="flex flex-col gap-4">
      <Heading label="My progress" title="Progress" />

      <StatHero
        label="Perkiraan band"
        value="–"
        aside={<span className="text-xs font-extrabold text-ink-muted">Streak {data.streak} hari</span>}
        pct={0}
        stats={[
          { value: fmt(target), label: 'target band keseluruhan' },
          { value: `${level.label} (${level.bands})`, label: 'level CEFR target' },
        ]}
        note="Perkiraan band muncul setelah kamu mengerjakan latihan dan tes simulasi. Band di aplikasi ini perkiraan, bukan nilai resmi."
      />

      <XpCard course="en" />

      <Section label="Target per skill">
        <TargetBands target={p.target} current={{ ...(data.listening == null ? {} : { listening: data.listening }), ...(data.reading == null ? {} : { reading: data.reading }) }} />
        <div className="text-sm text-ink-muted flex flex-col gap-1">
          <p>
            <b>{d.label}</b> · {d.detail}
          </p>
          {d.source && (
            <a href={d.source} target="_blank" rel="noreferrer" className="text-xs font-bold text-ink-subtle underline w-fit">
              Sumber resmi (dicek {CHECKED})
            </a>
          )}
          <Link href="/en/mulai-belajar" className="text-xs font-bold text-ink-subtle underline w-fit">
            Ubah tujuan atau target
          </Link>
        </div>
      </Section>

      <WeeklyRecap course="en" />

      <BadgeWall metrics={data.metrics} />

      <Section label="Dokumen resmi">
        <ListCard>
          {DOCS.map((x) => (
            <a key={x.href} href={x.href} target="_blank" rel="noreferrer" className="flex items-center justify-between px-4 py-3 text-sm active:bg-bg-soft">
              <span>{x.label}</span>
              <span className="text-ink-subtle">↗</span>
            </a>
          ))}
        </ListCard>
      </Section>

      <SettingsCard course="en" />

      <Section label="Aplikasi">
        <InstallCard variant="progress" />
        <OfflineDownload urls={enOfflineUrls} doneKey="en:offline-downloaded" what="semua kartu kosakata dan suaranya (±65 MB)" />
      </Section>

      <Link href="/en/kredit" className="text-xs font-bold text-ink-subtle underline self-center">
        Kredit & lisensi
      </Link>
      <Disclaimer />
    </div>
  )
}
