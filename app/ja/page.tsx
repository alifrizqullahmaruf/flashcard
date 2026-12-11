'use client'
import Link from 'next/link'
import { BookOpen, ChevronRight, Flame, GraduationCap, Layers, Timer, Type } from 'lucide-react'
import { Logo } from '@/components/learn/Logo'
import { CourseSwitcher, Heading, ProgressRow, RowLink, Section, StreakChip } from '@/components/learn/ui'
import { JaContextCard, JaTodayCard } from '@/components/ja/JaToday'
import { ContinueCard, LevelChip, QuestsCard, ReminderBanner } from '@/components/learn/Engagement'
import { AccountChip } from '@/components/de/Account'
import { Disclaimer } from '@/components/ja/Disclaimer'
import { useProgress } from '@/lib/de/useProgress'
import { daysUntil, getJaProfile } from '@/lib/ja/profile'
import { JA_CATEGORIES } from '@/lib/ja/content'
import { hardWords } from '@/lib/ja/hard'
import { nextGrammarTopic } from '@/lib/ja/progress'
import { readiness } from '@/lib/ja/readiness'

/** Klar Japanese home — same sections as the other courses: Hari ini · Target · Lanjut pola · Kosakata. */
export default function JaHome() {
  const data = useProgress(() => ({ p: getJaProfile(), next: nextGrammarTopic(), r: readiness(), hard: hardWords().length }))
  if (!data?.p) return <div className="skeleton h-96 rounded-card-lg" />
  const { r, next } = data
  const days = daysUntil(data.p.examDate)
  const countdown = days == null ? '' : days === 0 ? ' · tes hari ini' : ` · tes ${days} hari lagi`
  const startLevel = data.p.start === 'kana' ? 'kana' : 'a1'

  return (
    <div className="flex flex-col gap-8 stagger-up">
      <header className="flex items-center justify-between">
        <Logo course="ja" />
        <div className="flex items-center gap-4">
          <CourseSwitcher label={`日本語 · ${r.targetLabel}`} />
          <StreakChip course="ja" />
          <AccountChip />
        </div>
      </header>

      <ReminderBanner course="ja" href="/ja/hari-ini" />

      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-3">
          <Heading as="div" label="今日 · Today" title="Hari ini" />
          <LevelChip course="ja" href="/ja/progress" />
        </div>
        <JaTodayCard />
        <JaContextCard />
      </section>

      <QuestsCard course="ja" />

      <Section label="Cepat & fokus">
        <RowLink
          href="/ja/cepat"
          icon={<Timer size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title="Sesi 1 menit"
          subtitle="Ulang cepat beberapa kartu saat waktu mepet"
        />
        <RowLink
          href="/ja/kata-sulit"
          icon={<Flame size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title={`Kata sulit${data.hard ? ` · ${data.hard}` : ''}`}
          subtitle={data.hard ? 'Kata yang sering lupa, diulang sebentar' : 'Belum ada kata yang sering lupa'}
        />
        <ContinueCard course="ja" />
      </Section>

      <Section label="Target tes">
        <ProgressRow
          href="/ja/progress"
          title={`JFT-Basic ${r.targetLabel}`}
          subtitle={`${r.mature}/${r.total} kata matang · ${r.grammarMastered}/${r.grammarTotal} pola · simulasi ${r.bestSimPct == null ? '–' : `${r.bestSimPct}%`}${countdown}`}
          value={`${r.pct}%`}
          unit="siap"
          pct={r.pct}
        />
      </Section>

      <Section label="Lanjut pola kalimat">
        <RowLink
          href={next ? `/ja/materi/${next.level}/${next.topic.slug}` : '/ja/materi'}
          icon={<BookOpen size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title={next ? next.topic.title : 'Semua pola dikuasai'}
          subtitle={next ? next.topic.summary : 'Ulangi soal pola di Hari ini supaya tidak lupa'}
        />
      </Section>

      <Section label="Latihan tes">
        <RowLink
          href="/ja/tes"
          icon={<GraduationCap size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title="Simulasi JFT-Basic"
          subtitle="4 bagian · tanpa romaji & furigana · ±25 menit"
        />
        <RowLink
          href="/ja/kana"
          icon={<Type size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />}
          title="Tabel kana"
          subtitle="Hiragana & katakana, ketuk untuk mendengar"
        />
      </Section>

      <Section label="Kosakata" action={{ href: '/ja/kartu', text: `Semua (${Object.values(JA_CATEGORIES).flat().length})` }}>
        <ul className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
          {JA_CATEGORIES[startLevel].slice(0, 5).map((c) => (
            <li key={c.slug}>
              <Link href={`/ja/kartu/${startLevel}/${c.slug}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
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
