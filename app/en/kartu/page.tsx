import Link from 'next/link'
import { ChevronRight, Layers } from 'lucide-react'
import { ComingSoon } from '@/components/en/ComingSoon'
import { Heading, ListCard } from '@/components/learn/ui'
import { DeckProgressBar, LevelProgressBar } from '@/components/learn/CourseProgress'
import { EN_CATEGORIES } from '@/lib/en/content'
import { EN_LEVELS } from '@/lib/en/levels'
import { EN_GROUPS } from '@/lib/en/card-groups'
import { groupsFor } from '@/lib/learn/card-groups'

export const metadata = { title: 'Kartu' }

/** Klar English decks, laid out like Klar Deutsch's Kartu page (per level → decks). */
export default function EnKartu() {
  const total = EN_LEVELS.reduce((n, lv) => n + EN_CATEGORIES[lv.id].reduce((m, c) => m + c.words.length, 0), 0)
  if (!total)
    return (
      <ComingSoon
        label="Vocabulary"
        title="Kartu"
        subtitle="Kosakata kerja & sehari-hari untuk IELTS General Training"
        items={[
          '±3.000 kata inti dari daftar terbuka NGSL & BSL, dengan arti Indonesia dan level CEFR',
          'Topik kerja & sehari-hari: sewa rumah, melamar kerja, kontrak, kesehatan, transportasi …',
          'Kolokasi yang sering salah karena terjemahan langsung (make a conclusion ✗ → reach a conclusion)',
          'Latihan ejaan: dengar lalu ketik (ejaan UK & US diterima)',
        ]}
      />
    )

  return (
    <div className="flex flex-col gap-6">
      <Heading label="Vocabulary" title="Kartu" subtitle="Kosakata kerja & sehari-hari, per level & topik." />
      {EN_LEVELS.map((lv) => {
        const cats = EN_CATEGORIES[lv.id]
        if (!cats.length) return null
        const words = cats.reduce((n, c) => n + c.words.length, 0)
        const progressCats = cats.map((c) => ({ slug: c.slug, words: c.words.map((w) => w.de) }))
        return (
          <section key={lv.id} className="flex flex-col gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-semibold tracking-tight">{lv.label}</span>
              <span className="text-sm text-ink-subtle">
                band {lv.bands} · {cats.length} topik · {words} kata
              </span>
            </div>
            <LevelProgressBar level={lv.id} cats={progressCats} />
            <ListCard>
              {cats.map((c) => (
                <Link key={c.slug} href={`/en/kartu/${lv.id}/${c.slug}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                  <Layers size={16} className="text-ink-muted" />
                  <span className="flex-1 min-w-0 font-medium">
                    <span className="block leading-tight">{c.title}</span>
                    <span className="block text-xs font-normal text-ink-subtle">{groupsFor(EN_GROUPS, lv.id, c.slug).length} subkategori</span>
                    <span className="mt-1.5 block">
                      <DeckProgressBar level={lv.id} cat={{ slug: c.slug, words: c.words.map((w) => w.de) }} />
                    </span>
                  </span>
                  <span className="text-sm text-ink-subtle">{c.words.length}</span>
                  <ChevronRight size={16} strokeWidth={1.75} className="text-ink-subtle" />
                </Link>
              ))}
            </ListCard>
          </section>
        )
      })}
    </div>
  )
}
