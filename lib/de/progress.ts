/**
 * Klar (German) progress. The storage, FSRS and streak logic is shared with
 * other courses (lib/learn); this file adds what is specific to Klar: its
 * content (levels, categories, official word list) and the course id 'de'.
 * Every export keeps its old signature, so callers did not change.
 */
import { CATEGORIES, LEVELS, type LevelId } from './content'
import { PRACTICE } from './exercises'
import { isOfficial } from './official'
import { key } from '@/lib/learn/keys'
import { readKey, today, writeKey } from '@/lib/learn/storage'
import * as srs from '@/lib/learn/srs'
import type { CardState, Grade } from '@/lib/learn/srs'

export { clearDirty, dirtyKeys, isSyncKey, markDirty, PROGRESS_EVENT, readKey, today, writeKey } from '@/lib/learn/storage'
export { dueLabel, type CardState, type Grade } from '@/lib/learn/srs'

const C = 'de' as const

export const DAILY_NEW = 10 // default new words per day (profile can override: 5/10/20)
export const MASTERY_PCT = 80 // practice score for "Dikuasai"

/* ── learner profile (from onboarding) ─────────────── */

export type Goal = 'keluarga' | 'kerja' | 'kuliah' | 'hobi'
export type Profile = { goal: Goal; targetLevel: LevelId; dailyNew: 5 | 10 | 20; onboarded: true; updatedAt: number }
const PROFILE_KEY = key(C, 'profile')

export function getProfile(): Profile | null {
  return readKey<Profile | null>(PROFILE_KEY, null)
}
export function saveProfile(p: Omit<Profile, 'onboarded' | 'updatedAt'>) {
  writeKey(PROFILE_KEY, { ...p, onboarded: true, updatedAt: Date.now() })
}
/** New words per day: from the profile, default 10. */
export function dailyNewTarget(): number {
  return getProfile()?.dailyNew ?? DAILY_NEW
}

/* ── vocabulary cards (FSRS) ───────────────────────── */

export const getKnown = (level: string, cat: string) => srs.getKnown(C, level, cat)
export const review = (level: string, cat: string, word: string, grade: Grade | boolean) => srs.review(C, level, cat, word, grade)

export function cardStates(level: string, cat: string): Record<string, CardState> {
  const map = srs.getSrs(C, level, cat)
  const c = CATEGORIES[level as LevelId]?.find((x) => x.slug === cat)
  return Object.fromEntries((c?.words ?? []).map((w) => [w.de, srs.stateOf(map[w.de])]))
}

export function countStates(level: string, cat: string) {
  const counts: Record<CardState, number> = { baru: 0, belajar: 0, hafal: 0, sulit: 0 }
  for (const s of Object.values(cardStates(level, cat))) counts[s]++
  return counts
}

/** Words whose FSRS review is due now. */
export function getDue(level: string, cat: string): string[] {
  const now = Date.now()
  return Object.entries(srs.getSrs(C, level, cat))
    .filter(([, c]) => c.due.getTime() <= now)
    .map(([w]) => w)
}

/** Words scheduled in the future ("resting" until due). */
export function getResting(level: string, cat: string): Set<string> {
  const now = Date.now()
  return new Set(
    Object.entries(srs.getSrs(C, level, cat))
      .filter(([, c]) => c.due.getTime() > now)
      .map(([w]) => w),
  )
}

/** Words of a category the learner has studied at least once. */
export function studiedWords(level: string, cat: string): Set<string> {
  return new Set(Object.keys(srs.getSrs(C, level, cat)))
}

export function hasSrs(level: string, cat: string, word: string) {
  return word in srs.getSrs(C, level, cat)
}

export type CardRef = { level: LevelId; cat: string; word: string }

/** Due cards across every category, most overdue first. */
export function getDueAll(): CardRef[] {
  const now = Date.now()
  const out: (CardRef & { due: number })[] = []
  for (const [level, cats] of Object.entries(CATEGORIES) as [LevelId, typeof CATEGORIES.a1][]) {
    for (const c of cats) {
      for (const [word, card] of Object.entries(srs.getSrs(C, level, c.slug))) {
        if (card.due.getTime() <= now) out.push({ level, cat: c.slug, word, due: card.due.getTime() })
      }
    }
  }
  return out.sort((a, b) => a.due - b.due).map(({ level, cat, word }) => ({ level, cat, word }))
}

