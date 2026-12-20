import { describe, expect, it } from 'vitest'
import { buildJaPool, checkJaCloze, checkJaDikte, jaCloze, jaTodayKind, makeJaSession, sentenceReading } from '@/lib/ja/context'
import { JA_CATEGORIES, readingOf } from '@/lib/ja/content'
import { JA_LEVELS, type JaLevelId } from '@/lib/ja/levels'

const studied = (level: string, cat: string) =>
  new Set(JA_CATEGORIES[level as JaLevelId]?.find((c) => c.slug === cat)?.words.map((w) => w.de) ?? [])
const pool = buildJaPool(studied)
const words = pool.map((r) => r.w)

describe('Japanese context practice', () => {
  it('has every non-kana word with an example in the pool', () => {
    const total = JA_LEVELS.filter((l) => l.id !== 'kana').reduce((n, l) => n + JA_CATEGORIES[l.id].reduce((m, c) => m + c.words.length, 0), 0)
    expect(words.length).toBe(total)
  })
  it('splits the sentence around the headword, keeping the rest intact', () => {
    for (const w of words) {
      const c = jaCloze(w)
      expect(c, w.de).not.toBeNull()
      expect(c!.before + w.de + c!.after, w.de).toBe(w.example)
      expect(c!.readingBefore + c!.readingAnswer + c!.readingAfter, w.de).toBe(sentenceReading(w))
    }
  })
  it('reads example sentences in kana only', () => {
    for (const w of words) expect(sentenceReading(w), w.de).not.toMatch(/[一-鿿]/)
  })
  it('accepts the kana reading or the written headword for cloze, and the kana sentence for dictation', () => {
    for (const w of words) {
      expect(checkJaCloze(jaCloze(w)!.readingAnswer, w), w.de).toBe(true)
      expect(checkJaCloze(w.de, w), w.de).toBe(true)
      expect(checkJaCloze('ちがう', w), w.de).toBe(false)
      expect(checkJaDikte(sentenceReading(w), w), w.de).toBe(true)
      expect(checkJaDikte('ちがう', w), w.de).toBe(false)
    }
  })
  it('uses the contracted reading of ten in a counter blank, not its standalone reading', () => {
    const ten = words.find((w) => w.de === '十')!
    expect(readingOf(ten)).toBe('じゅう')
    expect(jaCloze(ten)).toMatchObject({ readingAnswer: 'じゅっ', readingAfter: 'ぷん まってください。' })
    expect(checkJaCloze('じゅっ', ten)).toBe(true)
    expect(checkJaCloze('じゅう', ten)).toBe(false)
    expect(checkJaCloze('じゅ', ten)).toBe(false)
    expect(checkJaDikte('juppun mattekudasai', ten)).toBe(true)
    expect(checkJaDikte('juufun mattekudasai', ten)).toBe(false)
  })
  it('builds a 10-question session of either kind', () => {
    const cloze = makeJaSession(pool, 'cloze', 10)
    const dikte = makeJaSession(pool, 'dikte', 10)
    expect(cloze.length).toBe(10)
    expect(dikte.length).toBe(10)
    for (const x of cloze) expect(x.kind).toBe('cloze')
    for (const x of dikte) expect(x.kind).toBe('dikte')
  })
  it('alternates the daily kind by weekday', () => {
    expect(jaTodayKind(new Date('2026-12-06'))).toBe('dikte') // Sunday
    expect(jaTodayKind(new Date('2026-12-07'))).toBe('cloze') // Monday
  })
})
