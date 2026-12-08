'use client'
/**
 * Klar Japanese for the shared study screens: Japanese progress (course 'ja'), the device's
 * Japanese voice, romaji as the "Ucapan" line, typed answers in kana (romaji converts live).
 */
import type { ReactNode } from 'react'
import { CourseProvider, type CourseApi, type TypedApi } from '@/components/learn/course'
import { makeSpeaker } from '@/components/learn/audio'
import * as ja from '@/lib/ja/progress'
import { buildJaPron, readingOf } from '@/lib/ja/content'
import { getJaGrammarLevel, getJaPractice } from '@/lib/ja/grammar'
import { normalizeKana, sameKana, typedToKana } from '@/lib/ja/text'

/** No recorded audio yet: the device voice (ja-JP) reads everything. */
export const jaSpeaker = makeSpeaker({}, (t) => t.trim(), 'ja-JP')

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
  visual: () => undefined,
  loadIcons: () => Promise.resolve({}),
  loadPron: () => Promise.resolve(buildJaPron()),
  hasGender: false,
  langName: 'Jepang',
  kindLabels: { noun: '名詞 · kata benda', verb: '動詞 · kata kerja', adj: '形容詞 · kata sifat', num: '数字 · angka', other: '表現 · ungkapan' },
  review: ja.review,
  getDue: ja.getDue,
  getResting: ja.getResting,
  hasSrs: ja.hasSrs,
  nextDueLabel: ja.nextDueLabel,
  cardStates: ja.cardStates,
  newLeftToday: ja.newLeftToday,
  dailyNewTarget: ja.dailyNewTarget,
  bumpStreak: ja.bumpStreak,
  getDueAll: ja.getDueAll,
  getNewWords: ja.getNewWords,
  findWord: ja.findWord,
  getDueGrammar: ja.getDueGrammar,
  contextPool: () => [], // no example sentences yet: no "Latihan konteks"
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
