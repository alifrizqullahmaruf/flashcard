import { describe, expect, it } from 'vitest'
import { isSyncKey, key, keyKind } from '@/lib/learn/keys'
import { mergeValue } from '@/lib/de/sync'

describe('sync keys (one rule for client and server)', () => {
  it('accepts every key Klar writes — including exam results', () => {
    for (const k of ['de:srs:a1:familie', 'de:gsrs:a1:perfekt', 'de:topic:a1:dativ', 'de:new:2026-11-30', 'de:known:a1:essen', 'de:exam:a1', 'de:streak', 'de:profile', 'de:xp'])
      expect(isSyncKey(k), k).toBe(true)
  })
  it('accepts the same kinds for Klar English', () => {
    for (const k of ['en:srs:core:work', 'en:exam:gt', 'en:streak', 'en:profile', 'en:xp']) expect(isSyncKey(k), k).toBe(true)
  })
  it('rejects device-only and unknown keys', () => {
    for (const k of ['de:dirty', 'de:uid', 'de:card-mode', 'de:latihan:a1:x:y', 'ielts:srs:a1:x', 'fr:srs:a1:x', 'de:srs:a1:<script>', 'de:streak:x'])
      expect(isSyncKey(k), k).toBe(false)
  })
  it('builds and classifies keys', () => {
    expect(key('en', 'srs', 'core', 'work')).toBe('en:srs:core:work')
    expect(keyKind('en:exam:gt')).toBe('exam')
    expect(keyKind('nope')).toBeNull()
  })
})

describe('merge rules work for every course', () => {
  it('English cards: the most recent review wins, like Klar', () => {
    const older = { due: '2026-12-01T00:00:00.000Z', last_review: '2026-11-28T00:00:00.000Z', reps: 1 }
    const newer = { due: '2026-12-09T00:00:00.000Z', last_review: '2026-11-30T00:00:00.000Z', reps: 3 }
    const out = mergeValue('en:srs:core:work', { hire: older }, { hire: newer }) as Record<string, { reps: number }>
    expect(out.hire.reps).toBe(3)
  })
  it('English streak keeps the longer one on the same day', () => {
    expect(mergeValue('en:streak', { last: '2026-11-30', count: 2 }, { last: '2026-11-30', count: 5 })).toEqual({
      last: '2026-11-30',
      count: 5,
      best: 5,
      shields: 0,
    })
  })
  it('XP ledgers take the larger counters from both devices', () => {
    const out = mergeValue(
      'ja:xp',
      { xp: 120, days: 3, reviews: 20, correct: 16, lastDay: '2026-12-10' },
      { xp: 80, days: 4, reviews: 12, correct: 11, lastDay: '2026-12-11' },
    ) as Record<string, number | string>
    expect(out.xp).toBe(120)
    expect(out.days).toBe(4)
    expect(out.reviews).toBe(20)
    expect(out.correct).toBe(16)
    expect(out.lastDay).toBe('2026-12-11')
  })
})
