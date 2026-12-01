/**
 * Collects the Listening test recordings (one clip per part, several voices, reading pauses)
 * → scripts/en-audio/listening-texts.json
 * Run:  npx tsx scripts/en-audio/collect-listening.ts
 * Then: python scripts/en-audio/listening.py --voices <dir with en_GB-cori-high.onnx and en_GB-vctk-medium.onnx>
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { LISTENING, partAudioId } from '../../lib/en/tes/listening'

const clips = LISTENING.flatMap((t) =>
  t.parts.map((p) => ({
    id: partAudioId(t.id, p.n),
    lines: p.script.map((l) => ('pause' in l ? { pause: l.pause } : { voice: l.who === 'narrator' ? 'narrator' : p.speakers[l.who].voice, text: l.text })),
  })),
)
writeFileSync(join(__dirname, 'listening-texts.json'), JSON.stringify(clips, null, 1))
console.log(`${clips.length} listening clips`)
