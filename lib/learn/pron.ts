/**
 * Pronunciation of a headword, built from espeak-ng phonemes (scripts/pron):
 *   ipa — tidied IPA, stress mark at the start of the stressed syllable: /ˈbaːnhoːf/
 *   say — a respelling an Indonesian can read aloud, syllables split, stress in capitals:
 *         BAAN-hoof, dii BRÖÖT-chen, rès-te-RONT
 *
 * Respelling conventions (explained to learners in components/learn/Pron.tsx):
 *   doubled vowel = long (aa, ii, uu, oo, éé)       e = e pepet (emas)
 *   é = e in "sate", è = e in "bebek"               ü / ö = i / e with rounded lips
 *   sy = sh, c = ch in "cari", j = j, y = y         kh = German ch after a/o/u (Buch)
 *   ch = German ch after e/i/ü/ä/ö (ich) — no Indonesian letter for it
 *   th / dh = English th (think / this)             v = v (lower lip to upper teeth)
 */

export type PronLang = 'de' | 'en'
/** [respelling, ipa] — kept as a pair so the JSON stays small. */
export type PronEntry = [string, string]

// ── tokenising ──────────────────────────────────────────────────────────

const MULTI = [
  // diphthongs
  'aɪ', 'aʊ', 'ɔʏ', 'ɔø', 'eɪ', 'əʊ', 'ɔɪ', 'ɪə', 'iə', 'eə', 'ʊə',
  // affricates
  'tʃ', 'dʒ', 'ts', 'pf',
]
const NASAL = '̃' // combining tilde: nasal vowel
const VOWEL = /^[aɑɐeɛəɜiɪoɔɒuʊyʏøœæʌᵻẽ]/

type Spelled = { pf: boolean; tsch: boolean }

interface Tok {
  p: string // phoneme, long mark included ("aː")
  v: boolean // vowel / syllable nucleus
  stress: 0 | 1 | 2
  cut?: boolean // a syllable starts here ("-" in scripts/pron/overrides.json: hˈaʊs-aʊfɡˌɑːbə)
}

/**
 * One word's phonemes → tokens. Stress marks attach to the next vowel.
 * In German, pf and tsch are one sound only where the spelling has them (Apfel, Deutsch),
 * not across a word part (ab|fahren, Ent|schuldigung).
 */
function tokens(word: string, lang: PronLang, sp: Spelled): Tok[] {
  const out: Tok[] = []
  let stress: 0 | 1 | 2 = 0
  let cut = false
  let i = 0
  while (i < word.length) {
    const ch = word[i]
    if (ch === 'ˈ' || ch === 'ˌ') {
      stress = ch === 'ˈ' ? 1 : 2
      i++
      continue
    }
    if (ch === '-') {
      cut = true
      i++
      continue
    }
    if (ch === 'ʲ' || ch === '̩' /* syllabic mark */) {
      i++
      continue
    }
    // German "ts" is one sound (Zug), English "ts" is two (cats)
    const ok = (m: string) => (m === 'ts' ? lang === 'de' : m === 'pf' ? lang === 'de' && sp.pf : m === 'tʃ' ? lang === 'en' || sp.tsch : true)
    let p = MULTI.find((m) => word.startsWith(m, i) && ok(m)) ?? ch
    i += p.length
    if (word[i] === NASAL) {
      p += NASAL // nasal vowel (French loans: Restaurant)
      i++
    }
    if (word[i] === 'ː') {
      p += 'ː'
      i++
    }
    const v = VOWEL.test(p)
    out.push({ p, v, stress: v ? stress : 0, ...(cut && { cut }) })
    cut = false
    if (v) stress = 0
  }
  return out
}

// ── syllables ───────────────────────────────────────────────────────────

