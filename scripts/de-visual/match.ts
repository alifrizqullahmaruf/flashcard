/**
 * Suggests an emoji for every A1 word, using the German emoji names/keywords
 * from emojibase-data (Unicode CLDR, MIT). Output is a review list, NOT the
 * final mapping — every suggestion is checked by hand before it goes into
 * lib/de/visuals-a1.ts.
 *
 * Run:  npx tsx scripts/de-visual/match.ts
 * Out:  scripts/de-visual/candidates.json  (+ summary on stdout)
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import de from 'emojibase-data/de/data.json'
import en from 'emojibase-data/en/data.json'
import icons from '@iconify-json/fluent-emoji-flat/icons.json'
import { CATEGORIES } from '../../lib/de/content'

type Emo = { emoji: string; hexcode: string; label: string; tags?: string[] }
const EN = new Map((en as Emo[]).map((e) => [e.hexcode, e.label]))
const ICONS = new Set(Object.keys((icons as { icons: Record<string, unknown> }).icons))

/** Iconify name in the Fluent Flat set, derived from the English CLDR label. */
export function iconName(hexcode: string): string | null {
  const label = EN.get(hexcode)
  if (!label) return null
  const slug = label.toLowerCase().replace(/['’]/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return ICONS.has(slug) ? slug : null
}

const isFlag = (hex: string) => /^1F1E[6-9A-F]|^1F1F/.test(hex)
const words = (s: string) => s.toLowerCase().split(/[\s,:;()-]+/).filter(Boolean)

type Cand = { emoji: string; label: string; icon: string | null; score: number }

function candidates(term: string): Cand[] {
  const key = term.toLowerCase()
  const out: Cand[] = []
  for (const e of de as Emo[]) {
    if (isFlag(e.hexcode)) continue
    const label = e.label.toLowerCase()
    const lw = words(label)
    let score = 0
    if (label === key) score = 3
    else if (lw[lw.length - 1] === key) score = 2.5 // "roter apfel" for Apfel
    else if (lw.includes(key)) score = 2
    else if ((e.tags ?? []).some((t) => t.toLowerCase() === key)) score = 1
    if (score) out.push({ emoji: e.emoji, label: e.label, icon: iconName(e.hexcode), score })
  }
  return out.sort((a, b) => b.score - a.score || a.label.length - b.label.length).slice(0, 4)
}

const rows = []
let withHit = 0
for (const cat of CATEGORIES.a1) {
  for (const w of cat.words) {
    const term = w.de.replace(/^sich /, '')
    const c = /\s/.test(term) ? [] : candidates(term)
    if (c.length) withHit++
    rows.push({ cat: cat.slug, de: w.de, id: w.id, kind: w.kind, cands: c })
  }
}
writeFileSync(join(__dirname, 'candidates.json'), JSON.stringify(rows, null, 1))
const strong = rows.filter((r) => r.cands[0]?.score >= 2.5).length
console.log(`${rows.length} words · any suggestion ${withHit} · strong (exact name) ${strong}`)