/** Next unseen words: A1 first, official exam words before extra words, then category order. */
export function getNewWords(limit: number): CardRef[] {
  const official: CardRef[] = []
  const extra: CardRef[] = []
  for (const lv of LEVELS) {
    for (const c of CATEGORIES[lv.id]) {
      const map = srs.getSrs(C, lv.id, c.slug)
      for (const w of c.words) {
        if (map[w.de]) continue
        ;(isOfficial(lv.id, w) ? official : extra).push({ level: lv.id, cat: c.slug, word: w.de })
      }
    }
    if (official.length >= limit) break
  }
  return [...official, ...extra].slice(0, limit)
}

export const newToday = () => srs.newToday(C)

export function newLeftToday(): number {
  return Math.max(0, dailyNewTarget() - newToday())
}

export function nextDueLabel(level: string, cat: string): string | null {
  const dues = Object.values(srs.getSrs(C, level, cat)).map((c) => c.due.getTime())
  if (!dues.length) return null
  return srs.dueLabel(Math.min(...dues))
}

/* ── grammar topics ────────────────────────────────── */

export type TopicStatus = { read?: string; mastered?: string; best?: number }
const topicKey = (level: string, topic: string) => key(C, 'topic', level, topic)

export function getTopicStatus(level: string, topic: string): TopicStatus {
  return readKey<TopicStatus>(topicKey(level, topic), {})
}

export type TopicStage = 'belum' | 'dibaca' | 'dikuasai'
export function topicStage(s: TopicStatus): TopicStage {
  return s.mastered ? 'dikuasai' : s.read ? 'dibaca' : 'belum'
}

export function markRead(level: string, topic: string) {
  const s = getTopicStatus(level, topic)
  writeKey(topicKey(level, topic), { ...s, read: s.read ?? today() })
}

/** Full-practice score. ≥ 80% → Dikuasai (also counts as read). */
export function recordPracticeScore(level: string, topic: string, pct: number) {
  const s = getTopicStatus(level, topic)
  const next: TopicStatus = { ...s, best: Math.max(s.best ?? 0, pct), read: s.read ?? today() }
  if (pct >= MASTERY_PCT && !s.mastered) next.mastered = today()
  writeKey(topicKey(level, topic), next)
}

/* ── grammar review (FSRS per exercise) ────────────── */

export const reviewGrammar = (level: string, topic: string, idx: number, good: boolean) => srs.reviewGrammar(C, level, topic, idx, good)

export type GrammarRef = { level: LevelId; topic: string; idx: number }

/** Due grammar exercises from topics the learner has read or mastered. */
export function getDueGrammar(limit: number): GrammarRef[] {
  const now = Date.now()
  const out: (GrammarRef & { due: number })[] = []
  for (const [level, topics] of Object.entries(PRACTICE) as [LevelId, Record<string, unknown>][]) {
    for (const topic of Object.keys(topics)) {
      if (topicStage(getTopicStatus(level, topic)) === 'belum') continue
      for (const [i, c] of Object.entries(srs.getGsrs(C, level, topic))) {
        if (c.due.getTime() <= now) out.push({ level, topic, idx: Number(i), due: c.due.getTime() })
      }
    }
  }
  return out
    .sort((a, b) => a.due - b.due)
    .slice(0, limit)
    .map(({ level, topic, idx }) => ({ level, topic, idx }))
}

/* ── streak ────────────────────────────────────────── */

export const bumpStreak = () => srs.bumpStreak(C)
export const getStreak = () => srs.getStreak(C)

/* ── level readiness ───────────────────────────────── */

export function levelReadiness(level: LevelId) {
  const lv = LEVELS.find((l) => l.id === level)!
  const ready = lv.topics.filter((t) => t.body)
  const mastered = ready.filter((t) => topicStage(getTopicStatus(level, t.slug)) === 'dikuasai').length
  let words = 0
  let hafal = 0
  // exam readiness counts the official word list only
  for (const c of CATEGORIES[level]) {
    const states = cardStates(level, c.slug)
    for (const w of c.words) {
      if (!isOfficial(level, w)) continue
      words++
      if (states[w.de] === 'hafal') hafal++
    }
  }
  const g = ready.length ? mastered / ready.length : 0
  const v = words ? hafal / words : 0
  return { pct: Math.round((g * 0.5 + v * 0.5) * 100), mastered, topics: ready.length, hafal, words }
}