const OBSTRUENT = ['p', 'b', 't', 'd', 'k', 'ɡ', 'f', 'v', 'θ', 'ʃ']
const LIQUID = ['r', 'ɾ', 'ʁ', 'ɹ', 'l']
const cross = (a: string[], b: string[]) => a.flatMap((x) => b.map((y) => `${x} ${y}`))
/** Consonant clusters that can start a syllable (longest wins): ge-SCHWIS-ter, ri-KWAI-e. */
const ONSETS: Record<PronLang, Set<string>> = {
  de: new Set([
    ...cross(OBSTRUENT, LIQUID),
    ...cross(['ʃ'], ['p', 't', 'v', 'm', 'n']),
    ...cross(['ʃ p', 'ʃ t'], LIQUID),
    'k v', 'ts v', 'ɡ n', 'k n',
  ]),
  en: new Set([
    ...cross(OBSTRUENT, LIQUID),
    ...cross(['s'], ['p', 't', 'k', 'm', 'n', 'l', 'w']),
    ...cross(['s p', 's t', 's k'], ['ɹ', 'l']),
    'k w', 't w', 'd w', 'ɡ w', 's k w',
    ...cross(['p', 'b', 'k', 'ɡ', 'm', 'f', 'v', 'h'], ['j']),
  ]),
}

/** Split a word's tokens into syllables, giving each the longest consonant cluster that can start one. */
function syllables(toks: Tok[], lang: PronLang): Tok[][] {
  const nuclei = toks.flatMap((t, i) => (t.v ? [i] : []))
  if (nuclei.length < 2) return [toks]
  const cuts: number[] = []
  for (let n = 1; n < nuclei.length; n++) {
    const a = nuclei[n - 1]
    const b = nuclei[n]
    const between = b - a - 1
    const forced = toks.slice(a + 1, b + 1).findIndex((t) => t.cut)
    if (forced >= 0) {
      cuts.push(a + 1 + forced)
      continue
    }
    let onset = Math.min(between, 1)
    for (let len = Math.min(between, 3); len >= 2; len--)
      if (ONSETS[lang].has(toks.slice(b - len, b).map((t) => t.p).join(' '))) {
        onset = len
        break
      }
    cuts.push(b - onset)
  }
  const out: Tok[][] = []
  let from = 0
  for (const c of cuts) {
    out.push(toks.slice(from, c))
    from = c
  }
  out.push(toks.slice(from))
  return out
}

// ── respelling ──────────────────────────────────────────────────────────

const SAY_COMMON: Record<string, string> = {
  p: 'p', b: 'b', t: 't', d: 'd', k: 'k', ɡ: 'g', m: 'm', n: 'n', ŋ: 'ng', f: 'f', v: 'v', s: 's', z: 'z',
  h: 'h', l: 'l', j: 'y', w: 'w', ʃ: 'sy', ʒ: 'zy', tʃ: 'c', dʒ: 'j', ts: 'ts', pf: 'pf', x: 'kh', ç: 'ch',
  θ: 'th', ð: 'dh', r: 'r', ɾ: 'r', ʁ: 'r', ɹ: 'r', ʔ: '',
  // vowels
  a: 'a', 'aː': 'aa', ɑ: 'a', 'ɑː': 'aa', ɐ: 'a', æ: 'a', ʌ: 'a',
  e: 'é', 'eː': 'éé', ɛ: 'è', 'ɛː': 'èè', ə: 'e', ɜ: 'a', 'ɜː': 'öö',
  i: 'i', 'iː': 'ii', ɪ: 'i', ᵻ: 'i',
  o: 'o', 'oː': 'oo', ɔ: 'o', 'ɔː': 'oo', ɒ: 'o',
  u: 'u', 'uː': 'uu', ʊ: 'u',
  y: 'ü', 'yː': 'üü', ʏ: 'ü', ø: 'ö', 'øː': 'öö', œ: 'ö', 'œː': 'öö',
  ẽ: 'ang',
  aɪ: 'ai', aʊ: 'au', ɔʏ: 'oi', ɔø: 'oi', ɔɪ: 'oi', eɪ: 'éi', əʊ: 'ou', ɪə: 'ie', iə: 'ie', eə: 'èe', ʊə: 'ue',
}
// German -er / unstressed a sounds like a short "a" (Vater → FAA-ta); English ɐ / ɜ are a schwa
const SAY_EN: Record<string, string> = { ɐ: 'e', ɜ: 'e' }

