import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { CATEGORIES, LEVELS } from '@/lib/de/content'
import { CategoryIcon } from '@/components/de/icons'
import { Logo } from '@/components/de/Logo'
import { ContextCard, NextTopicCard, ReadinessRow, StreakChip, TodayCard } from '@/components/de/HomeToday'
import { InstallCard } from '@/components/de/Pwa'
import { AccountChip } from '@/components/de/Account'
import { CourseSwitcher, Heading, Section } from '@/components/learn/ui'
import { LevelChip, QuestsCard, ReminderBanner } from '@/components/learn/Engagement'

export default function DeHome() {
  const a1 = LEVELS[0]
  const cats = CATEGORIES.a1
  return (
    <div className="flex flex-col gap-8 stagger-up">
      <header className="flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-4">
          <CourseSwitcher label={`Deutsch · ${a1.label}`} />
          <StreakChip />
          <AccountChip />
        </div>
      </header>

      <ReminderBanner course="de" href="/de/hari-ini" />

      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-3">
          <Heading as="div" label="Heute" title="Hari ini" />
          <LevelChip course="de" href="/de/progress" />
        </div>
        <TodayCard />
        <ContextCard />
      </section>

      <QuestsCard course="de" />

      <InstallCard variant="home" />

      <Section label="Target ujian">
        <ReadinessRow />
      </Section>

      <Section label="Lanjut grammar">
        <NextTopicCard />
      </Section>

      <Section label={`Kosakata ${a1.label}`} action={{ href: '/de/kartu', text: `Semua (${cats.length})` }}>
        <ul className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
          {cats.slice(0, 5).map((c) => (
            <li key={c.slug}>
              <Link href={`/de/kartu/a1/${c.slug}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                <CategoryIcon slug={c.slug} size={16} />
                <span className="flex-1 font-medium">{c.title}</span>
                <span className="text-sm text-ink-subtle">{c.words.length}</span>
                <ChevronRight size={16} strokeWidth={1.75} className="text-ink-subtle" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
