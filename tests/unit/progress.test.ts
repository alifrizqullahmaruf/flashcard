// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  bumpStreak,
  cardStates,
  dailyNewTarget,
  dirtyKeys,
  getEasyWords,
  getNewWords,
  getStreak,
  getTopicStatus,
  isSyncKey,
  newLeftToday,
  nextDueLabel,
  recordPracticeScore,
  review,
  saveProfile,
  topicStage,
} from '@/lib/de/progress'
import { numberGroups } from '@/lib/de/number-groups'
import zahlen from '@/lib/de/vocab/a1/zahlen'
import { selectGroup } from '@/lib/learn/card-groups'

const srs = () => JSON.parse(localStorage.getItem('de:srs:a1:familie') ?? '{}')

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-11-24T09:00:00'))
})
afterEach(() => vi.useRealTimers())

describe('review grades (FSRS)', () => {
  it('Lupa comes back tomorrow, Sulit sooner than Hafal', () => {
    review('a1', 'familie', 'Vater', 'lupa')
    review('a1', 'familie', 'Mutter', 'sulit')
    review('a1', 'familie', 'Kind', 'hafal')
    const s = srs()
    expect(s.Vater.scheduled_days).toBe(1)
    expect(s.Mutter.scheduled_days).toBeLessThan(s.Kind.scheduled_days)
    expect(s.Kind.scheduled_days).toBeGreaterThanOrEqual(2)
  })
  it('boolean callers still work (true = hafal, false = lupa)', () => {
    review('a1', 'familie', 'Vater', true)
    review('a1', 'familie', 'Mutter', false)
    expect(srs().Vater.scheduled_days).toBeGreaterThan(srs().Mutter.scheduled_days)
  })
  it('card states: baru → belajar', () => {
    expect(cardStates('a1', 'familie').Vater).toBe('baru')
    review('a1', 'familie', 'Vater', 'hafal')
    expect(cardStates('a1', 'familie').Vater).toBe('belajar')
  })
  it('eligibility follows the most recent Hafal rating, including before the card matures', () => {
    review('a1', 'familie', 'Vater', 'hafal')
    review('a1', 'familie', 'Mutter', 'sulit')
    review('a1', 'familie', 'Kind', 'lupa')
    expect(getEasyWords('a1', 'familie')).toEqual(new Set(['Vater']))
    vi.setSystemTime(new Date('2026-11-25T09:00:00'))
    review('a1', 'familie', 'Vater', 'sulit')
    expect(getEasyWords('a1', 'familie').size).toBe(0)
  })
  it('recovers an old first Hafal rating without accepting old Sulit or ambiguous cards', () => {
    review('a1', 'familie', 'Vater', true)
    review('a1', 'familie', 'Mutter', 'sulit')
    review('a1', 'familie', 'Kind', 'hafal')
    vi.setSystemTime(new Date('2026-11-30T09:00:00'))
    review('a1', 'familie', 'Kind', 'hafal')
    const cards = srs()
    for (const card of Object.values(cards) as { lastGrade?: string }[]) delete card.lastGrade
    localStorage.setItem('de:srs:a1:familie', JSON.stringify(cards))
    expect(getEasyWords('a1', 'familie')).toEqual(new Set(['Vater']))
  })
  it('counts new words per day against the profile target', () => {
    expect(dailyNewTarget()).toBe(10)
    saveProfile({ goal: 'kerja', targetLevel: 'b1', dailyNew: 5 })
    review('a1', 'familie', 'Vater', 'hafal')
    review('a1', 'familie', 'Mutter', 'hafal')
    review('a1', 'familie', 'Mutter', 'hafal') // same word again: not new
    expect(newLeftToday()).toBe(3)
  })
})

it('keeps number reviews in the original deck but only shows the next review for the selected group', () => {
  const money = selectGroup(zahlen, numberGroups, 'uang')!
  review('a1', 'zahlen', 'erste', 'lupa')
  expect(nextDueLabel('a1', 'zahlen', money.words)).toBeNull()
  review('a1', 'zahlen', 'Euro', 'hafal')
  expect(cardStates('a1', 'zahlen').Euro).toBe('belajar')
  vi.advanceTimersByTime(24 * 60 * 60 * 1000)
  expect(nextDueLabel('a1', 'zahlen', money.words)).toMatch(/^(besok|\d+ hari lagi)$/)
})

it('introduces the official A1 numbers before personal vocabulary in the daily queue', () => {
  const queue = getNewWords(100)
  const lastNumber = queue.findLastIndex(({ cat }) => cat === 'zahlen')
  const introduction = queue.findIndex(({ cat }) => cat === 'person')
  expect(lastNumber).toBeGreaterThan(0)
  expect(introduction).toBeGreaterThan(lastNumber)
  expect(new Set(queue.slice(0, lastNumber + 1).map(({ cat }) => cat))).toEqual(new Set(['zahlen']))
})

describe('topics', () => {
  it('read → mastered at ≥ 80 %', () => {
    recordPracticeScore('a1', 'artikel', 70)
    expect(topicStage(getTopicStatus('a1', 'artikel'))).toBe('dibaca')
    recordPracticeScore('a1', 'artikel', 85)
    const s = getTopicStatus('a1', 'artikel')
    expect(topicStage(s)).toBe('dikuasai')
    expect(s.best).toBe(85)
  })
})

describe('streak', () => {
  it('counts consecutive days and resets after a gap', () => {
    bumpStreak()
    vi.setSystemTime(new Date('2026-11-25T09:00:00'))
    bumpStreak()
    bumpStreak() // same day: no double count
    expect(getStreak()).toEqual({ count: 2, doneToday: true, best: 2, shields: 0 })
    vi.setSystemTime(new Date('2026-11-28T09:00:00'))
    expect(getStreak().count).toBe(0)
    bumpStreak()
    expect(getStreak().count).toBe(1)
  })
})

describe('sync bookkeeping', () => {
  it('only learner data is synced', () => {
    expect(isSyncKey('de:srs:a1:familie')).toBe(true)
    expect(isSyncKey('de:profile')).toBe(true)
    expect(isSyncKey('de:card-mode')).toBe(false)
    expect(isSyncKey('de:dirty')).toBe(false)
  })
  it('writes mark keys dirty for the next push', () => {
    review('a1', 'familie', 'Vater', 'hafal')
    expect(dirtyKeys()).toEqual(expect.arrayContaining(['de:srs:a1:familie', 'de:known:a1:familie']))
  })
})
