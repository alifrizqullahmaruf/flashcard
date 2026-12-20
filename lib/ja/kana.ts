/**
 * Tabel kana (gojūon + dakuten/handakuten + yōon) untuk KanaChart dan seed deck kana.
 * Hiragana adalah sumber; katakana diturunkan lewat offset Unicode (+0x60).
 */

export type KanaCell = { kana: string; romaji: string } | null

export type KanaRow = { label: string; cells: KanaCell[] }

const c = (kana: string, romaji: string): KanaCell => ({ kana, romaji })

export const GOJUON: KanaRow[] = [
  { label: 'a', cells: [c('あ', 'a'), c('い', 'i'), c('う', 'u'), c('え', 'e'), c('お', 'o')] },
  { label: 'k', cells: [c('か', 'ka'), c('き', 'ki'), c('く', 'ku'), c('け', 'ke'), c('こ', 'ko')] },
  { label: 's', cells: [c('さ', 'sa'), c('し', 'shi'), c('す', 'su'), c('せ', 'se'), c('そ', 'so')] },
  { label: 't', cells: [c('た', 'ta'), c('ち', 'chi'), c('つ', 'tsu'), c('て', 'te'), c('と', 'to')] },
  { label: 'n', cells: [c('な', 'na'), c('に', 'ni'), c('ぬ', 'nu'), c('ね', 'ne'), c('の', 'no')] },
  { label: 'h', cells: [c('は', 'ha'), c('ひ', 'hi'), c('ふ', 'fu'), c('へ', 'he'), c('ほ', 'ho')] },
  { label: 'm', cells: [c('ま', 'ma'), c('み', 'mi'), c('む', 'mu'), c('め', 'me'), c('も', 'mo')] },
  { label: 'y', cells: [c('や', 'ya'), null, c('ゆ', 'yu'), null, c('よ', 'yo')] },
  { label: 'r', cells: [c('ら', 'ra'), c('り', 'ri'), c('る', 'ru'), c('れ', 're'), c('ろ', 'ro')] },
  { label: 'w', cells: [c('わ', 'wa'), null, null, null, c('を', 'wo (o)')] },
  { label: 'n', cells: [c('ん', 'n'), null, null, null, null] },
]

export const DAKUTEN: KanaRow[] = [
  { label: 'g', cells: [c('が', 'ga'), c('ぎ', 'gi'), c('ぐ', 'gu'), c('げ', 'ge'), c('ご', 'go')] },
  { label: 'z', cells: [c('ざ', 'za'), c('じ', 'ji'), c('ず', 'zu'), c('ぜ', 'ze'), c('ぞ', 'zo')] },
  { label: 'd', cells: [c('だ', 'da'), c('ぢ', 'ji'), c('づ', 'zu'), c('で', 'de'), c('ど', 'do')] },
  { label: 'b', cells: [c('ば', 'ba'), c('び', 'bi'), c('ぶ', 'bu'), c('べ', 'be'), c('ぼ', 'bo')] },
  { label: 'p', cells: [c('ぱ', 'pa'), c('ぴ', 'pi'), c('ぷ', 'pu'), c('ぺ', 'pe'), c('ぽ', 'po')] },
]

export const YOON: KanaRow[] = [
  { label: 'ky', cells: [c('きゃ', 'kya'), c('きゅ', 'kyu'), c('きょ', 'kyo')] },
  { label: 'sh', cells: [c('しゃ', 'sha'), c('しゅ', 'shu'), c('しょ', 'sho')] },
  { label: 'ch', cells: [c('ちゃ', 'cha'), c('ちゅ', 'chu'), c('ちょ', 'cho')] },
  { label: 'ny', cells: [c('にゃ', 'nya'), c('にゅ', 'nyu'), c('にょ', 'nyo')] },
  { label: 'hy', cells: [c('ひゃ', 'hya'), c('ひゅ', 'hyu'), c('ひょ', 'hyo')] },
  { label: 'my', cells: [c('みゃ', 'mya'), c('みゅ', 'myu'), c('みょ', 'myo')] },
  { label: 'ry', cells: [c('りゃ', 'rya'), c('りゅ', 'ryu'), c('りょ', 'ryo')] },
  { label: 'gy', cells: [c('ぎゃ', 'gya'), c('ぎゅ', 'gyu'), c('ぎょ', 'gyo')] },
  { label: 'j', cells: [c('じゃ', 'ja'), c('じゅ', 'ju'), c('じょ', 'jo')] },
  { label: 'by', cells: [c('びゃ', 'bya'), c('びゅ', 'byu'), c('びょ', 'byo')] },
  { label: 'py', cells: [c('ぴゃ', 'pya'), c('ぴゅ', 'pyu'), c('ぴょ', 'pyo')] },
]

/** Hiragana → katakana (ぁ-ゖ digeser +0x60). */
export function toKatakanaChars(s: string): string {
  return [...s]
    .map((ch) => {
      const code = ch.charCodeAt(0)
      return code >= 0x3041 && code <= 0x3096 ? String.fromCharCode(code + 0x60) : ch
    })
    .join('')
}

export function convertRows(rows: KanaRow[], script: 'hiragana' | 'katakana'): KanaRow[] {
  if (script === 'hiragana') return rows
  return rows.map((r) => ({
    label: r.label,
    cells: r.cells.map((cell) => (cell ? { kana: toKatakanaChars(cell.kana), romaji: cell.romaji } : null)),
  }))
}

export function flattenRows(rows: KanaRow[]): { kana: string; romaji: string }[] {
  return rows.flatMap((r) => r.cells.filter((x): x is { kana: string; romaji: string } => x !== null))
}
