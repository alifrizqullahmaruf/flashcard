'use client'
import Link from 'next/link'
import { Heading, ListCard, Section, StatHero } from '@/components/learn/ui'
import { Disclaimer } from '@/components/ja/Disclaimer'
import { InstallCard, OfflineDownload } from '@/components/de/Pwa'
import { jaOfflineUrls } from '@/components/ja/offline-urls'
import { BadgeWall, PlanCard, SettingsCard, WeeklyRecap, XpCard } from '@/components/learn/ProgressExtras'
import { useProgress } from '@/lib/de/useProgress'
import { getXpState } from '@/lib/learn/engagement'
import { getStreak } from '@/lib/learn/srs'
import { JA_LEVELS } from '@/lib/ja/levels'
import { daysUntil, getJaProfile } from '@/lib/ja/profile'
import { readiness } from '@/lib/ja/readiness'

/** Klar Japanese progress — readiness, level, plan, recap, badges, then per level. */
export default function JaProgress() {
  const data = useProgress(() => {
    const r = readiness()
    const st = getStreak('ja')
    const x = getXpState('ja')
    const p = getJaProfile()
    const metrics = {
      streak: Math.max(st.count, st.best),
      words: r.mature,
      reviews: x.reviews,
      accuracy: x.reviews ? Math.round((x.correct / x.reviews) * 100) : 0,
      days: x.days,
      exams: x.sims + x.sections,
    }
    return { r, st, p, metrics, days: daysUntil(p?.examDate) }
  })
  if (!data) return <div className="skeleton h-96 rounded-card-lg" />
  const { r, p } = data

  return (
    <div className="flex flex-col gap-5 stagger-up">
      <Heading label="進歩 · My progress" title="Progress" />

      <StatHero
        label={`Siap JFT-Basic ${r.targetLabel}`}
        value={`${r.pct}%`}
        aside={<span className="text-xs font-extrabold text-ink-muted">Streak {data.st.count} hari</span>}
        pct={r.pct}
        stats={[
          { value: `${r.mature}/${r.total}`, label: 'kata matang (50%)' },
          { value: `${r.grammarMastered}/${r.grammarTotal}`, label: 'pola dikuasai (50%)' },
          { value: r.bestSimPct == null ? '–' : `${r.bestSimPct}%`, label: `simulasi terbaik${r.simCount ? ` · ${r.simCount}×` : ''}` },
        ]}
        note="Siap = 50% kata matang (jarak ulang ≥ 21 hari) + 50% pola kalimat dikuasai, untuk level targetmu. Ini perkiraan kesiapan, bukan skor resmi JFT-Basic."
      />

      <XpCard course="ja" />

      <PlanCard course="ja" targetLabel={r.targetLabel} days={data.days} wordsLeft={r.total - r.seen} examDate={p?.examDate} />

      <Link href="/ja/tes" className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 flex items-center gap-3 text-sm">
        <span className="flex-1">
          <b>Siap ujian?</b> Lihat skor per bagian (Huruf &amp; Kosakata, Percakapan, Mendengar, Membaca) &amp; coba simulasi.
        </span>
        <span className="text-ink-subtle">→</span>
      </Link>

      <WeeklyRecap course="ja" />

      <BadgeWall metrics={data.metrics} />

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
                  <div className="h-full bg-ink transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
                </div>
                <p className="text-xs text-ink-subtle">
                  {l.seen} dipelajari · {l.mature} dikuasai · {l.total} kartu
                </p>
              </div>
            )
          })}
        </ListCard>
      </Section>

      <Section label="Latihan fokus">
        <div className="flex flex-col gap-1 text-sm">
          <Link href="/ja/cepat" className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 font-medium active:bg-bg-soft">
            Sesi 1 menit · ulang cepat
          </Link>
          <Link href="/ja/kata-sulit" className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 font-medium active:bg-bg-soft">
            Kata sulit · kata yang sering lupa
          </Link>
        </div>
      </Section>

      <SettingsCard course="ja" examDate={p?.examDate} />

      <Section label="Aplikasi & akun">
        <Link href="/de/akun" className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 flex items-center justify-between active:bg-bg-soft">
          <span className="text-sm font-medium">Akun, target belajar & sinkronisasi</span>
          <span className="text-ink-subtle">›</span>
        </Link>
        <InstallCard variant="progress" />
        <OfflineDownload urls={jaOfflineUrls} doneKey="ja:offline-downloaded" what="semua kartu, materi, tabel kana, serta audio kartu dan dialog" />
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
