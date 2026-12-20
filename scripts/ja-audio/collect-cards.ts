import { forEachCardSpeech } from '../../lib/ja/card-speech'

type CardLine = { key: string; voice: 'f'; source: string; reading: string; speech: string }
const lines = new Map<string, CardLine>()
const aliases: [string, CardLine][] = []

forEachCardSpeech((key, reading, speech) => {
  const expected = speech.replace(/\s+/g, '')
  const previous = lines.get(key)
  if (previous) {
    if (previous.speech.replace(/。$/, '') !== expected.replace(/。$/, '')) throw new Error(`Conflicting readings for ${key}`)
    return
  }

  // Keep sentence punctuation for the voice. One-mora vocabulary (二, 日…)
  // shares its exact sound with the corresponding kana drill.
  const suffix = expected.endsWith('。') ? '。' : ''
  const source = reading.length === 1 || /^[ぁ-ゖァ-ヶ][ゃゅょャュョ]$/.test(key) ? expected : key + suffix
  const line: CardLine = { key, voice: 'f', source, reading: reading + suffix, speech: expected }
  lines.set(key, line)
  if (key !== reading) aliases.push([reading, line])
})

for (const [key, line] of aliases) {
  const other = lines.get(key)
  if (!other) lines.set(key, { ...line, key })
  else if (other.speech !== line.speech) throw new Error(`Conflicting kana alias ${key}`)
}

process.stdout.write(JSON.stringify([...lines.values()]))
