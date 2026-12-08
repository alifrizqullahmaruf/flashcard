/** Kana decks: the character is the headword, its romaji is the "meaning". */
import type { Category, Word } from '@/lib/de/content'
import { DAKUTEN, GOJUON, YOON, convertRows, flattenRows, type KanaRow } from '../kana'
import { deck } from './make'

// ぢ/づ sound like じ/ず: mark them so a multiple-choice question never has two "ji" options
const RARE: Record<string, string> = { ぢ: 'ji (ぢ, jarang)', づ: 'zu (づ, jarang)', ヂ: 'ji (ヂ, jarang)', ヅ: 'zu (ヅ, jarang)' }

const cards = (...rows: KanaRow[][]): Word[] =>
  rows.flatMap((r) => flattenRows(r)).map(({ kana, romaji }) => ({ de: kana, id: RARE[kana] ?? romaji, kind: 'other', example: '', exampleId: '' }))

const kata = (rows: KanaRow[]) => convertRows(rows, 'katakana')

export const KANA_DECKS: Category[] = [
  deck('hiragana', 'Hiragana dasar', 'ひらがな', cards(GOJUON)),
  deck('hiragana-plus', 'Hiragana: dakuten & yōon', 'がぎぐ・きゃ', cards(DAKUTEN, YOON)),
  deck('katakana', 'Katakana dasar', 'カタカナ', cards(kata(GOJUON))),
  deck('katakana-plus', 'Katakana: dakuten & yōon', 'ガギグ・キャ', cards(kata(DAKUTEN), kata(YOON))),
]
