import { describe, expect, it } from 'vitest'
import { nextStreak, type Streak } from '@/lib/learn/srs'

const s = (last: string, count: number, best = count, shields = 0): Streak => ({ last, count, best, shields })

describe('streak shields', () => {
  it('advances when studied yesterday', () => {
    const n = nextStreak(s('2026-12-10', 3, 5, 1), '2026-12-11')
    expect(n.count).toBe(4)
    expect(n.best).toBe(5)
    expect(n.shields).toBe(1)
  })
  it('repairs one missed day with a shield', () => {
    const n = nextStreak(s('2026-12-09', 3, 5, 1), '2026-12-11')
    expect(n.count).toBe(4)
    expect(n.shields).toBe(0)
    expect(n.best).toBe(5)
  })
  it('resets after a missed day without a shield', () => {
    const n = nextStreak(s('2026-12-09', 3, 5, 0), '2026-12-11')
    expect(n.count).toBe(1)
    expect(n.shields).toBe(0)
    expect(n.best).toBe(5)
  })
  it('earns a shield every seventh day, up to two', () => {
    expect(nextStreak(s('2026-12-10', 6, 6, 0), '2026-12-11').shields).toBe(1)
    expect(nextStreak(s('2026-12-10', 13, 13, 2), '2026-12-11').shields).toBe(2)
  })
  it('does nothing twice on the same day', () => {
    const prev = s('2026-12-11', 4, 4, 1)
    expect(nextStreak(prev, '2026-12-11')).toBe(prev)
  })
})
