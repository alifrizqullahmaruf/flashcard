/**
 * Storage keys shared by every course (Klar Deutsch = 'de', Klar English = 'en', Klar Japanese = 'ja').
 *
 * One rule for the client (what gets marked for sync) and the server
 * (lib/actions/klar-sync.actions.ts validates every pushed key with it), so the
 * two can never drift apart again.
 *
 * Keys stay exactly as they were for Klar (`de:srs:a1:familie` …): existing
 * progress on devices and in accounts keeps working.
 */
export const COURSES = ['de', 'en', 'ja'] as const
export type CourseId = (typeof COURSES)[number]

const C = COURSES.join('|')
/** Per-item progress: FSRS cards, grammar cards, topic status, new-per-day, known words, exam results. */
const ITEM = new RegExp(`^(${C}):(srs|gsrs|topic|new|known|exam):[a-z0-9:_-]+$`, 'i')
/** Single documents per course. */
const SINGLE = new RegExp(`^(${C}):(streak|profile|xp)$`)

export const isSyncKey = (k: string) => ITEM.test(k) || SINGLE.test(k)

/** Kind of a synced key, for the merge rules: `ielts:srs:…` → 'srs'. */
export function keyKind(k: string): string | null {
  const m = new RegExp(`^(?:${C}):([a-z]+)`).exec(k)
  return m ? m[1] : null
}

export const key = (course: CourseId, ...parts: string[]) => [course, ...parts].join(':')
