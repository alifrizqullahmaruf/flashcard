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
