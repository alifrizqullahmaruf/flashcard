/**
 * scripts/pron/raw.json (espeak phonemes) → lib/de/pron.json + lib/en/pron.json:
 * headword → [respelling, IPA], converted by lib/learn/pron.ts.
 *
 *   npx tsx scripts/pron/build.ts
 *
 * espeak is wrong now and then; scripts/pron/overrides.json replaces its phonemes for a
 * headword (same espeak notation, e.g. "das Mädchen": "das mˈɛːtçən"); a "-" forces a
 * syllable break where a compound joins (hˈaʊs-ˌaʊfɡˌɑːbə → HAUS-auf-gaa-be).
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { toPron, type PronEntry, type PronLang } from '../../lib/learn/pron'
import { CATEGORIES } from '../../lib/de/content'
import { EN_CATEGORIES } from '../../lib/en/content'
import { pronunciationKey } from '../../lib/de/speech-texts'

const raw = JSON.parse(readFileSync(join(__dirname, 'raw.json'), 'utf8')) as Record<PronLang, Record<string, string>>
const fix = JSON.parse(readFileSync(join(__dirname, 'overrides.json'), 'utf8')) as Record<PronLang, Record<string, string>>

for (const lang of ['de', 'en'] as const) {
  const out: Record<string, PronEntry> = {}
  const decks = lang === 'de' ? CATEGORIES : EN_CATEGORIES
  const keys = new Set(Object.values(decks).flat().flatMap((c) => c.words.map(pronunciationKey)))
  for (const key of Object.keys(fix[lang])) {
    if (!keys.has(key)) throw new Error(`Override for unknown ${lang} headword: ${key}`)
  }
  for (const key of keys) {
    const ph = fix[lang][key] ?? raw[lang][key]
    if (!ph) throw new Error(`Missing ${lang} pronunciation: ${key}`)
    out[key] = toPron(ph, lang, key)
  }
  writeFileSync(join(__dirname, `../../lib/${lang}/pron.json`), JSON.stringify(out, null, 0).replace(/\],"/g, '],\n"'))
  console.log(`${lang}: ${Object.keys(out).length}`)
}
