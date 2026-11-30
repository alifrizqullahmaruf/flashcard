/**
 * Band estimates for IELTS General Training practice (Klar English).
 *
 * Sources (docs/plans/ielts-roadmap/01-riset-ielts.md §2):
 * - ielts.org "IELTS scoring in detail": anchor points, overall-band rounding with official examples.
 * - IDP "average number of marks" tables for Listening and GT Reading (indicative; varies per test version).
 * Everything here is an ESTIMATE, shown as "perkiraan" in the app, never as an official score.
 */

export const SKILLS = ['listening', 'reading', 'writing', 'speaking'] as const
export type Skill = (typeof SKILLS)[number]
export type Bands = Record<Skill, number>

export const SKILL_LABEL: Record<Skill, string> = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' }

/** [minimum correct out of 40, band], highest first. */
type Table = [number, number][]

/** IDP indicative Listening table. */
export const LISTENING: Table = [
  [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4],
]

/**
 * IDP indicative GT Reading table, with band 7 starting at 35 as on ielts.org
 * (IDP says 34) — the stricter cut-off, so the app never over-promises.
 */
export const READING_GT: Table = [
  [40, 9], [39, 8.5], [37, 8], [36, 7.5], [35, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4],
]

function fromTable(t: Table, raw: number): number {
  const n = Math.max(0, Math.min(40, Math.floor(raw)))
  for (const [min, band] of t) if (n >= min) return band
  // below the published range: rough linear estimate down to band 1, in half bands
  return Math.max(1, Math.floor((t[t.length - 1][1] * n) / t[t.length - 1][0] * 2) / 2)
}

export const listeningBand = (correct: number) => fromTable(LISTENING, correct)
export const readingBandGT = (correct: number) => fromTable(READING_GT, correct)

/** Nearest half band. Averages of half bands are exact in binary, so .25/.75 round up (Math.round(x.5) = up). */
export const roundHalf = (x: number) => Math.round(x * 2) / 2

/** A task/part score: the four criteria are weighted equally. */
export const criteriaBand = (c: number[]) => (c.length ? roundHalf(c.reduce((a, b) => a + b, 0) / c.length) : 0)

/**
 * Writing band: Task 2 counts twice as much as Task 1 (official). The exact formula
 * is not published; (T1 + 2·T2) / 3 rounded to the nearest half band is our estimate.
 */
export const writingBand = (task1: number, task2: number) => roundHalf((task1 + 2 * task2) / 3)

/**
 * Overall band = mean of the four skills, rounded to the nearest half band:
 * .25 → up to .5, .75 → up to the next whole band (ielts.org, with its examples
 * 6.25 → 6.5, 3.875 → 4.0, 6.125 → 6.0).
 */
export const overallBand = (b: Bands) => roundHalf(SKILLS.reduce((s, k) => s + b[k], 0) / 4)

/** How far each skill is from its target (positive = still missing). */
export function gaps(current: Partial<Bands>, target: Bands): Record<Skill, number | null> {
  return Object.fromEntries(SKILLS.map((k) => [k, current[k] == null ? null : Math.max(0, target[k] - current[k]!)])) as Record<Skill, number | null>
}
