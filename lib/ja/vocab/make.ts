/**
 * Deck helpers: Japanese cards in the shared `Word` shape.
 *   de   — plain headword (the progress key and what the voice reads)
 *   ruby — the same headword with furigana markup, 日本[にほん], when it has kanji
 *   id   — Indonesian meaning
 * Klar Japanese cards have no example sentence yet (`example: ''` hides the row).
 */
import type { Category, Word } from '@/lib/de/content'
import { hasKanji, stripMarkup } from '../text'

export function w(ruby: string, meaning: string, kind: Word['kind'] = 'noun', hint?: string): Word {
  const de = stripMarkup(ruby)
  return { de, id: meaning, kind, example: '', exampleId: '', ...(hasKanji(de) && { ruby }), ...(hint && { hint }) }
}

export const deck = (slug: string, title: string, titleJa: string, words: Word[]): Category => ({ slug, title, titleDe: titleJa, words })
