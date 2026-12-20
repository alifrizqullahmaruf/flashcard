/**
 * "Latihan konteks" for Klar Japanese: exercises built from the example sentence every
 * non-kana word now has (no extra content needed).
 *  - cloze  (kalimat rumpang): the headword is blanked; type its kana reading
 *  - dikte  (dikte): hear the sentence, type it in kana
 * Only words the learner has already studied are used, and the sentence must contain the
 * headword exactly (enforced in tests), so the blank is always unambiguous.
 */
import type { Word } from '@/lib/de/content'
import { JA_CATEGORIES } from './content'
import { normalizeKana, parseRuby, sameKana, toSpokenText } from './text'

export type JaCtxRef = { level: string; cat: string; w: Word }
export type JaCloze = JaCtxRef & {
  kind: 'cloze'
  before: string
  after: string
  /** The sentence may use a different reading than the word in isolation. */
  readingBefore: string
  readingAnswer: string
  readingAfter: string
}
export type JaDikte = JaCtxRef & { kind: 'dikte' }
export type JaCtxItem = JaCloze | JaDikte
export type JaCtxKind = JaCtxItem['kind']

/** Kana reading of an example sentence (all kanji in the data carry furigana). */
export const sentenceReading = (w: Word) => (w.exampleRuby ? toSpokenText(w.exampleRuby) : w.example)

/** Studied words (have an FSRS card) across every vocabulary deck; kana drills are left out. */
export function buildJaPool(studied: (level: string, cat: string) => Set<string>): JaCtxRef[] {
  const out: JaCtxRef[] = []
  for (const [level, cats] of Object.entries(JA_CATEGORIES)) {
    if (level === 'kana') continue
    for (const c of cats) {
      const known = studied(level, c.slug)
      for (const w of c.words) if (known.has(w.de) && w.example && w.example.includes(w.de)) out.push({ level, cat: c.slug, w })
    }
  }
  return out
}

/** Split the sentence around its headword; null when the headword is not written as-is. */
export function jaCloze(w: Word): Omit<JaCloze, keyof JaCtxRef | 'kind'> | null {
  const i = w.example.indexOf(w.de)
  if (i < 0) return null
  const end = i + w.de.length
  // Map the written blank into the kana sentence, including sound changes
  // such as 十 (じゅう) → 十ぷん (じゅっぷん). Never cut through a ruby run.
  let startKana = i
  let endKana = end
  let pos = 0
  if (w.exampleRuby) {
    for (const { text, ruby } of parseRuby(w.exampleRuby)) {
      if (pos >= end) break
      const next = pos + text.length
      if (ruby) {
        if ((pos < i && i < next) || next > end) return null
        const delta = ruby.length - text.length
        if (next <= i) startKana += delta
        endKana += delta
      }
      pos = next
    }
  }
  const reading = sentenceReading(w)
  return {
    before: w.example.slice(0, i),
    after: w.example.slice(end),
    readingBefore: reading.slice(0, startKana),
    readingAnswer: reading.slice(startKana, endKana),
    readingAfter: reading.slice(endKana),
  }
}

/** Typed cloze answer: the kana reading counts, and so does the written headword. */
export function checkJaCloze(input: string, w: Word): boolean {
  const typed = input.trim()
  return typed === w.de || sameKana(typed, jaCloze(w)?.readingAnswer ?? '')
}

/** Typed dictation: compare the whole sentence as kana (katakana = hiragana, long vowels, punctuation ignored). */
export function checkJaDikte(input: string, w: Word): boolean {
  const expected = sentenceReading(w)
  const typed = normalizeKana(input)
  return typed.length > 0 && typed === normalizeKana(expected)
}

/** Pick up to n exercises of one kind (random order; called from an event handler). */
export function makeJaSession(pool: JaCtxRef[], kind: JaCtxKind, n = 10, rng: () => number = Math.random): JaCtxItem[] {
  const shuffled = [...pool].sort(() => rng() - 0.5)
  const out: JaCtxItem[] = []
  for (const r of shuffled) {
    if (out.length >= n) break
    if (kind === 'cloze') {
      const c = jaCloze(r.w)
      if (c) out.push({ ...r, kind: 'cloze', ...c })
    } else if (r.w.exampleRuby) {
      out.push({ ...r, kind: 'dikte' })
    }
  }
  return out
}

/** Today's practice type: alternates by weekday (Sun/Tue/Thu/Sat → dikte). */
export function jaTodayKind(d = new Date()): JaCtxKind {
  return d.getDay() % 2 === 0 ? 'dikte' : 'cloze'
}
