/**
 * Turns the hand picks (picks.ts) into the data the app uses, and a review page.
 *
 * Run:  npx tsx scripts/de-visual/build.ts [reviewHtmlPath]
 * Out:  lib/de/visuals-a1.json  — word → { icon } | { color } | { number }, `doubt` for "?" picks
 *       reviewHtmlPath (optional) — every A1 word with its picture, for a manual check
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import de from 'emojibase-data/de/data.json'
import en from 'emojibase-data/en/data.json'
import icons from '@iconify-json/fluent-emoji-flat/icons.json'
import { CATEGORIES } from '../../lib/de/content'
import { COLOR, EMOJI, NUMBER } from './picks'

type Emo = { emoji: string; hexcode: string; label: string }
const set = icons as { icons: Record<string, { body: string }>; width?: number; height?: number }
const strip = (s: string) => s.replace(/️/g, '')
const BY_EMOJI = new Map((en as Emo[]).map((e) => [strip(e.emoji), e]))
const DE_LABEL = new Map((de as Emo[]).map((e) => [e.hexcode, e.label]))

/** Iconify name from an English CLDR label: "women’s room" → "womens-room". */
const slugify = (label: string) =>
  label.toLowerCase().replace(/['’]/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function iconFor(emoji: string): string | null {
  const e = BY_EMOJI.get(strip(emoji))
  if (!e) return null
  const slug = slugify(e.label)
  if (set.icons[slug]) return slug
  // flags are named by country, e.g. "flag-germany"
  const flag = `flag-${slug.replace(/^flag-/, '')}`
  return set.icons[flag] ? flag : null
}

export type Visual = ({ icon: string } | { color: string } | { number: string }) & { doubt?: true }

const words = new Set(CATEGORIES.a1.flatMap((c) => c.words.map((w) => w.de)))
const out: Record<string, Visual> = {}
const problems: string[] = []

for (const [w, raw] of Object.entries(EMOJI)) {
  if (!words.has(w)) problems.push(`not an A1 word: ${w}`)
  const doubt = raw.endsWith('?')
  const icon = iconFor(raw.replace(/\?$/, ''))
  if (!icon) problems.push(`no Fluent icon for ${w} ${raw}`)
  else out[w] = doubt ? { icon, doubt } : { icon }
}
for (const [w, color] of Object.entries(COLOR)) {
  if (words.has(w)) out[w] = { color }
  else problems.push(`not an A1 word: ${w}`)
}
for (const [w, number] of Object.entries(NUMBER)) {
  if (words.has(w)) out[w] = { number }
  else problems.push(`not an A1 word: ${w}`)
}

writeFileSync(join(__dirname, '../../lib/de/visuals-a1.json'), JSON.stringify(out, null, 1) + '\n')
// only the SVG bodies the app needs (the full set is several MB); loaded lazily by WordVisual
const used = [...new Set(Object.values(out).flatMap((v) => ('icon' in v ? [v.icon] : [])))].sort()
writeFileSync(join(__dirname, '../../lib/de/visual-icons.json'), JSON.stringify(Object.fromEntries(used.map((k) => [k, set.icons[k].body]))))

const total = words.size
const n = Object.keys(out).length
console.log(`${n}/${total} words have a picture (${Math.round((n / total) * 100)}%) · ${Object.values(out).filter((v) => v.doubt).length} marked "?"`)
for (const c of CATEGORIES.a1) {
  const k = c.words.filter((w) => out[w.de]).length
  process.stdout.write(`${c.slug} ${k}/${c.words.length}  `)
}
console.log()
if (problems.length) {
  console.log(problems.join('\n'))
  process.exit(1)
}

// ---- review page -----------------------------------------------------------
const reviewPath = process.argv[2]
if (reviewPath) {
  const W = set.width ?? 32
  const H = set.height ?? 32
  const svg = (name: string) => `<svg viewBox="0 0 ${W} ${H}" width="44" height="44">${set.icons[name].body}</svg>`
  const pic = (v: Visual) =>
    'icon' in v
      ? svg(v.icon)
      : 'color' in v
        ? `<span class="sw" style="background:${v.color}"></span>`
        : `<span class="num">${v.number}</span>`
  const sections = CATEGORIES.a1
    .map((c) => {
      const cells = c.words
        .filter((w) => out[w.de])
        .map((w) => {
          const v = out[w.de]
          const art = w.gender ? `${w.plural === 'Pl.' ? 'die' : w.gender} ` : ''
          return `<div class="c${v.doubt ? ' doubt' : ''}">${pic(v)}<b>${art}${w.de}</b><i>${w.id}</i></div>`
        })
        .join('')
      const none = c.words.filter((w) => !out[w.de]).map((w) => w.de)
      const k = c.words.length - none.length
      const rest = none.length ? `<p class="rest">Tanpa gambar: ${none.join(', ')}</p>` : ''
      return `<h3>${c.title} <small>${c.titleDe} · ${k}/${c.words.length}</small></h3>${k ? `<div class="g">${cells}</div>` : ''}${rest}`
    })
    .join('')
  void DE_LABEL
  writeFileSync(
    reviewPath,
    `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0}h3{margin:18px 0 8px;font-size:15px}h3 small{font-weight:400;color:var(--muted-foreground)}
.legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--muted-foreground)}
.legend span{display:inline-flex;align-items:center;gap:6px}.k{width:12px;height:12px;border-radius:3px;display:inline-block}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:6px}
.c{background:var(--card);border:1.5px solid transparent;border-radius:10px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center}
.c b{font-size:12px;font-weight:600;line-height:1.2}.c i{font-size:11px;font-style:normal;color:var(--muted-foreground);line-height:1.2}
.c.none{opacity:.45}.c.doubt{border-color:var(--warning)}
.ph{height:44px;display:grid;place-items:center;color:var(--muted-foreground)}
.sw{width:40px;height:40px;border-radius:10px;border:1px solid var(--border);display:block;margin:2px}
.rest{font-size:12px;color:var(--muted-foreground);margin:6px 0 0;line-height:1.5}.num{height:44px;display:grid;place-items:center;font-size:20px;font-weight:700}
</style></head><body>
<div class="legend"><span><i class="k" style="border:1.5px solid var(--warning)"></i>ditandai "?" — tolong cek</span><span><i class="k" style="background:var(--card);opacity:.45"></i>daftar "Tanpa gambar" = disengaja</span><span>${n}/${total} kata bergambar</span></div>
${sections}</body></html>`,
  )
  console.log('review page →', reviewPath)
}
