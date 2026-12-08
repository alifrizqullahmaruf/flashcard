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
import type { PronEntry } from '@/lib/learn/pron'
import type { DialogSet } from '@/lib/learn/dialog'
import * as de from '@/lib/de/progress'
import DE_VISUALS from '@/lib/de/visuals-a1.json'
import { CATEGORIES, getCategory, getLevel } from '@/lib/de/content'
import { buildPool, fold, type CtxRef } from '@/lib/de/context'
import { deSpeaker } from '@/components/de/speaker'
import { getPractice, type TopicPractice } from '@/lib/de/exercises'
import type { TopicStatus } from '@/lib/learn/topics'
import type { TypedResult } from '@/lib/de/answer'

export type Visual = { icon?: string; color?: string; number?: string }

export type CourseApi = {
  course: CourseId
  /** Route prefix, e.g. '/de'. */
  base: string
  speaker: Speaker
  visual: (w: Word) => Visual | undefined
  /** SVG bodies of the course's card pictures, loaded lazily (kept out of the main bundle). */
  loadIcons: () => Promise<Record<string, string>>
  /** Pronunciation of each headword (respelling + IPA, scripts/pron), loaded lazily like the icons. */
  loadPron: () => Promise<Record<string, PronEntry>>
  /** Short conversations per deck + their audio ("Dialog" tab), loaded lazily. Absent = no tab. */
  loadDialogs?: () => Promise<DialogSet>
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
  /** "Hari ini": due cards across every deck, the next new words, word lookup, due grammar exercises. */
  getDueAll: () => CardRef[]
  getNewWords: (limit: number) => CardRef[]
  findWord: (level: string, cat: string, word: string) => Word | undefined
  getDueGrammar: (limit: number) => GrammarRef[]
  /** Latihan konteks: studied words, total words, and how typed answers are folded before comparing. */
  contextPool: () => CtxRef[]
  totalWords: () => number
  normalize: (s: string) => string
  /** Materi: practice per topic, topic progress, grammar reviews, extra keys for typed answers. */
  grammar: GrammarApi
  /** Typed card answers (Indonesian → target language). Absent = spelling rules of lib/de/answer (German, English). */
  typed?: TypedApi
}

export type TypedApi = {
  grade: (input: string, w: Word) => TypedResult
  /** Rewrites the input while typing, e.g. romaji → kana. */
  live?: (s: string) => string
  placeholder: string
}

export type GrammarApi = {
  getPractice: (level: string, topic: string) => TopicPractice | undefined
  topicTitle: (level: string, topic: string) => string | undefined
  getTopicStatus: (level: string, topic: string) => TopicStatus
  markRead: (level: string, topic: string) => void
  recordPracticeScore: (level: string, topic: string, pct: number) => void
  reviewGrammar: (level: string, topic: string, idx: number, good: boolean) => void
  /** Letters the phone keyboard may lack, shown under typed answers (ä ö ü ß for German). */
  typingKeys: string[]
}

export type CardRef = { level: string; cat: string; word: string }
export type GrammarRef = { level: string; topic: string; idx: number }

const deVisuals = DE_VISUALS as Record<string, Visual>

export const DE_COURSE: CourseApi = {
  course: 'de',
  base: '/de',
  speaker: deSpeaker,
  visual: (w) => deVisuals[w.de],
  loadIcons: () => import('@/lib/de/visual-icons.json').then((m) => m.default as Record<string, string>),
  loadPron: () => import('@/lib/de/pron.json').then((m) => m.default as unknown as Record<string, PronEntry>),
  loadDialogs: () =>
    Promise.all([import('@/lib/de/dialogs'), import('@/lib/de/dialog-audio.json')]).then(([d, a]) => ({ dialogs: d.DIALOGS, audio: a.default as Record<string, string> })),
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
  getDueAll: de.getDueAll,
  getNewWords: de.getNewWords,
  findWord: (level, cat, word) => getCategory(level, cat)?.words.find((w) => w.de === word),
  getDueGrammar: de.getDueGrammar,
  contextPool: () => buildPool((level, cat) => de.studiedWords(level, cat)),
  totalWords: () => Object.values(CATEGORIES).reduce((n, cats) => n + cats.reduce((m, c) => m + c.words.length, 0), 0),
  normalize: fold,
  grammar: {
    getPractice,
    topicTitle: (level, topic) => getLevel(level)?.topics.find((t) => t.slug === topic)?.title,
    getTopicStatus: de.getTopicStatus,
    markRead: de.markRead,
    recordPracticeScore: de.recordPracticeScore,
    reviewGrammar: de.reviewGrammar,
    typingKeys: ['ä', 'ö', 'ü', 'ß'],
  },
}

const Ctx = createContext<CourseApi>(DE_COURSE)

export function CourseProvider({ value, children }: { value: CourseApi; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useCourse = () => useContext(Ctx)
