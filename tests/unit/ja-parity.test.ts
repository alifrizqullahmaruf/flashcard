import { describe, expect, it } from 'vitest'
import { jaOfflineUrls } from '@/components/ja/offline-urls'
import { readinessPct } from '@/lib/ja/readiness'
import { daysUntil } from '@/lib/ja/profile'
import { JA_CATEGORIES } from '@/lib/ja/content'
import { JA_GRAMMAR, JA_PRACTICE } from '@/lib/ja/grammar'
import { JA_LEVELS } from '@/lib/ja/levels'

describe('Klar Japanese offline download', () => {
  const urls = jaOfflineUrls()

  it('lists every deck, grammar lesson and practice page', () => {
    for (const lv of JA_LEVELS) for (const c of JA_CATEGORIES[lv.id]) expect(urls, c.slug).toContain(`/ja/kartu/${lv.id}/${c.slug}`)
    for (const lv of JA_GRAMMAR)
      for (const t of lv.topics) {
        expect(urls, t.slug).toContain(`/ja/materi/${lv.id}/${t.slug}`)
        if (JA_PRACTICE[lv.id]?.[t.slug]) expect(urls, t.slug).toContain(`/ja/materi/${lv.id}/${t.slug}/latihan`)
      }
    for (const p of ['/ja', '/ja/offline', '/ja/kana', '/ja/konteks', '/ja/progress', '/ja/tes/simulasi']) expect(urls, p).toContain(p)
    for (const s of ['script', 'conversation', 'listening', 'reading']) expect(urls, s).toContain(`/ja/tes/latihan/${s}`)
  })

  it('has no duplicate URLs', () => {
    expect(new Set(urls).size).toBe(urls.length)
  })
})

describe('Klar Japanese readiness', () => {
  it('is 50% mature words + 50% mastered patterns, clamped to 0–100', () => {
    expect(readinessPct(0, 0)).toBe(0)
    expect(readinessPct(1, 1)).toBe(100)
    expect(readinessPct(1, 0)).toBe(50)
    expect(readinessPct(0.5, 0.5)).toBe(50)
    expect(readinessPct(2, -1)).toBe(50)
  })
  it('counts down to the exam date', () => {
    expect(daysUntil(null)).toBeNull()
    expect(daysUntil('2026-12-20', new Date('2026-12-11'))).toBe(9)
    expect(daysUntil('2026-12-01', new Date('2026-12-11'))).toBeNull()
  })
})
