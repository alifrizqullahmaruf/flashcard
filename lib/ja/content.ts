/**
 * Klar Japanese decks per JFT-Basic level, in the shared `Category` shape
 * (`titleDe` holds the title in Japanese). Order = study order for "Hari ini".
 */
import type { Category, Word } from '@/lib/de/content'
import type { PronEntry } from '@/lib/learn/pron'
import type { JaLevelId } from './levels'
import { KANA_DECKS } from './vocab/kana'
import { A1_DECKS } from './vocab/a1'
import { A21_DECKS, A22_DECKS } from './vocab/a2'
import { kanaReading, romajiOf } from './text'

export const JA_CATEGORIES: Record<JaLevelId, Category[]> = {
  kana: KANA_DECKS,
  a1: A1_DECKS,
  a21: A21_DECKS,
  a22: A22_DECKS,
}

export function getJaCategory(level: string, slug: string): Category | undefined {
  return JA_CATEGORIES[level as JaLevelId]?.find((c) => c.slug === slug)
}

/** Kana reading of a card (the kana itself when it has no kanji). */
export const readingOf = (w: Word) => (w.ruby ? kanaReading(w.ruby) : w.de) ?? w.de

/**
 * "Ucapan" line under each word: [romaji, kana reading], keyed by headword like the
 * other courses' pron.json. Kana cards are left out: their romaji is the answer.
 * Romaji is always shown while studying (learner's choice); the exam simulation hides it.
 */
export function buildJaPron(): Record<string, PronEntry> {
  // は is pronounced "wa" in these fixed greetings; wanakana alone would say "ha".
  const GREETING_ROMAJI: Record<string, string> = { こんにちは: 'konnichiwa', こんばんは: 'konbanwa' }
  const out: Record<string, PronEntry> = {}
  for (const [level, cats] of Object.entries(JA_CATEGORIES)) {
    if (level === 'kana') continue
    for (const c of cats)
      for (const w of c.words) {
        const romaji = GREETING_ROMAJI[w.de] ?? romajiOf(w.ruby ?? w.de)
        if (romaji) out[w.de] = [romaji, w.ruby ? readingOf(w) : '']
      }
  }
  return out
}
