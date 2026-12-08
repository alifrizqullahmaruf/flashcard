/**
 * Prints, per English dialog, which deck words the highlighter finds, so a dialog can be tuned
 * to use enough of its deck. Run: npx tsx scripts/en-audio/check-dialogs.ts [slug ...]
 */
import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join } from 'node:path'
import { EN_CATEGORIES } from '../../lib/en/content'
import { markWords, wordsUsed, type Dialog } from '../../lib/learn/dialog'

async function main() {
  const only = process.argv.slice(2)
  for (const c of Object.values(EN_CATEGORIES).flat()) {
    if (only.length && !only.includes(c.slug)) continue
    const file = join(__dirname, '..', '..', 'lib', 'en', 'dialogs', `${c.slug}.ts`)
    if (!existsSync(file)) {
      console.log(`${c.slug}: (no file)`)
      continue
    }
    const ds = ((await import(pathToFileURL(file).href)) as { default: Dialog[] }).default
    for (const d of ds) {
      const used = wordsUsed(d, c.words, 'en')
      const bad = d.lines.filter((l) => /[()/\[\]{}<>*_#]|e\.g\./.test(l.text) || !l.id.trim())
      console.log(`${c.slug} · ${d.title}: ${used.length} words, ${d.lines.length} lines${bad.length ? `, ${bad.length} BAD LINES` : ''}`)
      console.log(`   ${used.map((w) => w.de).join(', ')}`)
      if (process.env.SHOW) for (const l of d.lines) console.log('   ' + markWords(l.text, c.words, 'en').map((p) => (p.w ? `[${p.t}]` : p.t)).join(''))
    }
  }
}
main()
