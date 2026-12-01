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

describe('Klar English grammar progress', () => {
  it('read → practice ≥ 80% → mastered, under en:topic keys that sync', () => {
    expect(en.nextGrammarTopic()?.topic.slug).toBe('plural')
    en.markRead('b1', 'plural')
    expect(en.getTopicStatus('b1', 'plural').read).toBeTruthy()
    en.recordPracticeScore('b1', 'plural', 85)
    expect(en.getTopicStatus('b1', 'plural').mastered).toBeTruthy()
    expect(dirtyKeys()).toContain('en:topic:b1:plural')
    expect(en.nextGrammarTopic()?.topic.slug).toBe('tenses')
    expect(de.getTopicStatus('b1', 'plural')).toEqual({})
  })
  it('a missed exercise of a read topic comes back in "Hari ini" once due', () => {
    en.markRead('b1', 'articles')
    en.reviewGrammar('b1', 'articles', 3, false)
    const raw = JSON.parse(localStorage.getItem('en:gsrs:b1:articles')!)
    raw['3'].due = new Date(Date.now() - 1000).toISOString()
    localStorage.setItem('en:gsrs:b1:articles', JSON.stringify(raw))
    expect(en.getDueGrammar(5)).toEqual([{ level: 'b1', topic: 'articles', idx: 3 }])
  })
  it('exercises of an unread topic are not shown', () => {
    en.reviewGrammar('b1', 'tenses', 0, false)
    const raw = JSON.parse(localStorage.getItem('en:gsrs:b1:tenses')!)
    raw['0'].due = new Date(Date.now() - 1000).toISOString()
    localStorage.setItem('en:gsrs:b1:tenses', JSON.stringify(raw))
    expect(en.getDueGrammar(5)).toEqual([])
  })
})
