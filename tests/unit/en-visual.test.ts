import { describe, expect, it } from 'vitest'
import VISUALS_RAW from '@/lib/en/visuals.json'
import ICONS_RAW from '@/lib/en/visual-icons.json'
import { EN_CATEGORIES } from '@/lib/en/content'

type Visual = { icon?: string; number?: string; doubt?: true }
const VISUALS = VISUALS_RAW as Record<string, Visual>
const ICONS = ICONS_RAW as Record<string, string>

const cards = new Map<string, string>()
for (const [level, cats] of Object.entries(EN_CATEGORIES)) {
  for (const c of cats) for (const w of c.words) cards.set(`${w.de}|${w.id}`, `${level}/${c.slug}`)
}

describe('English card pictures', () => {
  it('covers the concrete decks without pointing at an unknown card', () => {
    const keys = Object.keys(VISUALS)
    expect(keys.length).toBeGreaterThan(600)
    for (const k of keys) expect(cards.has(k), k).toBe(true)
  })
  it('has an SVG body for every Fluent icon', () => {
    for (const k of Object.keys(VISUALS)) {
      const v = VISUALS[k]
      if (!v.icon) continue
      expect(ICONS[v.icon], `${k} → ${v.icon}`).toBeTruthy()
    }
  })
  it('gives the new concrete picks a picture', () => {
    expect(VISUALS['booking|pemesanan']?.icon).toBeTruthy()
    expect(VISUALS['contract|kontrak']?.icon).toBeTruthy()
    expect(VISUALS['menu|menu; daftar makanan']?.icon).toBeTruthy()
  })
})
