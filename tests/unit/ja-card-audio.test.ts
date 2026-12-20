import { statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { jaSpeaker } from '@/components/ja/course'
import manifest from '@/lib/ja/card-audio.json'
import { JA_CATEGORIES, readingOf } from '@/lib/ja/content'
import { sentenceReading } from '@/lib/ja/context'
import { jaAudioKey } from '@/lib/ja/text'

it('ships audio for each Japanese headword, example, and kana reading', () => {
  const entries: Record<string, string> = manifest
  for (const category of Object.values(JA_CATEGORIES).flat()) {
    for (const word of category.words) {
      expect(jaSpeaker.audioFor(word)?.tts, word.de).toBe(entries[jaAudioKey(word.de)])
      for (const [text, reading] of [[word.de, readingOf(word)], [word.example, sentenceReading(word)]]) {
        if (!text) continue
        const clip = entries[jaAudioKey(text)]
        expect(clip, text).toMatch(/^\/audio\/ja\/(cards|dialog)\/[a-f0-9]{16}\.mp3$/)
        expect(entries[jaAudioKey(reading)], reading).toBe(clip)
        expect(jaSpeaker.audioFor(reading)?.tts, reading).toBe(clip)
        expect(jaSpeaker.audioFor(text)?.speech, text).toMatch(/^[ァ-ヺー。、！？\s]+$/)
      }
    }
  }
  for (const src of new Set(Object.values(entries))) {
    expect(statSync(join('public', src)).size, src).toBeGreaterThan(1000)
  }
})

it('uses contextual readings for counters, homographs and particles on device fallback', () => {
  const cases = [
    ['十', 'ジュウ'],
    ['十ぷん まってください。', 'ジュップン マッテクダサイ。'],
    ['妹は 十さい です。', 'イモウトワ ジュッサイ デス。'],
    ['五ふんで おわります。', 'ゴフンデ オワリマス。'],
    ['九', 'キュウ'],
    ['仕事は 九じから です。', 'シゴトワ クジカラ デス。'],
    ['午前 九じに あいましょう。', 'ゴゼン クジニ アイマショウ。'],
    ['いま 何時 ですか。', 'イマ ナンジ デスカ。'],
    ['あした 会社へ 行く。', 'アシタ カイシャエ イク。'],
    ['友だちと 話す。', 'トモダチト ハナス。'],
    ['母は せんせい です。', 'ハハワ センセイ デス。'],
    ['気をつける', 'キオツケル'],
    ['こんにちは', 'コンニチワ'],
    ['こんばんは', 'コンバンワ'],
    ['は', 'ハ'],
    ['へ', 'ヘ'],
    ['を', 'オ'],
  ]
  for (const [text, expected] of cases) expect(jaSpeaker.audioFor(text)?.speech, text).toBe(expected)
})
