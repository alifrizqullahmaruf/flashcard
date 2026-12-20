import Link from 'next/link'
import { ChevronRight, Layers, Type } from 'lucide-react'
import { Heading, ListCard, RowLink } from '@/components/learn/ui'
import { DeckProgressBar, LevelProgressBar } from '@/components/learn/CourseProgress'
import { JA_CATEGORIES } from '@/lib/ja/content'
import { JA_LEVELS } from '@/lib/ja/levels'
import { JA_GROUPS } from '@/lib/ja/card-groups'
import { groupsFor } from '@/lib/learn/card-groups'

export const metadata = { title: 'Kartu' }

/** Klar Japanese decks per JFT-Basic level, laid out like the other courses' Kartu page. */
export default function JaKartu() {
  return (
    <div className="flex flex-col gap-6 stagger-up">
      <Heading label="単語 · Vocabulary" title="Kartu" subtitle="Kana, kosakata kerja & sehari-hari per level JFT-Basic." />
      <RowLink href="/ja/kana" icon={<Type size={18} strokeWidth={1.6} className="text-ink-muted shrink-0" />} title="Tabel kana" subtitle="Hiragana & katakana, ketuk untuk mendengar" />
      {JA_LEVELS.map((lv) => {
        const cats = JA_CATEGORIES[lv.id]
        const words = cats.reduce((n, c) => n + c.words.length, 0)
        const progressCats = cats.map((c) => ({ slug: c.slug, words: c.words.map((w) => w.de) }))
        return (
          <section key={lv.id} className="flex flex-col gap-3">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-xl font-semibold tracking-tight">{lv.label}</span>
              <span className="text-sm text-ink-subtle">
                {lv.id === 'kana' ? 'fondasi' : `skor ${lv.score}`} · {cats.length} deck · {words} kartu
              </span>
            </div>
            <LevelProgressBar level={lv.id} cats={progressCats} />
            <ListCard>
              {cats.map((c) => (
                <Link key={c.slug} href={`/ja/kartu/${lv.id}/${c.slug}`} className="flex items-center gap-3 px-4 py-3 active:bg-bg-soft transition-colors">
                  <Layers size={16} className="text-ink-muted" />
                  <span className="flex-1 min-w-0">
                    <span className="block font-medium">{c.title}</span>
                    <span className="block text-xs text-ink-subtle">
                      <span lang="ja">{c.titleDe}</span> · {groupsFor(JA_GROUPS, lv.id, c.slug).length} subkategori
                    </span>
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
