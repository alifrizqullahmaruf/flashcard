'use client'
/**
 * Klar Japanese for the shared study screens: Japanese progress, audio with a device
 * fallback, romaji as the "Ucapan" line, and typed answers in kana.
 */
import type { ReactNode } from 'react'
import { CourseProvider, type CourseApi, type TypedApi, type Visual } from '@/components/learn/course'
import { makeSpeaker, type AudioEntry } from '@/components/learn/audio'
import type { CtxRef } from '@/lib/de/context'
import * as ja from '@/lib/ja/progress'
import { buildJaPool } from '@/lib/ja/context'
import { buildJaPron, readingOf } from '@/lib/ja/content'
import { forEachCardSpeech } from '@/lib/ja/card-speech'
import CARD_AUDIO from '@/lib/ja/card-audio.json'
import DIALOG_AUDIO from '@/lib/ja/dialog-audio.json'
import JA_VISUALS_RAW from '@/lib/ja/visuals.json'
import { getJaGrammarLevel, getJaPractice } from '@/lib/ja/grammar'
import { jaAudioKey, normalizeKana, sameKana, typedToKana } from '@/lib/ja/text'

const audioEntries: Record<string, AudioEntry> = {}
for (const [key, tts] of Object.entries(DIALOG_AUDIO)) audioEntries[jaAudioKey(key.slice(2))] = { tts }
const clips: Record<string, string> = CARD_AUDIO
forEachCardSpeech((key, reading, speech) => {
  const entry = { tts: clips[key], speech }
  audioEntries[key] = entry
  audioEntries[reading] = entry
})

export const jaSpeaker = makeSpeaker(audioEntries, jaAudioKey, 'ja-JP')

/** Card pictures, keyed "word|meaning" (scripts/ja-visual/build.ts). */
const JA_VISUALS = JA_VISUALS_RAW as Record<string, Visual>

/** Typed answers: the kana reading counts, typed as kana or romaji (katakana = hiragana, ou = oo). */
const JA_TYPED: TypedApi = {
  grade(input, w) {
    const reading = readingOf(w)
    const shown = w.de === reading ? w.de : `${w.de} (${reading})`
    if (!input.trim()) return { grade: 'lupa', msg: `Jawaban: ${shown}` }
    if (input.trim() === w.de || sameKana(input, reading)) return { grade: 'hafal', msg: 'Tepat!' }
    return { grade: 'lupa', msg: `Jawaban: ${shown}` }
  },
  live: typedToKana,
  placeholder: 'ketik romaji, otomatis jadi kana…',
}

export const JA_COURSE: CourseApi = {
  course: 'ja',
  base: '/ja',
  speaker: jaSpeaker,
  visual: (w) => JA_VISUALS[`${w.de}|${w.id}`],
  loadIcons: () => import('@/lib/ja/visual-icons.json').then((m) => m.default as Record<string, string>),
  loadPron: () => Promise.resolve(buildJaPron()),
  loadDialogs: () => import('@/lib/ja/dialogs').then((d) => ({ dialogs: d.DIALOGS, audio: DIALOG_AUDIO })),
  hasGender: false,
  langName: 'Jepang',
  kindLabels: { noun: '名詞 · kata benda', verb: '動詞 · kata kerja', adj: '形容詞 · kata sifat', num: '数字 · angka', other: '表現 · ungkapan' },
  review: ja.review,
  cardStates: ja.cardStates,
  newLeftToday: ja.newLeftToday,
  dailyNewTarget: ja.dailyNewTarget,
  bumpStreak: ja.bumpStreak,
  getDueAll: ja.getDueAll,
  getNewWords: ja.getNewWords,
  findWord: ja.findWord,
  getDueGrammar: ja.getDueGrammar,
  contextPool: () => buildJaPool(ja.studiedWords) as unknown as CtxRef[],
  totalWords: ja.totalWords,
  normalize: normalizeKana,
  grammar: {
    getPractice: getJaPractice,
    topicTitle: (level, topic) => getJaGrammarLevel(level)?.topics.find((t) => t.slug === topic)?.title,
    getTopicStatus: ja.getTopicStatus,
    markRead: ja.markRead,
    recordPracticeScore: ja.recordPracticeScore,
    reviewGrammar: ja.reviewGrammar,
    typingKeys: [],
  },
  typed: JA_TYPED,
}

/** Wraps every /ja page (mounted in app/ja/layout.tsx). */
export function JaCourse({ children }: { children: ReactNode }) {
  return <CourseProvider value={JA_COURSE}>{children}</CourseProvider>
}
