/**
 * The exact German strings the app reads aloud. Shared by the UI and by
 * scripts/de-audio (which pre-records them), so every key matches.
 */
import type { Word } from './content'
import type { Exercise } from './exercises'

/** What we say/type for a word: nouns always with article. */
export const spoken = (w: Word) => (w.gender ? `${w.plural === 'Pl.' ? 'die' : w.gender} ${w.de}` : w.de)

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function orderText(tokens: string[], end: string) {
  return cap(tokens.join(' ')) + end
}

/** Drop bracketed hints for the learner — "(Anda)", "(11:50)", "(dia pr)" — so the German voice never reads them. */
export const stripGloss = (s: string) => s.replace(/\s*\([^)]*\)/g, '').trim()

function sayOrNull(s: string): string | null {
  return stripGloss(s) || null
}

/** German sentence to read aloud after answering an exercise (null = nothing). */
export function solution(ex: Exercise): string | null {
  if (ex.type === 'mcq') {
    // "Apa arti kalimat ini?": the options are Indonesian, so read the German sentence instead
    if (/\barti\b/i.test(ex.q) && ex.sentence && !ex.sentence.includes('___')) return sayOrNull(ex.sentence)
    if (!ex.sentence || !ex.sentence.includes('___')) return /[a-zäöüß]{3,} /i.test(ex.answer) ? sayOrNull(ex.answer) : null
    const s = ex.sentence.split(/[→=]/).pop()!.trim()
    return sayOrNull(cap(s.replace('___', ex.answer)))
  }
  if (ex.type === 'gap') return sayOrNull(cap(ex.sentence.replace('___', ex.answer[0])))
  if (ex.type === 'order') return orderText(ex.tokens, ex.end)
  if (ex.type === 'tf') return ex.sentence && ex.answer ? ex.sentence : null
  return null
}

/** Match-pair items that get read aloud when matched. */
export const matchSpeakable = (s: string) => /[a-zäöüß]/i.test(s) && !s.includes('___')

/** What is spoken for a matched pair item, e.g. "die (jamak)" → "die". */
export const pairSpeech = (s: string) => stripGloss(s)

/** Lesson example line → what is spoken (arrows become pauses). */
export const lessonSpeech = (de: string) => de.replace(/[→–]/g, ',')

/** Parse the ```contoh blocks of a lesson body into [de, id] rows. */
export function lessonExamples(body: string): [string, string][] {
  const rows: [string, string][] = []
  for (const block of body.matchAll(/~~~contoh\n([\s\S]*?)~~~/g)) {
    for (const line of block[1].trim().split('\n')) {
      const [de, id = ''] = line.split('|').map((x) => x.trim())
      if (de) rows.push([de, id])
    }
  }
  return rows
}

/** Manifest key: whitespace-normalised text. */
export const audioKey = (text: string) => text.trim().replace(/\s+/g, ' ')

/** The same key selects the phonetic guide and recording, never the text to speak or type. */
export function pronunciationKey(w: Word): string {
  const text = audioKey(spoken(w))
  return w.pronVariant ? `${text}|${w.kind}` : text
}
