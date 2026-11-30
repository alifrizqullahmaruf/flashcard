'use client'
/**
 * Which course the shared study screens (card deck, smart session, word details,
 * speaker buttons, card pictures) are running for.
 *
 * The screens ask this context for progress functions, audio, pictures and links
 * instead of importing Klar Deutsch directly. Klar Deutsch is the default value, so
 * German pages behave exactly as before without a provider; Klar English wraps its
 * pages in <CourseProvider value={EN_COURSE}>.
 */
import { createContext, useContext, type ReactNode } from 'react'
import type { Word } from '@/lib/de/content'
import type { CardState, Grade } from '@/lib/learn/srs'
import type { CourseId } from '@/lib/learn/keys'
import type { Speaker } from './audio'
import * as de from '@/lib/de/progress'
import DE_VISUALS from '@/lib/de/visuals-a1.json'
import { deSpeaker } from '@/components/de/speaker'

export type Visual = { icon?: string; color?: string; number?: string }

export type CourseApi = {
  course: CourseId
  /** Route prefix, e.g. '/de'. */
  base: string
  speaker: Speaker
  visual: (w: Word) => Visual | undefined
  /** Whether the course has grammatical gender (der/die/das): enables the article drill. */
  hasGender: boolean
  /** Language name in Indonesian, e.g. 'Jerman' ("Indonesia → Jerman"). */
  langName: string
  /** Word-type labels in the target language (Nomen / Noun …). */
  kindLabels: Record<Word['kind'], string>
  review: (level: string, cat: string, word: string, grade: Grade | boolean) => void
  getDue: (level: string, cat: string) => string[]
  getResting: (level: string, cat: string) => Set<string>
  hasSrs: (level: string, cat: string, word: string) => boolean
  nextDueLabel: (level: string, cat: string) => string | null
  cardStates: (level: string, cat: string) => Record<string, CardState>
  newLeftToday: () => number
  dailyNewTarget: () => number
  bumpStreak: () => void
}

const deVisuals = DE_VISUALS as Record<string, Visual>

export const DE_COURSE: CourseApi = {
  course: 'de',
  base: '/de',
  speaker: deSpeaker,
  visual: (w) => deVisuals[w.de],
  hasGender: true,
  langName: 'Jerman',
  kindLabels: { noun: 'Nomen', verb: 'Verb', adj: 'Adjektiv', num: 'Zahl', other: 'Wort' },
  review: de.review,
  getDue: de.getDue,
  getResting: de.getResting,
  hasSrs: de.hasSrs,
  nextDueLabel: de.nextDueLabel,
  cardStates: de.cardStates,
  newLeftToday: de.newLeftToday,
  dailyNewTarget: de.dailyNewTarget,
  bumpStreak: de.bumpStreak,
}

const Ctx = createContext<CourseApi>(DE_COURSE)

export function CourseProvider({ value, children }: { value: CourseApi; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useCourse = () => useContext(Ctx)
