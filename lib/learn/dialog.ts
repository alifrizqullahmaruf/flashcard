/**
 * Short everyday conversations per vocabulary deck ("Dialog" tab on a deck page), so a
 * learner sees the deck's words used in a real exchange. Content: lib/<course>/dialogs/.
 * Audio: one clip per line, voiced by the speaker's voice (scripts/de-audio/dialog.py,
 * scripts/en-audio/dialog.py).
 */
import type { Word } from '@/lib/de/content'
import { fold } from '@/lib/de/context'

export type Voice = 'm' | 'f'
export type Speaker = { name: string; voice: Voice }
export type DialogLine = { who: 'a' | 'b'; text: string; id: string; romaji?: string; speech?: string }
export type Dialog = {
  title: string // Indonesian, e.g. "Kenalan di kelas"
  scene: string // one Indonesian sentence: where, who
  a: Speaker
  b: Speaker
  lines: DialogLine[]
}

/** Language of the dialog text: decides how inflected forms are recognised. */
export type DialogLang = 'de' | 'en' | 'ja'

/** Audio manifest key of a line: voice + whitespace-normalised text. */
export const lineKey = (voice: Voice, text: string) => `${voice}|${text.trim().replace(/\s+/g, ' ')}`

export type Piece = { t: string; w?: Word }

