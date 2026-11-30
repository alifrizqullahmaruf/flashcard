'use client'
import { BookOpen, Layers } from 'lucide-react'
import { Logo } from '@/components/learn/Logo'
import { CountsCard, CourseSwitcher, Heading, ProgressRow, RowLink, Section, StreakChip } from '@/components/learn/ui'
import { AccountChip } from '@/components/de/Account'
import { Disclaimer } from '@/components/en/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { levelForBand, EN_LEVELS } from '@/lib/en/levels'
import { daysUntil, getEnProfile } from '@/lib/en/profile'
import { overallBand } from '@/lib/en/score'
import { destination } from '@/lib/en/targets'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

/** Klar English home — same sections as Klar Deutsch: Hari ini · Target · Lanjut grammar · Kosakata. */
export default function EnHome() {
  const data = useProgress(() => ({ p: getEnProfile() }))
  if (!data?.p) return <div className="skeleton h-96 rounded-card-lg" />
  const p = data.p
  const d = destination(p.destination)
  const days = daysUntil(p.examDate)
  const target = overallBand(p.target)
  const level = EN_LEVELS.find((l) => l.id === levelForBand(target))!
  const test = p.testType === 'academic' ? 'IELTS Academic' : 'IELTS General Training'

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center justify-between">
        <Logo course="en" />
        <div className="flex items-center gap-4">
          <CourseSwitcher label={`English · ${level.label}`} />
          <StreakChip course="en" />
          <AccountChip />
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <Heading as="div" label="Today" title="Hari ini" />
        <CountsCard
          counts={[
            { n: 0, label: 'Ulang' },
            { n: 0, label: 'Kata baru' },
            { n: 0, label: 'Grammar' },
          ]}
          cta={null}
          emptyText="Kosakata & latihan sedang disiapkan. Targetmu sudah tersimpan."
          footnote={`Kata baru hari ini 0/${p.dailyNew}`}
        />
      </section>

      <Section label="Target tes">
        <ProgressRow
          href="/en/progress"
          title={test}
          subtitle={`${d.label} · ${days == null ? 'tanggal tes belum diatur' : days === 0 ? 'tes hari ini' : `tes ${days} hari lagi`}`}
          value="–"
          unit={`/ band ${fmt(target)}`}
          pct={0}
        />
      </Section>

      <Section label="Lanjut grammar">
        <RowLink
          href="/en/materi"
          icon={<BookOpen size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title="Jamak -s & countable/uncountable"
          subtitle="Segera hadir · kesalahan paling sering pelajar Indonesia"
        />
      </Section>

      <Section label={`Kosakata ${level.label}`} action={{ href: '/en/kartu', text: 'Semua' }}>
        <RowLink
          href="/en/kartu"
          icon={<Layers size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title="Kosakata kerja & sehari-hari"
          subtitle="±3.000 kata inti · segera hadir"
        />
      </Section>

      <Disclaimer />
    </div>
  )
}
