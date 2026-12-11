/**
 * Turns the hand picks (scripts/ja-visual/picks.ts) into the data Klar Japanese uses.
 *
 * Run:  npx tsx scripts/ja-visual/build.ts
 * Out:  lib/ja/visuals.json      — "word|meaning" → { icon } | { number }
 *       lib/ja/visual-icons.json — only the SVG bodies needed (loaded lazily by WordVisual)
 * Exit 1 when a pick names an unknown word or an emoji without a Fluent Flat icon.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import en from 'emojibase-data/en/data.json'
import icons from '@iconify-json/fluent-emoji-flat/icons.json'
import { JA_CATEGORIES } from '../../lib/ja/content'
import { EMOJI, NUMBER } from './picks'

type Emo = { emoji: string; label: string }
const set = icons as { icons: Record<string, { body: string }> }
const strip = (s: string) => s.replace(/\uFE0F/g, '')
const BY_EMOJI = new Map((en as Emo[]).map((e) => [strip(e.emoji), e]))
const slugify = (label: string) =>
  label
    .toLowerCase()
    .replace(/['’]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function iconFor(emoji: string): string | null {
  const e = BY_EMOJI.get(strip(emoji))
  if (!e) return null
  const slug = slugify(e.label)
  return set.icons[slug] ? slug : null
}

type Visual = ({ icon: string } | { number: string }) & { doubt?: true }

const where = new Map<string, string[]>() // word → deck slugs
const meaning = new Map<string, string>() // "deck/word" → "word|meaning"
for (const [level, cats] of Object.entries(JA_CATEGORIES)) {
  if (level === 'kana') continue
  for (const c of cats)
    for (const w of c.words) {
      where.set(w.de, [...(where.get(w.de) ?? []), c.slug])
      meaning.set(`${c.slug}/${w.de}`, `${w.de}|${w.id}`)
    }
}

const resolve = (k: string): string[] => (k.includes('/') && !where.has(k) ? [k] : (where.get(k) ?? []).map((d) => `${d}/${k}`))
const out: Record<string, Visual> = {}
const problems: string[] = []

for (const [k, raw] of Object.entries(EMOJI)) {
  const keys = resolve(k)
  if (!keys.length) problems.push(`not a Klar Japanese word: ${k}`)
  const icon = iconFor(raw.replace(/\?$/, ''))
  if (!icon) problems.push(`no Fluent Flat icon for ${k} ${raw}`)
  else for (const key of keys) if (meaning.has(key)) out[meaning.get(key)!] = { icon }
}
for (const [k, number] of Object.entries(NUMBER)) {
  const keys = resolve(k)
  if (!keys.length) problems.push(`not a Klar Japanese number: ${k}`)
  for (const key of keys) if (meaning.has(key)) out[meaning.get(key)!] = { number }
}

writeFileSync(join(__dirname, '../../lib/ja/visuals.json'), JSON.stringify(out, null, 1) + '\n')
const used = [...new Set(Object.values(out).flatMap((v) => ('icon' in v ? [v.icon] : [])))].sort()
writeFileSync(join(__dirname, '../../lib/ja/visual-icons.json'), JSON.stringify(Object.fromEntries(used.map((k) => [k, set.icons[k].body]))))

const total = [...meaning.keys()].length
const n = Object.keys(out).length
console.log(`${n}/${total} cards have a picture (${Math.round((n / total) * 100)}%) · ${used.length} icons`)
if (problems.length) {
  console.log(problems.join('\n'))
  process.exit(1)
}