// German b/d/g/s/v lose their voice before a voiceless consonant (Mädchen → MÈÈT-chen); espeak misses some
const DEVOICE: Record<string, string> = { b: 'p', d: 't', ɡ: 'k', z: 's', v: 'f' }
const VOICELESS = new Set(['p', 't', 'k', 'f', 's', 'ʃ', 'ç', 'x', 'ts', 'tʃ', 'h'])

const isR = (p: string) => p === 'ɾ' || p === 'r' || p === 'ʁ'
const LONG = (p: string) => p.endsWith('ː') || ['aɪ', 'aʊ', 'ɔʏ', 'ɔø'].includes(p)

function sayTok(toks: Tok[], i: number, lang: PronLang): string {
  const t = toks[i]
  if (lang === 'de' && isR(t.p)) {
    // after a long vowel and before a consonant / the end, German r is vocalised: Uhr → UUA, mehr → MÉÉA
    const prev = toks[i - 1]
    const next = toks[i + 1]
    if (prev?.v && LONG(prev.p) && (!next || !next.v)) return 'a'
  }
  if (t.p.includes(NASAL)) return (SAY_COMMON[t.p.replace(NASAL, '')] ?? '') + 'ng'
  if (lang === 'de' && DEVOICE[t.p] && VOICELESS.has(toks[i + 1]?.p)) return SAY_COMMON[DEVOICE[t.p]]
  const s = (lang === 'en' && SAY_EN[t.p]) || SAY_COMMON[t.p]
  return s ?? t.p
}

function sayWord(word: string, lang: PronLang, sp: Spelled): string {
  const toks = tokens(word, lang, sp)
  const syl = syllables(toks, lang)
  let k = 0
  const parts = syl.map((s) => {
    const txt = s.map((_, j) => sayTok(toks, k + j, lang)).join('')
    k += s.length
    // stress in capitals, only when the word has more than one syllable
    return syl.length > 1 && s.some((t) => t.stress === 1) ? txt.toUpperCase() : txt
  })
  return parts.join('-')
}

// ── IPA ─────────────────────────────────────────────────────────────────

/** espeak's symbols → the ones learners' dictionaries use. */
function ipaTok(toks: Tok[], i: number, lang: PronLang): string {
  const p = toks[i].p
  if (lang === 'de') {
    if (isR(p)) {
      const prev = toks[i - 1]
      const next = toks[i + 1]
      if (prev?.v && LONG(prev.p) && (!next || !next.v)) return 'ɐ̯'
      return 'ʁ'
    }
    if (DEVOICE[p] && VOICELESS.has(toks[i + 1]?.p)) return DEVOICE[p]
    const de: Record<string, string> = { ɜ: 'ɐ', 'ɑː': 'aː', ɑ: 'a', ɔø: 'ɔʏ', ts: 't͡s', pf: 'p͡f', tʃ: 't͡ʃ', dʒ: 'd͡ʒ' }
    return de[p] ?? p
  }
  const en: Record<string, string> = { a: 'æ', ɐ: 'ə', ᵻ: 'ɪ', ɹ: 'r', iə: 'ɪə' }
  return en[p] ?? p
}

function ipaWord(word: string, lang: PronLang, sp: Spelled): string {
  const toks = tokens(word, lang, sp)
  const syl = syllables(toks, lang)
  let k = 0
  return syl
    .map((s) => {
      const txt = s.map((_, j) => ipaTok(toks, k + j, lang)).join('')
      k += s.length
      const st = s.find((t) => t.stress)?.stress
      return syl.length > 1 && st ? (st === 1 ? 'ˈ' : 'ˌ') + txt : txt
    })
    .join('')
}

// ── public ──────────────────────────────────────────────────────────────

/** espeak output for a headword → [respelling, ipa]. `text` is the spelling (it decides whether pf / tsch are one sound). */
export function toPron(raw: string, lang: PronLang, text = 'pf tsch'): PronEntry {
  const sp: Spelled = { pf: /pf/i.test(text), tsch: /tsch|dsch/i.test(text) }
  // English loanwords inside German come wrapped in (en)…(de); the phonemes themselves are fine
  const words = raw
    .replace(/\((en|de|fr)\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
  return [words.map((w) => sayWord(w, lang, sp)).join(' '), `/${words.map((w) => ipaWord(w, lang, sp)).join(' ')}/`]
}
