/**
 * Klar English is organised by CEFR level, like Klar Deutsch (A1–C2), and shows the
 * matching IELTS bands. IELTS' own alignment: B2 ≈ 5.5–6.5, C1 ≈ 7–8; 6.5 is borderline
 * B2/C1 and the mapping is not one-to-one.
 * Sources: https://ielts.org/news-and-insights/everything-you-need-to-know-about-ielts-and-the-cefr
 *          https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-for-teachers/ielts-teachers-guide.pdf
 */
export type EnLevelId = 'b1' | 'b2' | 'c1'

export type EnLevel = { id: EnLevelId; label: string; bands: string; min: number; max: number; use: string }

export const EN_LEVELS: EnLevel[] = [
  { id: 'b1', label: 'B1', bands: '4,0–5,0', min: 4, max: 5, use: 'Fondasi: bahasa sehari-hari & kerja sederhana' },
  { id: 'b2', label: 'B2', bands: '5,5–6,5', min: 5.5, max: 6.5, use: 'Syarat umum kerja (mis. visa kerja UK = B2)' },
  { id: 'c1', label: 'C1', bands: '7,0–8,0', min: 7, max: 8, use: 'Profesi berlisensi (mis. tenaga kesehatan)' },
]

/** CEFR level a band falls in (bands below 4 → B1 as the starting level, above 8 → C1). */
export function levelForBand(band: number): EnLevelId {
  if (band >= 7) return 'c1'
  if (band >= 5.5) return 'b2'
  return 'b1'
}
