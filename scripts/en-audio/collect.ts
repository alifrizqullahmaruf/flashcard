/**
 * Collects every English text Klar English reads aloud (each word + its example)
 * → scripts/en-audio/texts.json, the input of the audio build:
 *
 *   npx tsx scripts/en-audio/collect.ts
 *   python scripts/de-audio/build.py --course en --voice <en_GB-cori-high.onnx>
 *
 * Voice: Piper "cori" (en_GB, high) — dataset LibriVox, public domain.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { EN_CATEGORIES } from '../../lib/en/content'
import { enAudioKey } from '../../lib/en/speech'

const items = new Map<string, { key: string }>()
const add = (t?: string) => {
  if (!t) return
  const key = enAudioKey(t)
  if (key) items.set(key, { key })
}
for (const cats of Object.values(EN_CATEGORIES)) for (const c of cats) for (const w of c.words) {
  add(w.de)
  add(w.example)
}
const out = [...items.values()]
writeFileSync(join(__dirname, 'texts.json'), JSON.stringify(out, null, 1))
console.log(`${out.length} texts`)
