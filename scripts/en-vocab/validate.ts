/**
 * Structural checks for Klar English decks (docs/plans/ielts-roadmap/02-spec-kosakata.md).
 *
 * Run:  npx tsx scripts/en-vocab/validate.ts [slug …]      (default: every deck)
 * Exit code 1 on any ERROR, so it can gate commits. WARN = worth a look.
 */
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Category, Word } from '../../lib/de/content'
import { WORDLIST } from '../../lib/en/wordlist'
import { toUK } from '../../lib/en/spelling'
import { HOMOGRAPHS } from './homographs'

const DIR = join(__dirname, '../../lib/en/vocab')
const KINDS = new Set(['noun', 'verb', 'adj', 'num', 'other'])
// the lists use US spelling (organize); decks use UK (organise) — compare both in UK form
const LISTED = new Set(WORDLIST.map((w) => toUK(w.w)))
// common US spellings that should be UK in `de`/`example` (US forms belong in the hint)
const US = /\b(color|center|apartment|organize|organization|realize|apologize|favorite|traveled|traveling|canceled|canceling|program(?!me)|license(?=\s+(?:is|was))|neighbor|behavior|analyze|catalog|check(?=\s+for\s+\$))\b/i

type Issue = { level: 'ERROR' | 'WARN'; deck: string; word: string; msg: string }
const issues: Issue[] = []
const say = (level: Issue['level'], deck: string, word: string, msg: string) => issues.push({ level, deck, word, msg })

/** Does the example contain the word or an inflected form of it? (each word of a phrase checked by its stem) */
function containsWord(w: Word): boolean {
  const ex = w.example.toLowerCase()
  const parts = w.de.toLowerCase().replace(/[()]/g, '').split(/\s+/).filter((p) => p.length > 2 && !['the', 'and', 'for', 'sth', 'someone', 'something'].includes(p))
  const forms = (w.forms ?? '').toLowerCase().split(/[·,/]/).map((s) => s.trim()).filter(Boolean)
  if (forms.some((f) => ex.includes(f))) return true
  if (!parts.length) return ex.includes(w.de.toLowerCase())
  return parts.every((p) => {
    const stem = p.length > 4 ? p.replace(/(e|y|ies|es|s)$/, '') : p
    return ex.includes(stem)
  })
}

async function main() {
  const only = new Set(process.argv.slice(2))
  const files = readdirSync(DIR).filter((f) => f.endsWith('.ts') && f !== 'index.ts')
  const seen = new Map<string, string>()
  let words = 0
  for (const f of files) {
    const slug = f.replace(/\.ts$/, '')
    if (only.size && !only.has(slug)) continue
    const mod = (await import(pathToFileURL(join(DIR, f)).href)) as { default: Category }
    const c = mod.default
    if (!c || !Array.isArray(c.words)) {
      say('ERROR', slug, '-', 'no default export Category')
      continue
    }
    if (c.slug !== slug) say('ERROR', slug, '-', `slug "${c.slug}" ≠ file name`)
    if (!c.title || !c.titleDe) say('ERROR', slug, '-', 'title/titleDe missing')
    if (c.words.length < 60) say('WARN', slug, '-', `only ${c.words.length} words (target ±100)`)
    const inDeck = new Set<string>()
    for (const w of c.words) {
      words++
      const k = w.de?.toLowerCase().trim()
      for (const field of ['de', 'id', 'kind', 'example', 'exampleId'] as const) if (!w[field]) say('ERROR', slug, w.de ?? '?', `${field} empty`)
      if (!k) continue
      if (!KINDS.has(w.kind)) say('ERROR', slug, w.de, `kind "${w.kind}"`)
      if (w.gender) say('ERROR', slug, w.de, 'English words have no gender')
      if (w.forms && w.kind !== 'verb') say('WARN', slug, w.de, 'forms on a non-verb')
      if (w.forms && !/^[a-z' -]+ · [a-z' -]+$/i.test(w.forms)) say('ERROR', slug, w.de, `forms "${w.forms}" must be "past · past participle"`)
      if (inDeck.has(k)) say('ERROR', slug, w.de, 'duplicate in deck')
      inDeck.add(k)
      if (seen.has(k) && !HOMOGRAPHS.has(k)) say('ERROR', slug, w.de, `duplicate (also in ${seen.get(k)})`)
      else seen.set(k, slug)
      if (w.example && !/[.!?]["”’)]?$/.test(w.example.trim())) say('ERROR', slug, w.de, 'example must end with . ! or ?')
      if (w.example && w.example.split(/\s+/).length > 20) say('WARN', slug, w.de, 'example longer than 20 words')
      if (w.example && !containsWord(w)) say('WARN', slug, w.de, 'example may not contain the word')
      if (US.test(w.de) || (w.example && US.test(w.example))) say('WARN', slug, w.de, 'US spelling? (UK in word/example, US in hint)')
      if (w.de !== w.de.trim() || /\s{2,}/.test(w.de)) say('ERROR', slug, w.de, 'stray spaces')
      if (!/\s/.test(k) && !LISTED.has(k)) say('WARN', slug, w.de, 'not in NGSL/BSL/NGSL-Spoken (fine if essential for the topic)')
    }
  }
  const order = { ERROR: 0, WARN: 1 }
  for (const i of issues.sort((a, b) => order[a.level] - order[b.level] || a.deck.localeCompare(b.deck))) console.log(`${i.level.padEnd(5)} ${i.deck.padEnd(14)} ${i.word.padEnd(22)} ${i.msg}`)
  const errors = issues.filter((i) => i.level === 'ERROR').length
  console.log(`\n${words} words · ${errors} ERROR · ${issues.length - errors} WARN`)
  if (errors) process.exit(1)
}

void main()
