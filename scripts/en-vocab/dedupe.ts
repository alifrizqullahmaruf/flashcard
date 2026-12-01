/**
 * Resolves words that appear in more than one Klar English deck.
 *
 *   npx tsx scripts/en-vocab/dedupe.ts            → report only
 *   npx tsx scripts/en-vocab/dedupe.ts --apply    → remove the extra entries
 *
 * A word is kept in ONE deck, chosen by:
 *  1. an explicit owner in OWNER (topic judgement), else
 *  2. the deck with the highest priority in PRIORITY (topic decks before the general
 *     verbs / describing / linking decks; within topics, the spec order).
 * Entries are removed line by line (one entry per line, as the decks are written).
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Category } from '../../lib/de/content'
import { HOMOGRAPHS } from './homographs'

const DIR = join(__dirname, '../../lib/en/vocab')

/** Topic decks first (spec order), general decks last: a general deck never wins over a topic deck. */
const PRIORITY = [
  'personal', 'housing', 'repairs', 'transport', 'travel', 'shopping', 'money', 'health', 'leisure', 'community', 'courses', 'food', 'events',
  'time-numbers', 'environment', 'technology', 'jobs', 'interview', 'contracts', 'workplace', 'safety', 'training', 'meetings', 'customers',
  'business', 'letters', 'opinions', 'society', 'linking', 'verbs', 'describing',
]

/** Explicit owners where the spec order would pick the wrong deck. */
const OWNER: Record<string, string> = {
  rubbish: 'community', litter: 'community', recycling: 'community', 'council tax': 'housing', waste: 'environment',
  presentation: 'meetings', absent: 'meetings', attendance: 'meetings',
  'part-time': 'contracts', 'full-time': 'contracts', service: 'customers', branch: 'money', funding: 'business',
  register: 'health', 'waiting list': 'health', volunteer: 'community', charity: 'community',
  complaint: 'customers', complain: 'shopping', refund: 'shopping', receipt: 'shopping',
  temporary: 'describing', crowded: 'describing', nearby: 'describing', safe: 'describing', local: 'describing',
  confirm: 'letters', grateful: 'letters', hesitate: 'letters', recommend: 'customers', propose: 'opinions',
  estimate: 'business', protect: 'safety', unfortunately: 'linking', eventually: 'linking', basically: 'linking',
  improve: 'verbs', contain: 'verbs', fail: 'verbs', complete: 'verbs',
  'call back': 'customers', 'hang up': 'customers', 'hold on': 'customers', voicemail: 'customers', 'get back to': 'customers',
  feedback: 'training', goal: 'training', knowledge: 'training', expertise: 'training', 'hands-on': 'training', competent: 'training',
  'video call': 'meetings', mute: 'meetings', 'call off': 'meetings', decision: 'meetings',
  'part-time': 'jobs', 'full-time': 'jobs', 'fixed-term': 'jobs', permanent: 'jobs', temporary: 'jobs',
}

async function main() {
  const apply = process.argv.includes('--apply')
  const files = readdirSync(DIR).filter((f) => f.endsWith('.ts') && f !== 'index.ts')
  const where = new Map<string, string[]>()
  for (const f of files) {
    const slug = f.replace(/\.ts$/, '')
    const c = ((await import(pathToFileURL(join(DIR, f)).href)) as { default: Category }).default
    for (const w of c.words) {
      const k = w.de.toLowerCase().trim()
      where.set(k, [...(where.get(k) ?? []), slug])
    }
  }
  const rank = (s: string) => (PRIORITY.indexOf(s) < 0 ? 999 : PRIORITY.indexOf(s))
  const remove: Record<string, Set<string>> = {}
  let dupes = 0
  for (const [word, decks] of where) {
    if (decks.length < 2 || HOMOGRAPHS.has(word)) continue
    dupes++
    const owner = OWNER[word] && decks.includes(OWNER[word]) ? OWNER[word] : [...decks].sort((a, b) => rank(a) - rank(b))[0]
    for (const d of decks) if (d !== owner) (remove[d] ??= new Set()).add(word)
    console.log(`${word.padEnd(22)} keep in ${owner.padEnd(12)} remove from ${decks.filter((d) => d !== owner).join(', ')}`)
  }
  console.log(`\n${dupes} duplicated words`)
  if (!apply) return

  let removed = 0
  for (const [deck, words] of Object.entries(remove)) {
    const file = join(DIR, `${deck}.ts`)
    const raw = readFileSync(file, 'utf8')
    const eol = raw.includes('\r\n') ? '\r\n' : '\n'
    const lines = raw.split(/\r?\n/)
    const kept = lines.filter((line) => {
      const m = /^\s*\{\s*de:\s*(['"])(.*?)\1/.exec(line)
      if (m && words.has(m[2].toLowerCase().trim())) {
        removed++
        return false
      }
      return true
    })
    writeFileSync(file, kept.join(eol))
  }
  console.log(`removed ${removed} entries`)
}

void main()
