/**
 * Klar English progress: the shared FSRS / streak core (lib/learn) with course 'en'
 * and the English decks. Same functions and signatures as lib/de/progress.ts, so the
 * shared study screens work unchanged.
 */
import * as srs from '@/lib/learn/srs'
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
