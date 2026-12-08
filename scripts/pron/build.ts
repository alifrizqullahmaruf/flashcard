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

const raw = JSON.parse(readFileSync(join(__dirname, 'raw.json'), 'utf8')) as Record<PronLang, Record<string, string>>
const fix = JSON.parse(readFileSync(join(__dirname, 'overrides.json'), 'utf8')) as Record<PronLang, Record<string, string>>

for (const lang of ['de', 'en'] as const) {
  const out: Record<string, PronEntry> = {}
  for (const [text, ph] of Object.entries(raw[lang])) out[text] = toPron(fix[lang][text] ?? ph, lang, text)
  for (const t of Object.keys(fix[lang])) if (!(t in raw[lang])) console.warn(`override for unknown ${lang} headword: ${t}`)
  writeFileSync(join(__dirname, `../../lib/${lang}/pron.json`), JSON.stringify(out, null, 0).replace(/\],"/g, '],\n"'))
  console.log(`${lang}: ${Object.keys(out).length}`)
}
