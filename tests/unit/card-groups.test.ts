import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import CardGroups from '@/components/learn/CardGroups'
import { deOfflineUrls } from '@/components/de/offline-urls'
import { enOfflineUrls } from '@/components/en/offline-urls'
import { jaOfflineUrls } from '@/components/ja/offline-urls'
import { generateStaticParams } from '@/app/ja/kartu/[level]/[cat]/[group]/page'
import { DE_GROUPS } from '@/lib/de/card-groups'
import { CATEGORIES } from '@/lib/de/content'
import { EN_GROUPS } from '@/lib/en/card-groups'
import { EN_CATEGORIES } from '@/lib/en/content'
import { JA_GROUPS } from '@/lib/ja/card-groups'
import { JA_CATEGORIES } from '@/lib/ja/content'
import { groupsFor, groupSlugs, selectGroup } from '@/lib/learn/card-groups'

const courses = [
  ['de', CATEGORIES, DE_GROUPS, deOfflineUrls],
  ['en', EN_CATEGORIES, EN_GROUPS, enOfflineUrls],
  ['ja', JA_CATEGORIES, JA_GROUPS, jaOfflineUrls],
] as const

for (const [course, registry, catalog, offlineUrls] of courses) {
  const categories = Object.entries(registry).flatMap(([level, cats]) => cats.map((cat) => ({ level, cat })))
  describe(`${course} card groups`, () => {
    it('covers exactly the available categories', () => {
      expect(Object.keys(catalog).sort()).toEqual(categories.map(({ level, cat }) => `${level}/${cat.slug}`).sort())
    })

    it('includes each parent and every study choice exactly once offline', () => {
      const parents = categories.map(({ level, cat }) => `/${course}/kartu/${level}/${cat.slug}`)
      const children = categories.flatMap(({ level, cat }) => {
        const groups = groupsFor(catalog, level, cat.slug)
        return groupSlugs(groups).map((slug) => `/${course}/kartu/${level}/${cat.slug}/${slug}`)
      })
      const actual = offlineUrls().filter((url) => url.includes('/kartu/'))
      expect(new Set(actual).size).toBe(actual.length)
      expect(actual.sort()).toEqual([...parents, ...children].sort())
      if (course === 'ja') {
        const routes = generateStaticParams().map(({ level, cat, group }) => `/ja/kartu/${level}/${cat}/${group}`)
        expect(routes.sort()).toEqual(children.sort())
      }
    })

    for (const { level, cat } of categories) {
      it(`partitions ${level}/${cat.slug} and resolves original cards in order`, () => {
        const groups = groupsFor(catalog, level, cat.slug)
        const originals = new Map(cat.words.map((w) => [w.de, w]))
        expect(originals.size).toBe(cat.words.length)
        expect(groups.length).toBeGreaterThanOrEqual(2)
        expect(groups.flatMap((g) => g.terms).sort()).toEqual([...originals.keys()].sort())
        const choices = [...groups, ...groups.flatMap((g) => g.ranges ?? [])]
        const slugs = [...choices.map((g) => g.slug), 'semua']
        expect(new Set(slugs).size).toBe(slugs.length)
        expect(groupSlugs(groups).sort()).toEqual(slugs.sort())
        const html = renderToStaticMarkup(createElement(CardGroups, { course, level, cat, groups }))
        const links = [...html.matchAll(/href="([^"]*\/kartu\/[^"]+)"/g)].map((m) => m[1])
        expect(links.sort()).toEqual(slugs.map((slug) => `/${course}/kartu/${level}/${cat.slug}/${slug}`).sort())
        for (const g of choices) {
          expect(g.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
          expect(g.title.trim()).toBeTruthy()
          expect(g.terms.length).toBeGreaterThan(0)
          if (course === 'de' && cat.slug === 'zahlen' && g.slug === '1-100') {
            expect(g.ranges?.map((r) => r.slug)).toEqual(['1-10', '11-20', '21-100'])
            expect(g.ranges?.flatMap((r) => r.terms)).toEqual(g.terms)
          } else expect(g.ranges).toBeUndefined()
          const selected = selectGroup(cat, groups, g.slug)!
          expect(selected.title).toBe(g.title)
          expect(selected.words.map((w) => w.de)).toEqual(g.terms)
          expect(selected.words.every((w) => originals.get(w.de) === w)).toBe(true)
        }
        expect(selectGroup(cat, groups, 'semua')?.words).toBe(cat.words)
        expect(selectGroup(cat, groups, 'invalid')).toBeUndefined()
      })
    }
  })
}

it('keeps related words together, including final ん separately from the N row', () => {
  const person = DE_GROUPS['a1/person']
  expect(person.find((g) => g.slug === 'identitas-usia')!.terms.slice(0, 4)).toEqual(['Name', 'Vorname', 'Familienname', 'Alter'])
  expect(person.find((g) => g.slug === 'alamat-tempat-tinggal')!.terms).toContain('Adresse')
  expect(EN_GROUPS['b1/time-numbers'].find((g) => g.slug === 'nama-bulan')!.terms).toEqual([
    'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December',
  ])
  expect(JA_GROUPS['a1/angka-waktu'].find((g) => g.slug === 'angka-1-10')!.terms).toHaveLength(10)
  const hira = JA_GROUPS['kana/hiragana']
  expect(hira.find((g) => g.slug === 'vokal-baris-k')!.terms.join('')).toBe('あいうえおかきくけこ')
  expect(hira.find((g) => g.terms.includes('な'))!.terms).not.toContain('ん')
  expect(hira.at(-1)!.terms.at(-1)).toBe('ん')
})

it('distinguishes unavailable choices from broken catalog entries', () => {
  const cat = CATEGORIES.a1.find((c) => c.slug === 'person')!
  expect(selectGroup(cat, DE_GROUPS['a1/person'], 'uang')).toBeUndefined()
  const empty = { slug: 'empty', title: 'Empty', terms: [] }
  expect(selectGroup(cat, [empty], 'empty')).toBeUndefined()
  expect(() => selectGroup(cat, [{ ...empty, terms: ['Name', 'Euro'] }], 'empty')).toThrow(/person.*Euro/)
  expect(() => groupsFor({}, 'a1', 'person')).toThrow('a1/person')
  expect(() => groupsFor({ 'a1/person': [] }, 'a1', 'person')).toThrow('a1/person')
})
