import Link from 'next/link'
import { ChartPie, ChevronRight, Coins, Hash, Layers, ListOrdered, SpellCheck, TrendingUp, type LucideIcon } from 'lucide-react'
import { DeckProgressBar } from '@/components/learn/CourseProgress'
import type { Category } from '@/lib/de/content'
import type { CardGroup } from '@/lib/learn/card-groups'
import type { CourseId } from '@/lib/learn/keys'

const icons: Record<string, LucideIcon> = {
  '1-100': Hash, uang: Coins, urutan: ListOrdered, besar: TrendingUp, pecahan: ChartPie, istilah: SpellCheck,
}

export default function CardGroups({ course, level, cat, groups }: {
  course: CourseId
  level: string
  cat: Category
  groups: CardGroup[]
}) {
  const base = `/${course}/kartu/${level}/${cat.slug}`
  const numbers = course === 'de' && level === 'a1' && cat.slug === 'zahlen'
  return (
    <section className="flex flex-col gap-2">
      <h2 className="de-label">Pilih subkategori</h2>
      <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
        {groups.map((group, index) => {
          const Icon = numbers ? icons[group.slug] : null
          const { ranges, terms } = group
          return (
            <div key={group.slug}>
              <Link href={`${base}/${group.slug}`} className="flex items-center gap-3 px-4 py-3 hover:bg-bg-soft active:bg-bg-soft">
                {Icon ? <Icon size={19} className="shrink-0 text-ink-muted" /> : (
                  <span aria-hidden className="w-5 shrink-0 text-center text-sm text-ink-muted tabular-nums">{index + 1}</span>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium leading-tight">{group.title}</p>
                  <p lang={ranges ? 'id' : course} className="min-w-0 break-words line-clamp-2 text-[13px] text-ink-muted">
                    {ranges ? 'Satuan, belasan & puluhan' : terms.slice(0, 3).join(' · ')}
                  </p>
                  <span className="block mt-1.5"><DeckProgressBar level={level} cat={{ slug: cat.slug, words: terms }} /></span>
                </div>
                <span className="shrink-0 text-xs text-ink-muted tabular-nums">{terms.length} {level === 'kana' ? 'kartu' : 'kata'}</span>
                <ChevronRight size={16} className="shrink-0 text-ink-subtle" />
              </Link>
              {ranges && (
                <div className="grid grid-cols-3 gap-2 px-4 pb-3">
                  {ranges.map((range) => (
                    <Link key={range.slug} href={`${base}/${range.slug}`} className="rounded-btn bg-bg-soft py-2.5 text-center text-sm font-medium active:bg-ink-faint">
                      {range.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <Link href={`${base}/semua`} className="flex items-center justify-center gap-2 py-3 text-sm font-medium text-ink-muted">
        <Layers size={16} /> Latihan semua kartu
      </Link>
    </section>
  )
}
