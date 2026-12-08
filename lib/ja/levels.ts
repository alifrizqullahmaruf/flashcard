/**
 * Klar Japanese follows the JFT-Basic levels (Japan Foundation Test for Basic Japanese).
 * From August 2026 one test reports three levels on a 10–250 scale:
 *   A1 = 145–174 · A2.1 = 175–199 · A2.2 = 200–250 (the level SSW / Tokutei Ginou asks for).
 * The Irodori course maps onto them: Starter → A1, Elementary 1 → A2.1, Elementary 1+2 → A2.2.
 * Sources: docs/plans/jft-roadmap/01-riset-jft.md
 */
export type JaLevelId = 'kana' | 'a1' | 'a21' | 'a22'

export type JaLevel = { id: JaLevelId; label: string; score: string; use: string }

export const JA_LEVELS: JaLevel[] = [
  { id: 'kana', label: 'Kana', score: 'fondasi', use: 'Hiragana & katakana: dasar bagian Huruf & Kosakata' },
  { id: 'a1', label: 'A1', score: '145–174', use: 'Setara Irodori Starter: kebutuhan sehari-hari paling dasar' },
  { id: 'a21', label: 'A2.1', score: '175–199', use: 'Setara Irodori Elementary 1: kerja & hidup sehari-hari' },
  { id: 'a22', label: 'A2.2', score: '200–250', use: 'Setara Irodori Elementary 2: syarat visa kerja SSW' },
]

export const jaLevel = (id: string) => JA_LEVELS.find((l) => l.id === id)

/** The passing line Klar Japanese aims for. */
export const TARGET_SCORE = 200
