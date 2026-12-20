/**
 * Collects every German string the app reads aloud → scripts/de-audio/texts.json
 * Run: npx tsx scripts/de-audio/collect.ts
 * Then: python scripts/de-audio/build.py --voice path/to/de_DE-thorsten-high.onnx
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CATEGORIES, LEVELS } from '../../lib/de/content'
import { PRACTICE } from '../../lib/de/exercises'
import { audioKey, lessonExamples, lessonSpeech, matchSpeakable, pairSpeech, pronunciationKey, solution } from '../../lib/de/speech-texts'

const items = new Set<string>()
const add = (text: string | null) => {
  if (text) items.add(audioKey(text))
}

for (const cats of Object.values(CATEGORIES)) {
  for (const c of cats) {
    for (const w of c.words) {
      add(pronunciationKey(w))
      add(w.example)
    }
  }
}
for (const lv of LEVELS) for (const t of lv.topics) if (t.body) for (const [de] of lessonExamples(t.body)) add(lessonSpeech(de))
for (const topics of Object.values(PRACTICE)) {
  for (const p of Object.values(topics)) {
    for (const ex of p.items) {
      add(solution(ex))
      if (ex.type === 'match') for (const [l] of ex.pairs) if (matchSpeakable(l)) add(pairSpeech(l))
    }
  }
}

const out = [...items].map((key) => ({ key }))
writeFileSync(join(__dirname, 'texts.json'), JSON.stringify(out, null, 1))
console.log(`${out.length} texts`)
