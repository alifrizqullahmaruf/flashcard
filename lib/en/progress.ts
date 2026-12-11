/**
 * Klar English progress: the shared FSRS / streak core (lib/learn) with course 'en'
 * and the English decks. Same functions and signatures as lib/de/progress.ts, so the
 * shared study screens work unchanged.
 */
import * as srs from '@/lib/learn/srs'
import * as topics from '@/lib/learn/topics'
import { EN_GRAMMAR, EN_PRACTICE } from './grammar'
import type { CardState, Grade } from '@/lib/learn/srs'
import { EN_CATEGORIES } from './content'
import type { EnLevelId } from './levels'
import { getEnProfile } from './profile'

const C = 'en' as const
export const DAILY_NEW = 10

export const review = (level: string, cat: string, word: string, grade: Grade | boolean) => srs.review(C, level, cat, word, grade)

export function cardStates(level: string, cat: string): Record<string, CardState> {
  const map = srs.getSrs(C, level, cat)
  const c = EN_CATEGORIES[level as EnLevelId]?.find((x) => x.slug === cat)
  return Object.fromEntries((c?.words ?? []).map((w) => [w.de, srs.stateOf(map[w.de])]))
}

/** Words whose review interval is ≥ 21 days — the badge metric. */
export function matureWords(): number {
  let n = 0
  for (const [level, cats] of Object.entries(EN_CATEGORIES)) {
    for (const c of cats) {
      const map = srs.getSrs(C, level, c.slug)
      for (const w of c.words) if (srs.stateOf(map[w.de]) === 'hafal') n++
    }
  }
  return n
}

export function getDue(level: string, cat: string): string[] {
  const now = Date.now()
  return Object.entries(srs.getSrs(C, level, cat))
    .filter(([, c]) => c.due.getTime() <= now)
    .map(([w]) => w)
}

export function getResting(level: string, cat: string): Set<string> {
  const now = Date.now()
  return new Set(
    Object.entries(srs.getSrs(C, level, cat))
      .filter(([, c]) => c.due.getTime() > now)
      .map(([w]) => w),
  )
}

export const hasSrs = (level: string, cat: string, word: string) => word in srs.getSrs(C, level, cat)

export function nextDueLabel(level: string, cat: string): string | null {
  const dues = Object.values(srs.getSrs(C, level, cat)).map((c) => c.due.getTime())
  return dues.length ? srs.dueLabel(Math.min(...dues)) : null
}

export const dailyNewTarget = () => getEnProfile()?.dailyNew ?? DAILY_NEW
export const newToday = () => srs.newToday(C)
export const newLeftToday = () => Math.max(0, dailyNewTarget() - newToday())
export const bumpStreak = () => srs.bumpStreak(C)
export const getStreak = () => srs.getStreak(C)

/* ── "Hari ini" ─────────────────────────────────────── */

export type EnCardRef = { level: string; cat: string; word: string }

/** Due cards across every English deck, most overdue first. */
export function getDueAll(): EnCardRef[] {
  const now = Date.now()
  const out: (EnCardRef & { due: number })[] = []
  for (const [level, cats] of Object.entries(EN_CATEGORIES)) {
    for (const c of cats) {
      for (const [word, card] of Object.entries(srs.getSrs(C, level, c.slug))) {
        if (card.due.getTime() <= now) out.push({ level, cat: c.slug, word, due: card.due.getTime() })
      }
    }
  }
  return out.sort((a, b) => a.due - b.due).map(({ level, cat, word }) => ({ level, cat, word }))
}

/** Next unseen words in deck order (decks are ordered Listening-first: B1 everyday topics, then B2 work). */
export function getNewWords(limit: number): EnCardRef[] {
  const out: EnCardRef[] = []
  for (const [level, cats] of Object.entries(EN_CATEGORIES)) {
    for (const c of cats) {
      const map = srs.getSrs(C, level, c.slug)
      for (const w of c.words) {
        if (out.length >= limit) return out
        if (!map[w.de]) out.push({ level, cat: c.slug, word: w.de })
      }
    }
  }
  return out
}

export const findWord = (level: string, cat: string, word: string) =>
  EN_CATEGORIES[level as EnLevelId]?.find((c) => c.slug === cat)?.words.find((w) => w.de === word)

/* ── grammar (Materi) ───────────────────────────────── */

export const getTopicStatus = (level: string, topic: string) => topics.getTopicStatus(C, level, topic)
export const markRead = (level: string, topic: string) => topics.markRead(C, level, topic)
export const recordPracticeScore = (level: string, topic: string, pct: number) => topics.recordPracticeScore(C, level, topic, pct)
export const reviewGrammar = (level: string, topic: string, idx: number, good: boolean) => srs.reviewGrammar(C, level, topic, idx, good)
/** Due grammar exercises from topics read or mastered (for "Hari ini"). */
export const getDueGrammar = (limit: number) => topics.getDueGrammar(C, EN_PRACTICE, limit)

/** First grammar topic not yet mastered (home "Lanjut grammar"), or null when all are. */
export function nextGrammarTopic() {
  for (const lv of EN_GRAMMAR)
    for (const t of lv.topics) if (topics.topicStage(getTopicStatus(lv.id, t.slug)) !== 'dikuasai') return { level: lv.id, topic: t }
  return null
}

/* ── Latihan konteks (fill-in & dictation) ─────────── */

export const studiedWords = (level: string, cat: string) => new Set(Object.keys(srs.getSrs(C, level, cat)))
export const totalWords = () => Object.values(EN_CATEGORIES).reduce((n, cats) => n + cats.reduce((m, c) => m + c.words.length, 0), 0)
