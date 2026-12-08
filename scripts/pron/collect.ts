/**
 * Collects every word card's headword → scripts/pron/texts.json, the input of the
 * pronunciation build:
 *
 *   npx tsx scripts/pron/collect.ts
 *   python scripts/pron/espeak.py          (raw espeak-ng phonemes → scripts/pron/raw.json)
 *   npx tsx scripts/pron/build.ts          (→ lib/de/pron.json, lib/en/pron.json)
 *
 * German nouns are taken with their article (what the card says aloud: "der Bahnhof").
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { CATEGORIES } from '../../lib/de/content'
import { EN_CATEGORIES } from '../../lib/en/content'
import { audioKey, spoken } from '../../lib/de/speech-texts'
import { enAudioKey } from '../../lib/en/speech'

const de = new Set<string>()
const en = new Set<string>()
for (const cats of Object.values(CATEGORIES)) for (const c of cats) for (const w of c.words) de.add(audioKey(spoken(w)))
for (const cats of Object.values(EN_CATEGORIES)) for (const c of cats) for (const w of c.words) en.add(enAudioKey(w.de))

writeFileSync(join(__dirname, 'texts.json'), JSON.stringify({ de: [...de], en: [...en] }, null, 1))
console.log(`${de.size} German, ${en.size} English`)
