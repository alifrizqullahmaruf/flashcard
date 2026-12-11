'use client'
import Link from 'next/link'
import { BookOpen, ChevronRight, FileText, Headphones, Layers } from 'lucide-react'
import { Logo } from '@/components/learn/Logo'
import { CourseSwitcher, Heading, ProgressRow, RowLink, Section, StreakChip } from '@/components/learn/ui'
import { LevelChip, QuestsCard, ReminderBanner } from '@/components/learn/Engagement'
import { EnContextCard, EnTodayCard } from '@/components/en/EnToday'
import { AccountChip } from '@/components/de/Account'
import { Disclaimer } from '@/components/en/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { levelForBand, EN_LEVELS } from '@/lib/en/levels'
import { daysUntil, getEnProfile } from '@/lib/en/profile'
import { overallBand } from '@/lib/en/score'
import { destination } from '@/lib/en/targets'
import { EN_CATEGORIES } from '@/lib/en/content'
import { nextGrammarTopic } from '@/lib/en/progress'
import { nextListening, nextReading } from '@/lib/en/tes/store'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

/** Klar English home — same sections as Klar Deutsch: Hari ini · Target · Lanjut grammar · Kosakata. */
export default function EnHome() {
  const data = useProgress(() => ({ p: getEnProfile(), next: nextGrammarTopic(), listening: nextListening(), reading: nextReading() }))
  if (!data?.p) return <div className="skeleton h-96 rounded-card-lg" />
  const p = data.p
  const d = destination(p.destination)
  const days = daysUntil(p.examDate)
  const target = overallBand(p.target)
  const level = EN_LEVELS.find((l) => l.id === levelForBand(target))!
  const test = p.testType === 'academic' ? 'IELTS Academic' : 'IELTS General Training'

  return (
    <div className="flex flex-col gap-8 stagger-up">
      <header className="flex items-center justify-between">
        <Logo course="en" />
        <div className="flex items-center gap-4">
          <CourseSwitcher label={`English · ${level.label}`} />
          <StreakChip course="en" />
          <AccountChip />
        </div>
      </header>

      <ReminderBanner course="en" href="/en/hari-ini" />

      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-3">
          <Heading as="div" label="Today" title="Hari ini" />
          <LevelChip course="en" href="/en/progress" />
        </div>
        <EnTodayCard />
        <EnContextCard />
      </section>

      <QuestsCard course="en" />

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
          href={data.next ? `/en/materi/${data.next.level}/${data.next.topic.slug}` : '/en/materi'}
          icon={<BookOpen size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title={data.next ? data.next.topic.title : 'Semua materi dikuasai'}
          subtitle={data.next ? data.next.topic.summary : 'Ulangi soal grammar di Hari ini supaya tidak lupa'}
        />
      </Section>

      <Section label="Latihan tes">
        <RowLink
          href={data.listening.href}
          icon={<Headphones size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title={data.listening.title}
          subtitle={data.listening.subtitle}
        />
        <RowLink
          href={data.reading.href}
          icon={<FileText size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title={data.reading.title}
          subtitle={data.reading.subtitle}
        />
      </Section>

      <Section label="Kosakata B1" action={{ href: '/en/kartu', text: `Semua (${EN_CATEGORIES.b1.length + EN_CATEGORIES.b2.length})` }}>
        <ul className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
          {EN_CATEGORIES.b1.slice(0, 5).map((c) => (
            <li key={c.slug}>
              <Link href={`/en/kartu/b1/${c.slug}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                <Layers size={16} className="text-ink-muted" />
                <span className="flex-1 font-medium">{c.title}</span>
                <span className="text-sm text-ink-subtle">{c.words.length}</span>
                <ChevronRight size={16} strokeWidth={1.75} className="text-ink-subtle" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Disclaimer />
    </div>
  )
}
