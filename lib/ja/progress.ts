/**
 * Klar Japanese progress: the shared FSRS / streak core (lib/learn) with course 'ja'
 * and the Japanese decks. Same functions and signatures as lib/en/progress.ts, so the
 * shared study screens work unchanged.
 */
import * as srs from '@/lib/learn/srs'
import * as topics from '@/lib/learn/topics'
import type { CardState, Grade } from '@/lib/learn/srs'
import { JA_GRAMMAR, JA_PRACTICE } from './grammar'
import { JA_CATEGORIES } from './content'
import { JA_LEVELS, type JaLevelId } from './levels'
import { getJaProfile } from './profile'

const C = 'ja' as const
export const DAILY_NEW = 10

export const review = (level: string, cat: string, word: string, grade: Grade | boolean) => srs.review(C, level, cat, word, grade)

export function cardStates(level: string, cat: string): Record<string, CardState> {
  const map = srs.getSrs(C, level, cat)
  const c = JA_CATEGORIES[level as JaLevelId]?.find((x) => x.slug === cat)
  return Object.fromEntries((c?.words ?? []).map((w) => [w.de, srs.stateOf(map[w.de])]))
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

export const dailyNewTarget = () => getJaProfile()?.dailyNew ?? DAILY_NEW
export const newToday = () => srs.newToday(C)
export const newLeftToday = () => Math.max(0, dailyNewTarget() - newToday())
export const bumpStreak = () => srs.bumpStreak(C)
export const getStreak = () => srs.getStreak(C)

/* ── "Hari ini" ─────────────────────────────────────── */

export type JaCardRef = { level: string; cat: string; word: string }

/** Due cards across every Japanese deck, most overdue first. */
export function getDueAll(): JaCardRef[] {
  const now = Date.now()
  const out: (JaCardRef & { due: number })[] = []
  for (const [level, cats] of Object.entries(JA_CATEGORIES)) {
    for (const c of cats) {
      for (const [word, card] of Object.entries(srs.getSrs(C, level, c.slug))) {
        if (card.due.getTime() <= now) out.push({ level, cat: c.slug, word, due: card.due.getTime() })
      }
    }
  }
  return out.sort((a, b) => a.due - b.due).map(({ level, cat, word }) => ({ level, cat, word }))
}

/** Levels in study order; a learner who skipped kana at onboarding starts at A1 (kana stays available in Kartu). */
function studyLevels(): JaLevelId[] {
  const ids = JA_LEVELS.map((l) => l.id)
  return getJaProfile()?.start === 'a1' ? [...ids.filter((l) => l !== 'kana'), 'kana'] : ids
}

/** Next unseen words in deck order. */
export function getNewWords(limit: number): JaCardRef[] {
  const out: JaCardRef[] = []
  for (const level of studyLevels()) {
    for (const c of JA_CATEGORIES[level]) {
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
  JA_CATEGORIES[level as JaLevelId]?.find((c) => c.slug === cat)?.words.find((w) => w.de === word)

/** Words with an FSRS card in this deck (used by "Latihan konteks" and "Dialog"). */
export const studiedWords = (level: string, cat: string) => new Set(Object.keys(srs.getSrs(C, level, cat)))

/* ── readiness per JFT level ─────────────────────────── */

export type LevelProgress = { level: JaLevelId; total: number; seen: number; mature: number }

/** Words seen and "mature" (interval ≥ 21 days) per level: the target progress on Home and Tes. */
export function levelProgress(): LevelProgress[] {
  return JA_LEVELS.map(({ id }) => {
    let total = 0
    let seen = 0
    let mature = 0
    for (const c of JA_CATEGORIES[id]) {
      const map = srs.getSrs(C, id, c.slug)
      for (const w of c.words) {
        total++
        const card = map[w.de]
        if (!card) continue
        seen++
        if (card.scheduled_days >= srs.MATURE_DAYS) mature++
      }
    }
    return { level: id, total, seen, mature }
  })
}

/* ── grammar (Materi) ───────────────────────────────── */

export const getTopicStatus = (level: string, topic: string) => topics.getTopicStatus(C, level, topic)
export const markRead = (level: string, topic: string) => topics.markRead(C, level, topic)
export const recordPracticeScore = (level: string, topic: string, pct: number) => topics.recordPracticeScore(C, level, topic, pct)
export const reviewGrammar = (level: string, topic: string, idx: number, good: boolean) => srs.reviewGrammar(C, level, topic, idx, good)
export const getDueGrammar = (limit: number) => topics.getDueGrammar(C, JA_PRACTICE, limit)

/** First grammar topic not yet mastered (home "Lanjut pola kalimat"), or null when all are. */
export function nextGrammarTopic() {
  for (const lv of JA_GRAMMAR)
    for (const t of lv.topics) if (topics.topicStage(getTopicStatus(lv.id, t.slug)) !== 'dikuasai') return { level: lv.id, topic: t }
  return null
}

export const totalWords = () => Object.values(JA_CATEGORIES).reduce((n, cats) => n + cats.reduce((m, c) => m + c.words.length, 0), 0)
