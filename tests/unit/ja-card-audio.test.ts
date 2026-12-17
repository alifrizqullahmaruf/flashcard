import { statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import manifest from '@/lib/ja/card-audio.json'
import { JA_CATEGORIES, readingOf } from '@/lib/ja/content'
import { sentenceReading } from '@/lib/ja/context'
import { jaAudioKey } from '@/lib/ja/text'

it('ships audio for each Japanese headword, example, and kana reading', () => {
  const entries: Record<string, string> = manifest
  for (const category of Object.values(JA_CATEGORIES).flat()) {
    for (const word of category.words) {
      for (const text of [word.de, readingOf(word), word.example, sentenceReading(word)].filter(Boolean)) {
        expect(entries[jaAudioKey(text)], text).toMatch(/^\/audio\/ja\/(cards|dialog)\/[a-f0-9]{16}\.mp3$/)
      }
    }
  }
  for (const src of new Set(Object.values(entries))) {
    expect(statSync(join('public', src)).size, src).toBeGreaterThan(1000)
  }
})
