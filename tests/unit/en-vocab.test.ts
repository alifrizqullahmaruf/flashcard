import { statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { EN_CATEGORIES } from '@/lib/en/content'
import { pronunciationKey } from '@/lib/de/speech-texts'
import { HOMOGRAPHS } from '../../scripts/en-vocab/homographs'

const decks = Object.values(EN_CATEGORIES).flat()
const words = decks.flatMap((c) => c.words.map((w) => ({ ...w, deck: c.slug })))

describe('Klar English decks', () => {
  it('has ±3,000 words in 31 decks, each deck ≥ 90 words', () => {
    expect(decks).toHaveLength(31)
    expect(words.length).toBeGreaterThanOrEqual(3000)
    for (const c of decks) expect(c.words.length, c.slug).toBeGreaterThanOrEqual(90)
  })
  it('every card is complete and English (no gender, verb forms "past · participle")', () => {
    for (const w of words) {
      expect(w.de && w.id && w.example && w.exampleId, `${w.deck}/${w.de}`).toBeTruthy()
      expect(['noun', 'verb', 'adj', 'num', 'other']).toContain(w.kind)
      expect(w.gender, w.de).toBeUndefined()
      if (w.forms) expect(w.forms, w.de).toMatch(/^[a-z' -]+ · [a-z' -]+$/i)
    }
  })
  it('a word lives in one deck only, except listed homographs (different meanings)', () => {
    const seen = new Map<string, string>()
    const dupes: string[] = []
    for (const w of words) {
      const k = w.de.toLowerCase()
      if (seen.has(k) && !HOMOGRAPHS.has(k)) dupes.push(`${k} (${seen.get(k)}, ${w.deck})`)
      seen.set(k, w.deck)
    }
    expect(dupes).toEqual([])
  })
  it('decks are ordered Listening-first: numbers & dates, then personal details', () => {
    expect(EN_CATEGORIES.b1.slice(0, 2).map((c) => c.slug)).toEqual(['time-numbers', 'personal'])
  })
})

describe('English card pictures', () => {
  it('every picture belongs to a current word + meaning, and every icon is bundled', async () => {
    const visuals = (await import('@/lib/en/visuals.json')).default as Record<string, { icon?: string }>
    const icons = (await import('@/lib/en/visual-icons.json')).default as Record<string, string>
    const keys = new Set(words.map((w) => `${w.de}|${w.id}`))
    expect(Object.keys(visuals).filter((k) => !keys.has(k)), 'run scripts/en-visual/build.ts').toEqual([])
    expect(Object.values(visuals).filter((v) => v.icon && !icons[v.icon])).toEqual([])
  })
})

describe('English audio', () => {
  it('every word and example has a recording (Piper "cori")', async () => {
    const manifest = (await import('@/lib/en/audio-manifest.json')).default as Record<string, { tts: string }>
    const { enAudioKey } = await import('@/lib/en/speech')
    const keys = new Set(words.flatMap((w) => [pronunciationKey(w), enAudioKey(w.example)]))
    const missing = [...keys].filter((k) => {
      const src = manifest[k]?.tts
      return !src || !statSync(join('public', src), { throwIfNoEntry: false })?.size
    })
    expect(missing.length, `run scripts/en-audio/collect.ts + build.py --course en (e.g. ${missing.slice(0, 3).join(' | ')})`).toBe(0)
  })
})
