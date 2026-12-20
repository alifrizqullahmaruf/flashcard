import type { Category, Word } from '@/lib/de/content'

export type CardGroup = { slug: string; title: string; terms: string[]; ranges?: CardGroup[] }
export type GroupCatalog = Record<string, CardGroup[]>

export function groupsFor(catalog: GroupCatalog, level: string, cat: string): CardGroup[] {
  const key = `${level}/${cat}`
  const groups = catalog[key]
  if (!groups?.length) throw new Error(`Missing card groups: ${key}`)
  return groups
}

export function groupSlugs(groups: CardGroup[]): string[] {
  return [...groups.map((g) => g.slug), ...groups.flatMap((g) => g.ranges?.map((r) => r.slug) ?? []), 'semua']
}

export function selectGroup(cat: Category, groups: CardGroup[], slug: string): { title: string; words: Word[] } | undefined {
  if (slug === 'semua') return cat.words.length ? { title: 'Semua kartu', words: cat.words } : undefined
  for (const group of groups) {
    const selected = group.slug === slug ? group : group.ranges?.find((r) => r.slug === slug)
    if (!selected) continue
    if (!selected.terms.length) return undefined
    const byTerm = new Map(cat.words.map((word) => [word.de, word]))
    const words = selected.terms.map((term) => {
      const word = byTerm.get(term)
      if (!word) throw new Error(`Unknown term in ${cat.slug}: ${term}`)
      return word
    })
    return { title: selected.title, words }
  }
}
