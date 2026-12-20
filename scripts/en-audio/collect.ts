/**
 * Collects every English text Klar English reads aloud (each word + its example,
 * grammar lesson examples, exercise answers and match items)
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
import { EN_GRAMMAR, EN_PRACTICE } from '../../lib/en/grammar'
import { lessonExamples, lessonSpeech, matchSpeakable, pairSpeech, pronunciationKey, solution } from '../../lib/de/speech-texts'

const items = new Map<string, { key: string }>()
const add = (t?: string | null) => {
  if (!t) return
  const key = enAudioKey(t)
  if (key) items.set(key, { key })
}
for (const cats of Object.values(EN_CATEGORIES)) for (const c of cats) for (const w of c.words) {
  add(pronunciationKey(w))
  add(w.example)
}
// grammar (Materi): lesson example lines, the sentence read after each answer, matched items
for (const lv of EN_GRAMMAR) for (const t of lv.topics) if (t.body) for (const [en] of lessonExamples(t.body)) add(lessonSpeech(en))
for (const topics of Object.values(EN_PRACTICE))
  for (const p of Object.values(topics))
    for (const ex of p.items) {
      add(solution(ex))
      if (ex.type === 'match') for (const [l] of ex.pairs) if (matchSpeakable(l)) add(pairSpeech(l))
    }
const out = [...items.values()]
writeFileSync(join(__dirname, 'texts.json'), JSON.stringify(out, null, 1))
console.log(`${out.length} texts`)
