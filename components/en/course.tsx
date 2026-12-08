'use client'
/**
 * Klar English for the shared study screens: English progress (course 'en'),
 * English audio, English grammar topics, no gender drill.
 */
import type { ReactNode } from 'react'
import { CourseProvider, type CourseApi } from '@/components/learn/course'
import { makeSpeaker, type AudioEntry } from '@/components/learn/audio'
import * as en from '@/lib/en/progress'
import EN_AUDIO from '@/lib/en/audio-manifest.json'
import { enAudioKey } from '@/lib/en/speech'
import { foldEn } from '@/lib/en/spelling'
import { buildPool } from '@/lib/de/context'
import { EN_CATEGORIES } from '@/lib/en/content'
import { getEnGrammarLevel, getEnPractice } from '@/lib/en/grammar'
import EN_VISUALS_RAW from '@/lib/en/visuals.json'
import type { Visual } from '@/components/learn/course'
import type { PronEntry } from '@/lib/learn/pron'

/** Card pictures, keyed "word|meaning" (scripts/en-visual/build.ts). */
const EN_VISUALS = EN_VISUALS_RAW as Record<string, Visual>

/** English audio: Piper "cori" files (en_GB, public-domain dataset) → device voice en-GB. */
export const enSpeaker = makeSpeaker(EN_AUDIO as Record<string, AudioEntry>, enAudioKey, 'en-GB')

export const EN_COURSE: CourseApi = {
  course: 'en',
  base: '/en',
  speaker: enSpeaker,
  visual: (w) => EN_VISUALS[`${w.de}|${w.id}`],
  loadIcons: () => import('@/lib/en/visual-icons.json').then((m) => m.default as Record<string, string>),
  loadPron: () => import('@/lib/en/pron.json').then((m) => m.default as unknown as Record<string, PronEntry>),
  loadDialogs: () =>
    Promise.all([import('@/lib/en/dialogs'), import('@/lib/en/dialog-audio.json')]).then(([d, a]) => ({ dialogs: d.DIALOGS, audio: a.default as Record<string, string> })),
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
  getDueAll: en.getDueAll,
  getNewWords: en.getNewWords,
  findWord: en.findWord,
  getDueGrammar: en.getDueGrammar,
  contextPool: () => buildPool((level, cat) => en.studiedWords(level, cat), EN_CATEGORIES),
  totalWords: en.totalWords,
  normalize: foldEn, // IELTS: UK and US spelling both accepted
  grammar: {
    getPractice: getEnPractice,
    topicTitle: (level, topic) => getEnGrammarLevel(level)?.topics.find((t) => t.slug === topic)?.title,
    getTopicStatus: en.getTopicStatus,
    markRead: en.markRead,
    recordPracticeScore: en.recordPracticeScore,
    reviewGrammar: en.reviewGrammar,
    typingKeys: [],
  },
}

/** Wraps every /en page (mounted in app/en/layout.tsx). */
export function EnCourse({ children }: { children: ReactNode }) {
  return <CourseProvider value={EN_COURSE}>{children}</CourseProvider>
}
