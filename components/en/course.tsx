'use client'
/**
 * Klar English for the shared study screens: English progress (course 'en'),
 * English audio (Piper files from Fase 2d, device voice en-GB until then), no gender drill.
 */
import type { ReactNode } from 'react'
import { CourseProvider, type CourseApi } from '@/components/learn/course'
import { makeSpeaker, type AudioEntry } from '@/components/learn/audio'
import * as en from '@/lib/en/progress'

/** English audio manifest — filled by the audio build in Fase 2d. */
const EN_AUDIO: Record<string, AudioEntry> = {}
const enKey = (text: string) => text.trim().replace(/\s+/g, ' ')

export const enSpeaker = makeSpeaker(EN_AUDIO, enKey, 'en-GB')

export const EN_COURSE: CourseApi = {
  course: 'en',
  base: '/en',
  speaker: enSpeaker,
  visual: () => undefined, // card pictures: Fase 2d
  hasGender: false,
  langName: 'Inggris',
  kindLabels: { noun: 'Noun', verb: 'Verb', adj: 'Adjective', num: 'Number', other: 'Word' },
  review: en.review,
  getDue: en.getDue,
  getResting: en.getResting,
  hasSrs: en.hasSrs,
  nextDueLabel: en.nextDueLabel,
  cardStates: en.cardStates,
  newLeftToday: en.newLeftToday,
  dailyNewTarget: en.dailyNewTarget,
  bumpStreak: en.bumpStreak,
}

/** Wraps every /en page (mounted in app/en/layout.tsx). */
export function EnCourse({ children }: { children: ReactNode }) {
  return <CourseProvider value={EN_COURSE}>{children}</CourseProvider>
}
