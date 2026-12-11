/**
 * Materi screens shared by every course (server components): the topic list, a lesson
 * page and its practice page. Klar Deutsch (/de/materi) and Klar English (/en/materi)
 * pass their own levels, practice and links, so both look and behave the same.
 */
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronDown, Dumbbell, Layers } from 'lucide-react'
import Lesson from '@/components/de/Lesson'
import TopicPractice from '@/components/de/TopicPractice'
import { LevelTopicBar, TopicProgress, TopicStageIcon } from '@/components/de/TopicStatus'
import type { GrammarTopic } from '@/lib/de/content'
import type { TopicPractice as Practice } from '@/lib/de/exercises'

export type MateriLevel = { id: string; label: string; exam: string; vocab: string; topics: GrammarTopic[] }
type GetPractice = (level: string, topic: string) => Practice | undefined

const pad = (n: number) => String(n).padStart(2, '0')

/** Materi tab: one collapsible card per level with its topics and status. */
export function MateriList({
  label,
  subtitle,
  levels,
  base,
  getPractice,
}: {
  label: string
  subtitle: string
  levels: MateriLevel[]
  base: string
  getPractice: GetPractice
}) {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="de-label">{label}</p>
        <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">Materi</h1>
        <p className="text-ink-muted mt-1">{subtitle}</p>
      </header>

      {levels.map((lv, idx) => (
        <details key={lv.id} open={idx === 0} className="bg-surface border border-ink-faint rounded-card-lg overflow-hidden group">
          <summary className="list-none cursor-pointer px-4 py-4 flex items-center gap-4">
            <span className="text-[1.75rem] font-semibold tracking-tight w-16 shrink-0 leading-none">{lv.label}</span>
            <div className="flex-1 min-w-0">
              <p className="font-medium leading-tight">{lv.exam}</p>
              <p className="text-xs text-ink-subtle mt-1">{lv.topics.length} topik · {lv.vocab}</p>
              <LevelTopicBar level={lv.id} topics={lv.topics.filter((t) => t.body).map((t) => t.slug)} />
            </div>
            <ChevronDown size={18} className="text-ink-subtle group-open:rotate-180 transition" />
          </summary>
          <ol className="border-t border-ink-faint divide-y divide-ink-faint">
            {lv.topics.map((t, i) => {
              const practice = getPractice(lv.id, t.slug)
              const inner = (
                <>
                  <span className={`text-sm tabular-nums w-6 shrink-0 ${t.body ? 'text-ink' : 'text-ink-faint'}`}>{pad(i + 1)}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium leading-snug ${t.body ? '' : 'text-ink-subtle'}`}>{t.title}</p>
                    <p className="text-[13px] text-ink-subtle leading-snug mt-0.5">
                      {t.summary}
                      {practice && <> · {practice.items.length} soal</>}
                    </p>
                  </div>
                  {t.body ? <TopicStageIcon level={lv.id} topic={t.slug} /> : <span className="de-label">Segera</span>}
                </>
              )
              return (
                <li key={t.slug}>
                  {t.body ? (
                    <Link href={`${base}/materi/${lv.id}/${t.slug}`} className="flex items-center gap-3 px-4 py-3.5 active:bg-bg-soft transition-colors">
                      {inner}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3 px-4 py-3.5">{inner}</div>
                  )}
                </li>
              )
            })}
          </ol>
        </details>
      ))}
    </div>
  )
}

/** A lesson: practice card, the lesson text, progress steps, links onward. */
export function TopicView({
  lv,
  t,
  base,
  getPractice,
  vocabDrillHref,
}: {
  lv: MateriLevel
  t: GrammarTopic & { body: string }
  base: string
  getPractice: GetPractice
  vocabDrillHref?: string
}) {
  const ready = lv.topics.filter((x) => x.body)
  const nextTopic = ready[ready.findIndex((x) => x.slug === t.slug) + 1]
  const practice = getPractice(lv.id, t.slug)
  const practiceBase = `${base}/materi/${lv.id}/${t.slug}/latihan`

  const PracticeCard = practice && (
    <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-card border border-ink-faint text-ink flex items-center justify-center shrink-0">
          <Dumbbell size={22} strokeWidth={2.4} />
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-extrabold leading-tight">Latihan materi ini</p>
          <p className="text-xs text-ink-muted">{practice.items.length} soal · 5 jenis latihan</p>
        </div>
        <Link href={practiceBase} className="px-4 h-10 inline-flex items-center rounded-btn bg-ink text-white font-medium btn-press text-sm">
          Mulai
        </Link>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {practice.sections.map((s) => (
          <Link key={s.id} href={`${practiceBase}?bagian=${s.id}`} className="text-xs font-medium px-2.5 py-1.5 rounded-pill border border-ink-faint text-ink-muted btn-press">
            {s.label} · {practice.items.filter((x) => x.section === s.id).length}
          </Link>
        ))}
      </div>
    </div>
  )

  return (
    <div className="flex flex-col gap-4">
      <Link href={`${base}/materi`} className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit"><ArrowLeft size={16} strokeWidth={2.6} />Materi</Link>
      <div>
        <span className="de-label">{lv.label}</span>
        <h1 className="font-display font-extrabold text-2xl mt-2">{t.title}</h1>
        <p className="text-ink-muted">{t.summary}</p>
      </div>
      {PracticeCard}
      <div className="paper-card border-2 border-ink-faint rounded-card-lg p-4">
        <Lesson body={t.body} />
      </div>
      <TopicProgress
        level={lv.id}
        topic={t.slug}
        practiceHref={practice ? practiceBase : undefined}
        nextHref={nextTopic ? `${base}/materi/${lv.id}/${nextTopic.slug}` : undefined}
        vocabDrillHref={vocabDrillHref}
      />
      <div className="flex gap-2">
        <Link href={`${base}/kartu`} className="flex-1 h-12 rounded-btn bg-surface border border-ink-faint font-medium flex items-center justify-center gap-1.5">
          <Layers size={17} strokeWidth={2.4} />Kartu kosakata
        </Link>
        {nextTopic && (
          <Link href={`${base}/materi/${lv.id}/${nextTopic.slug}`} className="flex-1 h-12 rounded-btn bg-surface border border-ink-faint font-medium flex items-center justify-center gap-1.5">
            Topik berikutnya <ArrowRight size={17} strokeWidth={2.6} />
          </Link>
        )}
      </div>
    </div>
  )
}

/** Practice page: section chips + the practice session. */
export function LatihanView({
  lv,
  t,
  base,
  practice,
  bagian,
}: {
  lv: MateriLevel
  t: GrammarTopic
  base: string
  practice: Practice
  bagian?: string
}) {
  const section = practice.sections.some((s) => s.id === bagian) ? bagian! : null
  const practiceBase = `${base}/materi/${lv.id}/${t.slug}/latihan`
  const chips = [{ id: null as string | null, label: 'Semua' }, ...practice.sections]

  return (
    <div className="flex flex-col gap-4">
      <Link href={`${base}/materi/${lv.id}/${t.slug}`} className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />Materi
      </Link>
      <div>
        <p className="de-label">{lv.label} · Latihan</p>
        <h1 className="font-display font-extrabold text-2xl leading-tight">{t.title}</h1>
      </div>
      <div className="flex gap-1.5 overflow-x-auto -mx-4 px-4 pb-1 no-scrollbar">
        {chips.map((c) => {
          const active = c.id === section
          return (
            <Link
              key={c.id ?? 'semua'}
              href={c.id ? `${practiceBase}?bagian=${c.id}` : practiceBase}
              replace
              className={`shrink-0 text-[13px] font-extrabold px-3 py-1.5 rounded-pill transition ${active ? 'bg-ink text-white' : 'bg-bg-soft text-ink-muted'}`}
            >
              {c.label}
            </Link>
          )
        })}
      </div>
      <TopicPractice
        key={section ?? 'semua'}
        level={lv.id}
        topic={t.slug}
        practice={practice}
        section={section}
        backHref={`${base}/materi/${lv.id}/${t.slug}`}
      />
    </div>
  )
}
