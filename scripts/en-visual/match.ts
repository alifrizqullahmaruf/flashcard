/**
 * Suggests an emoji for every Klar English word from the English emoji names/keywords
 * in emojibase-data (Unicode CLDR, MIT). Output is a review list, NOT the final mapping:
 * every pick is checked by hand into scripts/en-visual/picks.ts.
 *
 * Run:  npx tsx scripts/en-visual/match.ts   → scripts/en-visual/candidates.json
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import en from 'emojibase-data/en/data.json'
import icons from '@iconify-json/fluent-emoji-flat/icons.json'
import { EN_CATEGORIES } from '../../lib/en/content'

type Emo = { emoji: string; hexcode: string; label: string; tags?: string[] }
const ICONS = new Set(Object.keys((icons as { icons: Record<string, unknown> }).icons))
const slugify = (label: string) =>
  label.toLowerCase().replace(/['’]/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const isFlag = (hex: string) => /^1F1E[6-9A-F]|^1F1F/.test(hex)
const words = (s: string) => s.toLowerCase().split(/[\s,:;()-]+/).filter(Boolean)
const singular = (w: string) => w.replace(/ies$/, 'y').replace(/(s|es)$/, '')

function candidates(term: string) {
  const key = term.toLowerCase()
  const out: { emoji: string; label: string; icon: boolean; score: number }[] = []
  for (const e of en as Emo[]) {
    if (isFlag(e.hexcode) || !ICONS.has(slugify(e.label))) continue // only emoji we can draw
    const label = e.label.toLowerCase()
    const lw = words(label).map(singular)
    let score = 0
    if (label === key) score = 3
    else if (lw[lw.length - 1] === singular(key)) score = 2.5
    else if (lw.includes(singular(key))) score = 2
    else if ((e.tags ?? []).some((t) => singular(t.toLowerCase()) === singular(key))) score = 1
    if (score) out.push({ emoji: e.emoji, label: e.label, icon: true, score })
  }
  return out.sort((a, b) => b.score - a.score || a.label.length - b.label.length).slice(0, 4)
}

const rows = []
for (const cats of Object.values(EN_CATEGORIES))
  for (const c of cats)
    for (const w of c.words) rows.push({ deck: c.slug, de: w.de, id: w.id, kind: w.kind, cands: /\s/.test(w.de) ? [] : candidates(w.de) })

writeFileSync(join(__dirname, 'candidates.json'), JSON.stringify(rows, null, 1))
console.log(`${rows.length} words · with a suggestion ${rows.filter((r) => r.cands.length).length} · exact ${rows.filter((r) => r.cands[0]?.score >= 2.5).length}`)
