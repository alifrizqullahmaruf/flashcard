import { describe, expect, it } from 'vitest'
import { DAILY_XP_CAP, XP_RULES, levelForXp, levelInfo, questsForDay } from '@/lib/learn/engagement'
import { isSyncKey } from '@/lib/learn/keys'

describe('engagement XP', () => {
  it('follows the 50 × (level − 1)² curve', () => {
    expect(levelForXp(0)).toBe(1)
    expect(levelForXp(49)).toBe(1)
    expect(levelForXp(50)).toBe(2)
    expect(levelForXp(199)).toBe(2)
    expect(levelForXp(200)).toBe(3)
    expect(levelForXp(450)).toBe(4)
    expect(levelForXp(800)).toBe(5)
  })
  it('reports progress inside the current level', () => {
    const info = levelInfo(250)
    expect(info.level).toBe(3)
    expect(info.base).toBe(200)
    expect(info.next).toBe(450)
    expect(info.into).toBe(50)
    expect(info.pct).toBe(20)
    expect(info.title).toBe('Rajin')
  })
  it('awards small, capped amounts', () => {
    expect(XP_RULES.review).toBeGreaterThan(0)
    expect(DAILY_XP_CAP).toBeGreaterThan(XP_RULES.sim)
    expect(isSyncKey('ja:xp')).toBe(true)
    expect(isSyncKey('de:xp')).toBe(true)
  })
})

describe('daily quests', () => {
  it('picks three unique quests, stable for the same course and day', () => {
    const a = questsForDay('ja', '2026-12-11')
    const b = questsForDay('ja', '2026-12-11')
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id))
    expect(new Set(a.map((q) => q.id)).size).toBe(3)
  })
  it('rotates across days', () => {
    const days = ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14']
    const ids = days.map((d) => questsForDay('ja', d).map((q) => q.id).join(','))
    expect(new Set(ids).size).toBeGreaterThan(1)
  })
})
