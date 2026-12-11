/** Klar Japanese learner profile (onboarding), synced as `ja:profile`. */
import { key } from '@/lib/learn/keys'
import { readKey, writeKey } from '@/lib/learn/storage'
import type { JaLevelId } from './levels'

export type JaProfile = {
  /** Where the learner starts: kana first, or straight into A1 vocabulary. */
  start: Extract<JaLevelId, 'kana' | 'a1'>
  /** JFT-Basic level aimed for (A2.2 = 200+, the SSW requirement). */
  target: 'a21' | 'a22'
  dailyNew: 5 | 10 | 20
  /** Planned exam date, yyyy-mm-dd (optional). */
  examDate?: string | null
  onboarded: true
  updatedAt: number
}

const PROFILE_KEY = key('ja', 'profile')

export function getJaProfile(): JaProfile | null {
  return readKey<JaProfile | null>(PROFILE_KEY, null)
}

export function saveJaProfile(p: Omit<JaProfile, 'onboarded' | 'updatedAt'>) {
  writeKey(PROFILE_KEY, { ...p, onboarded: true, updatedAt: Date.now() })
}

/** Whole days until the exam (null when no date set or already past). */
export function daysUntil(examDate: string | null | undefined, now = new Date()): number | null {
  if (!examDate) return null
  const d = Math.ceil((Date.parse(`${examDate}T00:00:00`) - new Date(now.toDateString()).getTime()) / 86_400_000)
  return d >= 0 ? d : null
}
