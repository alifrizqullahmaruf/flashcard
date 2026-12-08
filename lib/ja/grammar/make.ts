/**
 * Builders for Japanese grammar practice in the shared exercise shapes (lib/de/exercises.ts).
 * Sentences are written with furigana markup and a {{cloze}}; on screen the reading goes in
 * ASCII brackets, 七時(しちじ), which the voice skips (stripGloss).
 */
import type { Exercise } from '@/lib/de/exercises'
import { romajiOf, stripMarkup } from '../text'

const FURIGANA = /([㐀-䶿一-鿿豈-﫿々〆ヶ]+)\[([^\]]+)\]/g
const CLOZE = /\{\{(.+?)\}\}/

/** On-screen form: kanji followed by its reading in brackets. */
export const withReading = (ruby: string) => ruby.replace(FURIGANA, '$1($2)')

function parts(ruby: string) {
  const m = CLOZE.exec(ruby)
  if (!m) throw new Error(`no {{cloze}} in ${ruby}`)
  return { sentence: withReading(ruby.replace(CLOZE, '___')), answer: stripMarkup(m[1]), romaji: romajiOf(ruby) ?? '' }
}

/** Multiple choice: the Indonesian meaning as the question, the sentence with a blank, explicit options. */
export function pick(section: string, ruby: string, meaning: string, options: string[], note: string): Exercise {
  const { sentence, answer, romaji } = parts(ruby)
  if (!options.includes(answer)) throw new Error(`answer ${answer} missing from options of ${ruby}`)
  return { section, type: 'mcq', q: meaning, sentence, options, answer, explain: `${romaji}. ${note}` }
}

/** Typed blank: kana or romaji both count (は = "wa", を = "o", へ = "e" accepted through `also`). */
export function fill(section: string, ruby: string, meaning: string, note: string, also: string[] = []): Exercise {
  const { sentence, answer, romaji } = parts(ruby)
  return { section, type: 'gap', sentence, translation: meaning, answer: [answer, ...also], explain: `${romaji}. ${note}` }
}

/** Situation → the right fixed expression (Conversation & Expression section of JFT-Basic). */
export function situation(section: string, q: string, options: string[], answer: string, note: string): Exercise {
  return { section, type: 'mcq', q, options, answer, explain: note }
}
