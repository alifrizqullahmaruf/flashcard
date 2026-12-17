import { JA_CATEGORIES, readingOf } from '../../lib/ja/content'
import { toKatakanaChars } from '../../lib/ja/kana'
import { jaAudioKey, toSpokenText } from '../../lib/ja/text'

const lines = new Map<string, { key: string; voice: 'f'; speech: string }>()
const aliases: [string, string][] = []

function add(text: string, speech: string) {
  const key = jaAudioKey(text)
  if (key && !lines.has(key)) lines.set(key, { key, voice: 'f', speech })
}

for (const level of ['a1', 'a21', 'a22', 'kana'] as const) {
  for (const category of JA_CATEGORIES[level]) {
    for (const word of category.words) {
      const reading = readingOf(word)
      // Katakana preserves the standalone readings of は and へ (ha and he).
      add(word.de, level === 'kana' ? toKatakanaChars(reading) : reading.replace(/\s+/g, ''))
      aliases.push([jaAudioKey(reading), jaAudioKey(word.de)])
      if (word.example) {
        add(word.example, word.example.replace(/\s+/g, ''))
        if (word.exampleRuby) aliases.push([jaAudioKey(toSpokenText(word.exampleRuby)), jaAudioKey(word.example)])
      }
    }
  }
}

for (const [key, original] of aliases) {
  const line = lines.get(original)
  if (key && line && !lines.has(key)) lines.set(key, { ...line, key })
}

process.stdout.write(JSON.stringify([...lines.values()]))
