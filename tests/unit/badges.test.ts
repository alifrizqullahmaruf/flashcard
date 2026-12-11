import { describe, expect, it } from 'vitest'
import { BADGES, allBadges, badgeProgress } from '@/lib/learn/badges'

describe('badges', () => {
  it('unlocks the highest tier reached', () => {
    const streak = BADGES.find((b) => b.id === 'streak')!
    expect(badgeProgress(streak, 0).tier).toBeNull()
    expect(badgeProgress(streak, 7).tier).toBe('bronze')
    expect(badgeProgress(streak, 30).tier).toBe('silver')
    expect(badgeProgress(streak, 100).tier).toBe('gold')
    expect(badgeProgress(streak, 365).tier).toBe('diamond')
    expect(badgeProgress(streak, 365).next).toBeNull()
  })
  it('shows progress toward the next tier', () => {
    const streak = BADGES.find((b) => b.id === 'streak')!
    const p = badgeProgress(streak, 15)
    expect(p.tier).toBe('bronze')
    expect(p.next).toBe('silver')
    expect(p.pct).toBeGreaterThan(0)
    expect(p.pct).toBeLessThan(1)
  })
  it('maps every metric to a badge', () => {
    const all = allBadges({ streak: 7, words: 30, reviews: 60, accuracy: 82, days: 12, exams: 2 })
    expect(all).toHaveLength(BADGES.length)
    expect(all.every((b) => b.tier === 'bronze' || b.tier === 'silver' || b.tier === 'gold' || b.tier === 'diamond')).toBe(true)
  })
})