const LETTER = /[\p{L}\p{N}ßäöüÄÖÜ'’-]/u

/** One deck word as folded tokens; nouns lose nothing (the article is not part of `de`). */
const wordTokens = (w: Word) => fold(w.de.replace(/[?!.,]/g, '')).split(/\s+/).filter(Boolean)

/** German irregular verb forms from `forms` ("er spricht · hat gesprochen" → spricht, gesprochen). */
const deVerbForms = (w: Word) =>
  w.kind === 'verb' && w.forms && !/\s/.test(w.de)
    ? w.forms.split('·').map((p) => fold(p.trim().split(/\s+/).pop() ?? '')).filter((f) => f.length > 3 && f !== fold(w.de))
    : []

/** English past forms from `forms` ("ran · run", "took over · taken over"), whole phrase each. */
const enVerbForms = (w: Word) =>
  w.kind === 'verb' && w.forms
    ? w.forms
        .split('·')
        .map((p) => fold(p.trim()).split(/\s+/).filter(Boolean))
        .filter((t) => t.length && t.join(' ') !== wordTokens(w).join(' ') && !(t.length === 1 && t[0].length < 3))
    : []

/** German noun plural from `plural` ("die Städte" → staedte), which inflection alone can't reach. */
const pluralForm = (w: Word) => {
  const p = w.kind === 'noun' && w.plural?.startsWith('die ') ? fold(w.plural.slice(4).trim()) : ''
  return p && !/\s/.test(p) && p !== fold(w.de) ? [p] : []
}

// German endings a form may add to its stem (Kind-er, wohn-e, alt-en, komm-st, arbeit-et …)
const ENDINGS = new Set(['', 'e', 'en', 'n', 'er', 'ern', 'es', 's', 'st', 'est', 't', 'et', 'te', 'ten', 'em', 'nen'])

const VOWEL = /[aeiou]/

/** Regular English forms of a folded lemma: books, booked, booking, cities, stopped, making, bigger … */
export function enForms(lemma: string): Set<string> {
  const out = new Set([lemma, `${lemma}s`, `${lemma}es`, `${lemma}ed`, `${lemma}ing`, `${lemma}er`, `${lemma}est`])
  if (lemma.endsWith('e')) {
    const stem = lemma.slice(0, -1)
    for (const end of ['d', 'r', 'st']) out.add(lemma + end)
    if (!lemma.endsWith('ee')) out.add(`${stem}ing`)
  }
  if (/[^aeiou]y$/.test(lemma)) {
    const stem = lemma.slice(0, -1)
    for (const end of ['ies', 'ied', 'ier', 'iest', 'ily']) out.add(stem + end)
  }
  // stop → stopped, plan → planning, big → bigger (short consonant-vowel-consonant endings)
  if (/[^aeiou][aeiou][bdgklmnprt]$/.test(lemma) && (lemma.match(new RegExp(VOWEL, 'g')) ?? []).length === 1) {
    const last = lemma.slice(-1)
    for (const end of ['ed', 'ing', 'er', 'est']) out.add(lemma + last + end)
  }
  // British spelling doubles a final l after one vowel: travelled, cancelling
  if (/[^aeiou][aeiou]l$/.test(lemma)) for (const end of ['ed', 'ing', 'er']) out.add(`${lemma}l${end}`)
  if (/(?:f|fe)$/.test(lemma)) out.add(lemma.replace(/fe?$/, 'ves')) // shelf → shelves, knife → knives
  return out
}

type Cand = { w: Word; t: string[]; verb: boolean }

/** Does a folded token count as a form of the folded lemma? */
function formOf(tok: string, c: Cand, k: number, lang: DialogLang) {
  const lemma = c.t[k]
  if (tok === lemma) return true
  // short words only as written: Ei ≠ ein, da ≠ das, ihn ≠ Ihnen, an ≠ and
  if (lemma.length <= 2 || (lemma.length <= 3 && (c.w.kind === 'other' || c.w.kind === 'num'))) return false
  if (lang === 'en') return enForms(lemma).has(tok)
  // German verbs inflect from their stem (wohn-)
  const stem = c.verb && lemma.length > 3 ? lemma.replace(/(en|n|t)$/, '') : lemma
  return tok.startsWith(stem) && ENDINGS.has(tok.slice(stem.length))
}

/** English: one apostrophe, so a deck entry typed "it's" matches dialog text "it’s". */
const apos = (s: string) => s.replace(/'/g, '’')

/** Folded token used for matching. */
const tokenOf = (p: string, lang: DialogLang) => (lang === 'en' ? apos(fold(p)) : fold(p))

/** English possessive drops its ’s for inflection (the manager’s → manager); exact matches use the whole token (it’s). */
const baseOf = (tok: string) => tok.replace(/’s$/, '').replace(/’$/, '')

/**
 * Split a line into pieces, tagging the ones that are (forms of) deck words, so the UI can
 * highlight them. Multi-word entries (Guten Tag, book a table) match as a whole; longer entries win.
 */
export function markWords(text: string, words: Word[], lang: DialogLang = 'de'): Piece[] {
  if (lang === 'ja') return markJa(text, words)
  const de = lang === 'de'
  const parts = text.split(/([^\p{L}\p{N}ßäöüÄÖÜ'’-]+)/u) // words at even indexes, separators at odd
  const toks = parts.map((p, i) => (i % 2 === 0 ? tokenOf(p, lang) : ''))
  const owner: (Word | undefined)[] = []
  const span: number[] = [] // how many word parts the match covers (from its first part)
  const cands: Cand[] = words
    .flatMap((w) =>
      de
        ? [
            { w, t: wordTokens(w), verb: w.kind === 'verb' },
            ...deVerbForms(w).map((f) => ({ w, t: [f], verb: true })),
            ...pluralForm(w).map((f) => ({ w, t: [f], verb: false })),
          ]
        : [{ w, t: wordTokens(w), verb: w.kind === 'verb' }, ...enVerbForms(w).map((t) => ({ w, t, verb: true }))].map((c) => ({ ...c, t: c.t.map(apos) })),
    )
    .filter((c) => c.t.length && c.t.every((t) => LETTER.test(t)))
    .sort((x, y) => y.t.length - x.t.length || y.t[0].length - x.t[0].length)
  // German: a capitalised word mid-sentence is a noun, never a verb form (die Frage ≠ fragen)
  const nounLike = (j: number) => de && /^\p{Lu}/u.test(parts[j]) && j > 0 && !/[.!?:–]\s*$/.test(parts[j - 1])
  const fits = (c: Cand, j: number, k: number, exact: boolean) => {
    if (j >= parts.length || owner[j]) return false
    if (de && c.w.kind === 'noun' && k === 0 && !/^\p{Lu}/u.test(parts[j])) return false
    if (exact) return toks[j] === c.t[k] || (!de && baseOf(toks[j]) === c.t[k])
    // German phrases inflect only their last part; English ones any part (booked a table, splits the bill)
    if (de && c.t.length > 1 && k < c.t.length - 1) return toks[j] === c.t[k]
    return formOf(de ? toks[j] : baseOf(toks[j]), c, k, lang) && !(c.verb && nounLike(j))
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

// ── Japanese: no spaces, so match each deck word's kana reading as a substring ──
const JA_FURIGANA = /([㐀-䶿一-鿿豈-﫿々〆ヶ]+)\[([^\]]+)\]/g
const jaReading = (w: Word) => (w.ruby ?? w.de).replace(JA_FURIGANA, '$2')

/**
 * Japanese lines are written in kana. Longest readings win, so お願いします beats はい inside it.
 * Readings shorter than two kana are not highlighted: a lone め or て would match inside unrelated words.
 */
function markJa(text: string, words: Word[]): Piece[] {
  const cands = words
    .map((w) => ({ w, t: jaReading(w) }))
    .filter((c) => c.t.length >= 2)
    .sort((a, b) => b.t.length - a.t.length)
  const pieces: Piece[] = []
  let plain = ''
  let i = 0
  while (i < text.length) {
    const hit = cands.find((c) => text.startsWith(c.t, i))
    if (hit) {
      if (plain) {
        pieces.push({ t: plain })
        plain = ''
      }
      pieces.push({ t: hit.t, w: hit.w })
      i += hit.t.length
    } else {
      plain += text[i]
      i++
    }
  }
  if (plain) pieces.push({ t: plain })
  return pieces
}

/** Deck words a dialog uses, in order of first use. */
export function wordsUsed(d: Dialog, words: Word[], lang: DialogLang = 'de'): Word[] {
  const seen = new Set<Word>()
  for (const l of d.lines) for (const p of markWords(l.text, words, lang)) if (p.w) seen.add(p.w)
  return [...seen]
}

/** A course's dialogs per deck slug, and audio clip per line (lineKey → src). */
export type DialogSet = { dialogs: Record<string, Dialog[]>; audio: Record<string, string> }
