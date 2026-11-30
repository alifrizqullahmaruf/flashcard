import { describe, expect, it } from 'vitest'
import { criteriaBand, gaps, listeningBand, overallBand, readingBandGT, writingBand } from '@/lib/en/score'
import { DESTINATIONS, destination, targetBands } from '@/lib/en/targets'
import { daysUntil } from '@/lib/en/profile'

describe('overall band (ielts.org rounding rule)', () => {
  it('matches the three official examples', () => {
    expect(overallBand({ listening: 6.5, reading: 6.5, writing: 5, speaking: 7 })).toBe(6.5) // 6.25 → 6.5
    expect(overallBand({ listening: 4, reading: 3.5, writing: 4, speaking: 4 })).toBe(4) // 3.875 → 4.0
    expect(overallBand({ listening: 6.5, reading: 6.5, writing: 5.5, speaking: 6 })).toBe(6) // 6.125 → 6.0
  })
  it('.75 goes up to the next whole band, .625 down to .5', () => {
    expect(overallBand({ listening: 7, reading: 7, writing: 6.5, speaking: 6.5 })).toBe(7) // 6.75
    expect(overallBand({ listening: 7, reading: 6.5, writing: 6.5, speaking: 6.5 })).toBe(6.5) // 6.625
  })
})

describe('Listening and GT Reading → band (indicative tables)', () => {
  it('Listening anchor points from ielts.org', () => {
    expect([listeningBand(16), listeningBand(23), listeningBand(30), listeningBand(35)]).toEqual([5, 6, 7, 8])
    expect([listeningBand(40), listeningBand(29), listeningBand(22)]).toEqual([9, 6.5, 5.5])
  })
  it('GT Reading anchor points; band 7 needs 35 (the stricter official cut-off)', () => {
    expect([readingBandGT(15), readingBandGT(23), readingBandGT(30), readingBandGT(35)]).toEqual([4, 5, 6, 7])
    expect(readingBandGT(34)).toBe(6.5)
  })
  it('stays within 1–9 for any input', () => {
    for (const n of [-5, 0, 3, 10, 41, 99]) {
      expect(listeningBand(n)).toBeGreaterThanOrEqual(1)
      expect(readingBandGT(n)).toBeLessThanOrEqual(9)
    }
  })
})

describe('Writing and criteria', () => {
  it('Task 2 counts twice as much as Task 1', () => {
    expect(writingBand(5, 7)).toBe(6.5) // 19/3 = 6.33
    expect(writingBand(7, 5)).toBe(5.5) // 17/3 = 5.67
  })
  it('the four criteria are averaged equally', () => {
    expect(criteriaBand([6, 6, 7, 7])).toBe(6.5)
    expect(criteriaBand([6, 6, 6, 7])).toBe(6.5) // 6.25 → 6.5
  })
})

describe('destination targets', () => {
  it('Europe: UK B2 = 5.5 each · Germany Chancenkarte English B2 · nurses Academic ~7', () => {
    expect(targetBands(destination('uk'))).toEqual({ listening: 5.5, reading: 5.5, writing: 5.5, speaking: 5.5 })
    expect(destination('uk').required).toBe(true)
    expect(targetBands(destination('de-chancenkarte')).reading).toBe(5.5)
    expect(destination('eu-employer').required).toBe(false) // EU work permits list no English test
    expect(destination('nurse').perSkill).toEqual({ listening: 7, reading: 7, writing: 6.5, speaking: 7 })
  })
  it('only European destinations are offered', () => {
    expect(DESTINATIONS.map((d) => d.id)).toEqual(['uk', 'de-chancenkarte', 'eu-employer', 'nurse', 'lainnya'])
  })
  it('an unknown saved destination falls back instead of crashing', () => {
    expect(destination('au-competent' as never).id).toBe('lainnya')
  })
  it('every official destination names its source', () => {
    for (const d of DESTINATIONS.filter((x) => x.id !== 'lainnya')) expect(d.source, d.id).toMatch(/^https:\/\//)
  })
  it('gaps show what is still missing per skill', () => {
    expect(gaps({ listening: 5, writing: 6.5 }, targetBands(destination('uk')))).toEqual({ listening: 0.5, reading: null, writing: 0, speaking: null })
  })
})

describe('exam countdown', () => {
  it('counts whole days, null when unset or past', () => {
    const now = new Date('2026-11-30T15:00:00')
    expect(daysUntil('2026-12-30', now)).toBe(30)
    expect(daysUntil('2026-11-30', now)).toBe(0)
    expect(daysUntil('2026-11-01', now)).toBeNull()
    expect(daysUntil(null, now)).toBeNull()
  })
})

describe('CEFR levels (IELTS alignment)', () => {
  it('B2 = 5.5–6.5, C1 = 7–8', async () => {
    const { levelForBand } = await import('@/lib/en/levels')
    expect([levelForBand(5), levelForBand(5.5), levelForBand(6.5), levelForBand(7), levelForBand(8.5)]).toEqual(['b1', 'b2', 'b2', 'c1', 'c1'])
  })
})
