import { describe, expect, it } from 'vitest'
import VISUALS_RAW from '@/lib/ja/visuals.json'
import ICONS_RAW from '@/lib/ja/visual-icons.json'
import { JA_CATEGORIES } from '@/lib/ja/content'

type Visual = { icon?: string; number?: string }
const VISUALS = VISUALS_RAW as Record<string, Visual>
const ICONS = ICONS_RAW as Record<string, string>

const cards = new Map<string, true>()
for (const [level, cats] of Object.entries(JA_CATEGORIES)) {
  if (level === 'kana') continue
  for (const c of cats) for (const w of c.words) cards.set(`${w.de}|${w.id}`, true)
}

describe('Japanese card pictures', () => {
  it('maps most vocabulary cards and never points at an unknown card', () => {
    const keys = Object.keys(VISUALS)
    expect(keys.length).toBeGreaterThan(170)
    for (const k of keys) expect(cards.has(k), k).toBe(true)
  })
  it('has an SVG body for every Fluent icon', () => {
    for (const k of Object.keys(VISUALS)) {
      const v = VISUALS[k]
      if (!v.icon) continue
      expect(ICONS[v.icon], `${k} → ${v.icon}`).toBeTruthy()
    }
  })
  it('never ships pictures for kana drills', () => {
    for (const c of JA_CATEGORIES.kana) for (const w of c.words) expect(VISUALS[`${w.de}|${w.id}`]).toBeUndefined()
  })
})
