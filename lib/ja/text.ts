/**
 * Japanese text utilities for Klar Japanese. Pure: no React, safe in tests and on the server.
 *
 * Markup used in deck data (`Word.ruby`) and grammar sentences:
 *   - furigana: `日本[にほん]語[ご]` → ruby over the kanji run right before `[...]`
 *   - cloze:    `わたし{{は}}学生[がくせい]です` → the `{{...}}` part is blanked in practice
 */
import { toRomaji, toHiragana, toKana, isKana } from 'wanakana'

// CJK unified + ext. A + compatibility ideographs, and the iteration marks.
const KANJI_CLASS = '\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF々〆ヶ'
const KANJI_RE = new RegExp(`[${KANJI_CLASS}]`)
const FURIGANA_RE = new RegExp(`([${KANJI_CLASS}]+)\\[([^\\]]+)\\]`, 'g')
const CLOZE_RE = /\{\{(.+?)\}\}/g
const PUNCT_RE = /[\s、。！？!?,.・「」『』（）()〜~]/g

export const CLOZE_BLANK = '＿＿'

export type RubySegment = { text: string; ruby?: string; cloze?: boolean }

export const hasKanji = (s: string) => KANJI_RE.test(s)

/** Unique kanji in a text, in order of appearance (々 is not a character of its own). */
export function kanjiChars(s: string): string[] {
  const out: string[] = []
  for (const ch of stripMarkup(s)) if (KANJI_RE.test(ch) && ch !== '々' && !out.includes(ch)) out.push(ch)
  return out
}

/** Drop furigana and cloze brackets: the plain text as it appears in the exam. */
export const stripMarkup = (term: string) => term.replace(FURIGANA_RE, '$1').replace(CLOZE_RE, '$1')

/** Card and dialog audio share keys for plain and annotated spellings. */
export const jaAudioKey = (text: string) => stripMarkup(text).replace(/\s+/g, '').replace(/。$/, '')

/** Replace annotated kanji with their reading (what is typed and read aloud). */
export const toSpokenText = (term: string) => term.replace(FURIGANA_RE, '$2').replace(CLOZE_RE, '$1')

export const clozeAnswers = (term: string) => [...term.matchAll(CLOZE_RE)].map((m) => stripMarkup(m[1]))
export const hasCloze = (term: string) => /\{\{.+?\}\}/.test(term)

/** Split marked-up text into segments to render (ruby / cloze / plain). `maskCloze` blanks the cloze part. */
export function parseRuby(term: string, maskCloze = false): RubySegment[] {
  const segments: RubySegment[] = []
  let last = 0
  for (const m of term.matchAll(CLOZE_RE)) {
    const idx = m.index ?? 0
    if (idx > last) segments.push(...furiganaOnly(term.slice(last, idx)))
    if (maskCloze) segments.push({ text: CLOZE_BLANK, cloze: true })
    else segments.push(...furiganaOnly(m[1]).map((s) => ({ ...s, cloze: true })))
    last = idx + m[0].length
  }
  if (last < term.length) segments.push(...furiganaOnly(term.slice(last)))
  return segments
}

function furiganaOnly(s: string): RubySegment[] {
  const out: RubySegment[] = []
  let last = 0
  for (const m of s.matchAll(FURIGANA_RE)) {
    const idx = m.index ?? 0
    if (idx > last) out.push({ text: s.slice(last, idx) })
    out.push({ text: m[1], ruby: m[2] })
    last = idx + m[0].length
  }
  if (last < s.length) out.push({ text: s.slice(last) })
  return out
}

/** Kana reading of marked-up text, or null when a kanji has no furigana. */
export function kanaReading(term: string): string | null {
  const spoken = toSpokenText(term)
  return hasKanji(spoken) ? null : spoken
}

/** Hepburn romaji of marked-up text (null when a kanji has no furigana). は/へ particles are not special-cased. */
export function romajiOf(term: string): string | null {
  const kana = kanaReading(term)
  return kana == null ? null : toRomaji(kana).replace(/\s+/g, ' ').trim()
}

const VOWEL_KANA: Record<string, string> = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' }

/** Long-vowel mark ー → the vowel before it (コーヒー → こおひい). */
function expandChoon(h: string): string {
  let out = ''
  for (const ch of h) {
    if (ch === 'ー') out += VOWEL_KANA[toRomaji(out.slice(-1)).slice(-1)] ?? ''
    else out += ch
  }
  return out
}

/**
 * Canonical form for comparing typed answers, as romaji:
 * katakana = hiragana, ー = long vowel, "ou" = "oo" (とうきょう ≈ tookyoo), punctuation ignored.
 */
export function normalizeKana(s: string): string {
  const hira = expandChoon(toHiragana(s.trim().toLowerCase().replace(PUNCT_RE, ''), { passRomaji: false }))
  return toRomaji(hira).replace(/ou/g, 'oo').replace(/[^a-z']/g, '')
}

export function sameKana(input: string, expected: string): boolean {
  const a = normalizeKana(input)
  return a.length > 0 && a === normalizeKana(expected)
}

export const isKanaOnly = (s: string) => {
  const plain = s.replace(PUNCT_RE, '')
  return plain.length > 0 && isKana(plain)
}

/** Live romaji → kana while typing (IME mode keeps a trailing "n" until the next letter). */
export const typedToKana = (s: string) => toKana(s, { IMEMode: true })
