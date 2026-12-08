/**
 * Short everyday conversations per vocabulary deck ("Dialog" tab on a deck page), so a
 * learner sees the deck's words used in a real exchange. Content: lib/<course>/dialogs/.
 * Audio: one clip per line, voiced by the speaker's voice (scripts/de-audio/dialog.py).
 */
import type { Word } from '@/lib/de/content'
import { fold } from '@/lib/de/context'

export type Voice = 'm' | 'f'
export type Speaker = { name: string; voice: Voice }
export type DialogLine = { who: 'a' | 'b'; text: string; id: string }
export type Dialog = {
  title: string // Indonesian, e.g. "Kenalan di kelas"
  scene: string // one Indonesian sentence: where, who
  a: Speaker
  b: Speaker
  lines: DialogLine[]
}

/** Audio manifest key of a line: voice + whitespace-normalised text. */
export const lineKey = (voice: Voice, text: string) => `${voice}|${text.trim().replace(/\s+/g, ' ')}`

export type Piece = { t: string; w?: Word }

const LETTER = /[\p{L}\p{N}ßäöüÄÖÜ'’-]/u

/** One deck word as folded tokens; nouns lose nothing (the article is not part of `de`). */
const wordTokens = (w: Word) => fold(w.de.replace(/[?!.,]/g, '')).split(/\s+/).filter(Boolean)

/** Irregular verb forms from `forms` ("er spricht · hat gesprochen" → spricht, gesprochen). */
const verbForms = (w: Word) =>
  w.kind === 'verb' && w.forms && !/\s/.test(w.de)
    ? w.forms.split('·').map((p) => fold(p.trim().split(/\s+/).pop() ?? '')).filter((f) => f.length > 3 && f !== fold(w.de))
    : []

/** Noun plural from `plural` ("die Städte" → staedte), which inflection alone can't reach. */
const pluralForm = (w: Word) => {
  const p = w.kind === 'noun' && w.plural?.startsWith('die ') ? fold(w.plural.slice(4).trim()) : ''
  return p && !/\s/.test(p) && p !== fold(w.de) ? [p] : []
}

// endings a form may add to its stem (Kind-er, wohn-e, alt-en, komm-st, arbeit-et …)
const ENDINGS = new Set(['', 'e', 'en', 'n', 'er', 'ern', 'es', 's', 'st', 'est', 't', 'et', 'te', 'ten', 'em', 'nen'])

/** Does a folded token count as a form of the folded lemma? Verbs inflect from their stem (wohn-). */
function formOf(tok: string, c: Cand, k: number) {
  const lemma = c.t[k]
  if (tok === lemma) return true
  // short words only as written: Ei ≠ ein, da ≠ das, ihn ≠ Ihnen
  if (lemma.length <= 2 || (lemma.length <= 3 && (c.w.kind === 'other' || c.w.kind === 'num'))) return false
  const stem = c.verb && lemma.length > 3 ? lemma.replace(/(en|n|t)$/, '') : lemma
  return tok.startsWith(stem) && ENDINGS.has(tok.slice(stem.length))
}

type Cand = { w: Word; t: string[]; verb: boolean }

/**
 * Split a line into pieces, tagging the ones that are (forms of) deck words, so the UI can
 * highlight them. Multi-word entries (Guten Tag) match as a whole; longer entries win.
 */
export function markWords(text: string, words: Word[]): Piece[] {
  const parts = text.split(/([^\p{L}\p{N}ßäöüÄÖÜ'’-]+)/u) // words at even indexes, separators at odd
  const toks = parts.map((p, i) => (i % 2 === 0 ? fold(p) : ''))
  const owner: (Word | undefined)[] = []
  const span: number[] = [] // how many word parts the match covers (from its first part)
  const cands: Cand[] = words
    .flatMap((w) => [
      { w, t: wordTokens(w), verb: w.kind === 'verb' },
      ...verbForms(w).map((f) => ({ w, t: [f], verb: true })),
      ...pluralForm(w).map((f) => ({ w, t: [f], verb: false })),
    ])
    .filter((c) => c.t.length)
    .sort((x, y) => y.t.length - x.t.length || y.t[0].length - x.t[0].length)
  // a capitalised word mid-sentence is a noun, never a verb form (die Frage ≠ fragen); nouns are capitalised
  const nounLike = (j: number) => /^\p{Lu}/u.test(parts[j]) && j > 0 && !/[.!?:–]\s*$/.test(parts[j - 1])
  const fits = (c: Cand, j: number, k: number, exact: boolean) => {
    if (j >= parts.length || owner[j]) return false
    if (c.w.kind === 'noun' && k === 0 && !/^\p{Lu}/u.test(parts[j])) return false
    if (exact || (c.t.length > 1 && k < c.t.length - 1)) return toks[j] === c.t[k]
    return formOf(toks[j], c, k) && !(c.verb && nounLike(j))
  }
  // exact spellings first, so Frage goes to "Frage" before "fragen" can claim it
  for (const exact of [true, false])
    for (const c of cands) {
      for (let i = 0; i < parts.length; i += 2) {
        if (owner[i] || !LETTER.test(parts[i])) continue
        if (!c.t.every((_, k) => fits(c, i + 2 * k, k, exact))) continue
        for (let k = 0; k < c.t.length; k++) owner[i + 2 * k] = c.w
        span[i] = c.t.length
      }
    }
  const out: Piece[] = []
  for (let i = 0; i < parts.length; i++) {
    if (!parts[i]) continue
    const w = i % 2 === 0 ? owner[i] : undefined
    if (w && span[i]) {
      const end = i + 2 * (span[i] - 1)
      out.push({ t: parts.slice(i, end + 1).join(''), w })
      i = end
    } else if (w) continue // inside a multi-word match already emitted
    else out.push({ t: parts[i] })
  }
  return out
}

/** Deck words a dialog uses, in order of first use. */
export function wordsUsed(d: Dialog, words: Word[]): Word[] {
  const seen = new Set<Word>()
  for (const l of d.lines) for (const p of markWords(l.text, words)) if (p.w) seen.add(p.w)
  return [...seen]
}

/** A course's dialogs per deck slug, and audio clip per line (lineKey → src). */
export type DialogSet = { dialogs: Record<string, Dialog[]>; audio: Record<string, string> }
