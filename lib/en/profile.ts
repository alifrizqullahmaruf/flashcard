/** Klar English learner profile (onboarding), synced as `en:profile`. */
import { key } from '@/lib/learn/keys'
import { readKey, writeKey } from '@/lib/learn/storage'
import type { Bands } from './score'
import type { DestinationId } from './targets'

export type TestType = 'gt' | 'academic'

export type EnProfile = {
  destination: DestinationId
  /** Target band per skill (from the destination, adjustable for "lainnya"). */
  target: Bands
  testType: TestType
  /** Planned exam date, yyyy-mm-dd (optional). */
  examDate: string | null
  dailyNew: 5 | 10 | 20
  onboarded: true
  updatedAt: number
}

const PROFILE_KEY = key('en', 'profile')

export function getEnProfile(): EnProfile | null {
  return readKey<EnProfile | null>(PROFILE_KEY, null)
}

export function saveEnProfile(p: Omit<EnProfile, 'onboarded' | 'updatedAt'>) {
  writeKey(PROFILE_KEY, { ...p, onboarded: true, updatedAt: Date.now() })
}

/** Whole days until the exam (null when no date set or already past). */
export function daysUntil(examDate: string | null, now = new Date()): number | null {
  if (!examDate) return null
  const d = Math.ceil((Date.parse(`${examDate}T00:00:00`) - new Date(now.toDateString()).getTime()) / 86_400_000)
  return d >= 0 ? d : null
}
