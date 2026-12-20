import { JA_CATEGORIES, readingOf } from './content'
import { sentenceReading } from './context'
import { toKatakanaChars } from './kana'
import { jaAudioKey, pronouncedKana } from './text'

/** One reading for recording generation and device synthesis, including kana aliases. */
export function forEachCardSpeech(visit: (text: string, reading: string, speech: string) => void) {
  function add(text: string, reading: string) {
    // Katakana prevents isolated は/へ from being read as particles. Keep the
    // phrase boundaries for the device voice, but not in the lookup keys.
    const speech = toKatakanaChars(pronouncedKana(reading)).replace(/ヲ/g, 'オ')
    visit(jaAudioKey(text), jaAudioKey(reading), speech)
  }

  for (const level of ['a1', 'a21', 'a22', 'kana'] as const) {
    for (const category of JA_CATEGORIES[level]) {
      for (const word of category.words) {
        add(word.de, readingOf(word))
        if (word.example) add(word.example, sentenceReading(word))
      }
    }
  }
}
