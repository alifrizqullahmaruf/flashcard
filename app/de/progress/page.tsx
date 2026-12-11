'use client'
import Link from 'next/link'
import { CATEGORIES, LEVELS } from '@/lib/de/content'
import { countStates, getStreak, getTopicStatus, levelReadiness, topicStage, type CardState } from '@/lib/de/progress'
import { useProgress } from '@/lib/de/useProgress'
import { CategoryIcon } from '@/components/de/icons'
import { STATE_STYLE, StateBar } from '@/components/de/CardStats'
import { TopicStageIcon } from '@/components/de/TopicStatus'
import { InstallCard, OfflineDownload } from '@/components/de/Pwa'
import { deOfflineUrls } from '@/components/de/offline-urls'
import { Heading, StatHero } from '@/components/learn/ui'
import { BadgeWall, SettingsCard, WeeklyRecap, XpCard } from '@/components/learn/ProgressExtras'
import { getXpState } from '@/lib/learn/engagement'

export default function ProgressPage() {
  const lv = LEVELS[0]
  const cats = CATEGORIES.a1
  const ready = lv.topics.filter((t) => t.body)
  const data = useProgress(() => {
    const readiness = levelReadiness('a1')
    const x = getXpState('de')
    const st = getStreak()
    return {
      readiness,
      counts: Object.fromEntries(cats.map((c) => [c.slug, countStates('a1', c.slug)])) as Record<string, Record<CardState, number>>,
      streak: st.count,
      stages: Object.fromEntries(ready.map((t) => [t.slug, topicStage(getTopicStatus('a1', t.slug))])),
      metrics: {
        streak: Math.max(st.count, st.best),
        words: readiness.hafal,
        reviews: x.reviews,
        accuracy: x.reviews ? Math.round((x.correct / x.reviews) * 100) : 0,
        days: x.days,
        exams: x.sims + x.sections,
      },
    }
  })

  if (!data) return <div className="skeleton h-96 rounded-card-lg" />
  const r = data.readiness

  return (
    <div className="flex flex-col gap-4">
      <Heading label="Fortschritt" title="Progress" />

      <StatHero
        label={`Kesiapan ${lv.label}`}
        value={`${r.pct}%`}
        aside={<span className="text-xs font-extrabold text-ink-muted">Streak {data.streak} hari</span>}
        pct={r.pct}
        stats={[
          { value: `${r.mastered}/${r.topics}`, label: 'materi dikuasai (50%)' },
          { value: `${r.hafal}/${r.words}`, label: 'kata hafal permanen (50%)' },
        ]}
        note="Dihitung dari materi & kosakata yang sudah tersedia di MVP ini. Kata dianggap hafal permanen setelah jarak ulangnya ≥ 21 hari."
      />

      <XpCard course="de" />

      <Link href="/de/ujian" className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 flex items-center gap-3 text-sm">
        <span className="flex-1">
          <b>Siap ujian?</b> Lihat skor per modul (Hören, Lesen, Schreiben, Sprechen) & coba simulasi.
        </span>
        <span className="text-ink-subtle">→</span>
      </Link>

      <WeeklyRecap course="de" />

      <BadgeWall metrics={data.metrics} />

      <section className="flex flex-col gap-3">
        <p className="de-label">Materi grammar</p>
        {ready.map((t) => (
          <Link key={t.slug} href={`/de/materi/a1/${t.slug}`} className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 flex items-center gap-3">
            <TopicStageIcon level="a1" topic={t.slug} />
            <span className="flex-1 font-medium text-sm">{t.title}</span>
            <span className="text-xs text-ink-subtle">
              {data.stages[t.slug] === 'dikuasai' ? 'Dikuasai' : data.stages[t.slug] === 'dibaca' ? 'Sudah dibaca' : 'Belum'}
            </span>
          </Link>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <p className="de-label">Kosakata</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-bold text-ink-muted">
          {(['hafal', 'belajar', 'sulit', 'baru'] as CardState[]).map((s) => (
            <span key={s} className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-pill" style={{ background: STATE_STYLE[s].color }} />
              {STATE_STYLE[s].label}
            </span>
          ))}
        </div>
        {cats.map((c) => {
          const n = data.counts[c.slug]
          return (
            <Link key={c.slug} href={`/de/kartu/a1/${c.slug}`} className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 flex items-center gap-3">
              <CategoryIcon slug={c.slug} size={16} />
              <div className="flex-1">
                <div className="flex justify-between text-sm font-medium">
                  <span>{c.title}</span>
                  <span className="text-ink-subtle font-normal text-xs">{n.hafal} hafal · {n.belajar + n.sulit} belajar · {n.baru} baru</span>
                </div>
                <div className="mt-1.5">
                  <StateBar counts={n} total={c.words.length} h="h-1" />
                </div>
              </div>
            </Link>
          )
        })}
      </section>

      <SettingsCard course="de" />

      <section className="flex flex-col gap-3">
        <p className="de-label">Aplikasi & akun</p>
        <Link href="/de/akun" className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 flex items-center justify-between active:bg-bg-soft">
          <span className="text-sm font-medium">Akun, target belajar & sinkronisasi</span>
          <span className="text-ink-subtle">›</span>
        </Link>
        <InstallCard variant="progress" />
        <OfflineDownload urls={deOfflineUrls} doneKey="de:offline-downloaded" what="semua materi, kartu, dan suara A1 (±20 MB)" />
      </section>

      <Link href="/de/kredit" className="text-xs font-bold text-ink-subtle underline self-center">Kredit audio &amp; suara</Link>
    </div>
  )
}
