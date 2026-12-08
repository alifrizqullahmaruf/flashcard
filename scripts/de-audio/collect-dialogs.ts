/**
 * Collects every dialog line (voice + text) → scripts/de-audio/dialog-texts.json
 * Run: npx tsx scripts/de-audio/collect-dialogs.ts
 * Then: python scripts/de-audio/dialog.py --male <thorsten.onnx> --female <kerstin.onnx>
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { DIALOGS } from '../../lib/de/dialogs'
import { lineKey } from '../../lib/learn/dialog'

const lines = new Map<string, { key: string; who: string; text: string }>()
for (const ds of Object.values(DIALOGS))
  for (const d of ds)
    for (const l of d.lines) {
      const voice = d[l.who].voice
      const key = lineKey(voice, l.text)
      lines.set(key, { key, who: voice, text: key.slice(2) })
    }
writeFileSync(join(__dirname, 'dialog-texts.json'), JSON.stringify([...lines.values()], null, 1))
console.log(`${lines.size} dialog lines`)
