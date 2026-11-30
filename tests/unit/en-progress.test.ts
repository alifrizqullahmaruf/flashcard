// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import * as en from '@/lib/en/progress'
import * as de from '@/lib/de/progress'
import { dirtyKeys } from '@/lib/learn/storage'

beforeEach(() => localStorage.clear())

describe('Klar English progress (shared core, course "en")', () => {
  it('stores cards under en: keys and marks them for account sync', () => {
    en.review('b2', 'housing', 'landlord', 'hafal')
    expect(localStorage.getItem('en:srs:b2:housing')).toContain('landlord')
    expect(en.hasSrs('b2', 'housing', 'landlord')).toBe(true)
    expect(dirtyKeys()).toContain('en:srs:b2:housing')
  })
  it('is independent from Klar Deutsch (cards, daily counter, streak)', () => {
    en.review('b2', 'housing', 'rent', 'hafal')
    en.bumpStreak()
    expect(en.newToday()).toBe(1)
    expect(de.newToday()).toBe(0)
    expect(en.getStreak().count).toBe(1)
    expect(de.getStreak().count).toBe(0)
    expect(localStorage.getItem('de:srs:b2:housing')).toBeNull()
  })
  it('a card graded "lupa" is due again, a new card is resting until then', () => {
    en.review('b2', 'work', 'salary', 'hafal')
    expect(en.getResting('b2', 'work').has('salary')).toBe(true)
    expect(en.nextDueLabel('b2', 'work')).not.toBeNull()
  })
})
