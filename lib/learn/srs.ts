/**
 * Spaced repetition (FSRS), daily counters and streaks — the same for every
 * course. Content (which words exist) stays in the course module, e.g. lib/de/progress.ts.
 */
import { createEmptyCard, fsrs, Rating, TypeConvert, type Card as FsrsCard } from 'ts-fsrs'
import { key, type CourseId } from './keys'
import { recordEvent } from './engagement'
import { readKey, today, writeKey } from './storage'

/**
 * enable_short_term: false → no minute-level learning steps.
 * "Lupa" comes back tomorrow, "Hafal" after a few days, then longer and longer.
 */
const scheduler = fsrs({ request_retention: 0.9, enable_short_term: false })

export const MATURE_DAYS = 21 // interval ≥ 21 days = "Hafal permanen"
export const LEECH_LAPSES = 4 // forgotten ≥ 4× = "Kata sulit"

/** Learner's self-grade for a card: Lupa (forgot) · Sulit (remembered with effort) · Hafal (easy recall). */
export type Grade = 'lupa' | 'sulit' | 'hafal'
const RATING: Record<Grade, Rating.Again | Rating.Hard | Rating.Good> = { lupa: Rating.Again, sulit: Rating.Hard, hafal: Rating.Good }

export type CardState = 'baru' | 'belajar' | 'hafal' | 'sulit'
export type SrsMap = Record<string, FsrsCard>
type VocabCard = FsrsCard & { lastGrade?: Grade }

export function stateOf(c: FsrsCard | undefined): CardState {
  if (!c) return 'baru'
  if (c.lapses >= LEECH_LAPSES) return 'sulit'
  if (c.scheduled_days >= MATURE_DAYS) return 'hafal'
  return 'belajar'
}

/* ── vocabulary cards ─────────────────────────────── */

const srsKey = (c: CourseId, level: string, cat: string) => key(c, 'srs', level, cat)
const knownKey = (c: CourseId, level: string, cat: string) => key(c, 'known', level, cat)
const newKey = (c: CourseId, day: string) => key(c, 'new', day)

export function getSrs(c: CourseId, level: string, cat: string): Record<string, VocabCard> {
  const raw = readKey<Record<string, VocabCard>>(srsKey(c, level, cat), {})
  return Object.fromEntries(Object.entries(raw).map(([w, card]) => [w, TypeConvert.card(card) as VocabCard]))
}

function wasEasy(card: VocabCard): boolean {
  if (card.lastGrade !== undefined) return card.lastGrade === 'hafal'
  // Older cards lack the rating. The initial FSRS values can identify a single review.
  if (card.reps !== 1 || !card.last_review) return false
  const easy = scheduler.next(createEmptyCard(card.last_review), card.last_review, Rating.Good).card
  return card.difficulty === easy.difficulty && card.stability === easy.stability
}

export function getEasyWords(c: CourseId, level: string, cat: string): Set<string> {
  return new Set(Object.entries(getSrs(c, level, cat)).filter(([, card]) => wasEasy(card)).map(([word]) => word))
}

export function getKnown(c: CourseId, level: string, cat: string): string[] {
  return readKey<string[]>(knownKey(c, level, cat), [])
}

export function newToday(c: CourseId): number {
  return readKey<number>(newKey(c, today()), 0)
}

/** Record a review. `true`/`false` are kept for older callers (= hafal / lupa). */
export function review(c: CourseId, level: string, cat: string, word: string, grade: Grade | boolean) {
  const g: Grade = grade === true ? 'hafal' : grade === false ? 'lupa' : grade
  const map = getSrs(c, level, cat)
  const isNew = !map[word]
  const card = scheduler.next(map[word] ?? createEmptyCard(), new Date(), RATING[g]).card
  map[word] = { ...card, lastGrade: g }
  writeKey(srsKey(c, level, cat), map)
  if (isNew) writeKey(newKey(c, today()), newToday(c) + 1)

  const known = new Set(getKnown(c, level, cat))
  if (g !== 'lupa') known.add(word)
  else known.delete(word)
  writeKey(knownKey(c, level, cat), [...known])

  recordEvent(c, 'review', { ok: g !== 'lupa' })
  if (isNew) recordEvent(c, 'new')
}

export function dueLabel(ts: number): string {
  const ms = ts - Date.now()
  if (ms <= 0) return 'sekarang'
  const min = Math.round(ms / 60000)
  if (min < 60) return `${min} menit lagi`
  const h = Math.round(min / 60)
  if (h < 24) return `${h} jam lagi`
  const d = Math.round(h / 24)
  return d === 1 ? 'besok' : `${d} hari lagi`
}

/* ── grammar review (FSRS per exercise) ───────────── */

const gsrsKey = (c: CourseId, level: string, topic: string) => key(c, 'gsrs', level, topic)

export function getGsrs(c: CourseId, level: string, topic: string): SrsMap {
  const raw = readKey<Record<string, unknown>>(gsrsKey(c, level, topic), {})
  return Object.fromEntries(Object.entries(raw).map(([i, card]) => [i, TypeConvert.card(card as FsrsCard)]))
}

export function reviewGrammar(c: CourseId, level: string, topic: string, idx: number, good: boolean) {
  const map = getGsrs(c, level, topic)
  map[idx] = scheduler.next(map[idx] ?? createEmptyCard(), new Date(), good ? Rating.Good : Rating.Again).card
  writeKey(gsrsKey(c, level, topic), map)
  recordEvent(c, 'grammar', { ok: good })
}

/* ── streak ───────────────────────────────────────── */

export type Streak = { last: string; count: number; best?: number; shields?: number }

/** Previous local calendar day as yyyy-mm-dd (noon avoids DST edges). */
function dayBefore(t: string, n: number) {
  const d = new Date(`${t}T12:00:00`)
  d.setDate(d.getDate() - n)
  return d.toLocaleDateString('sv')
}

/**
 * Pure streak transition. One shield repairs a single missed day; every 7th
 * consecutive day earns a new shield (max 2). `best` keeps the personal record.
 */
export function nextStreak(s: Streak | null, t: string): Streak {
  if (s?.last === t) return s
  const yesterday = dayBefore(t, 1)
  const twoDays = dayBefore(t, 2)
  const shieldsBefore = s?.shields ?? 0
  const repaired = s?.last === twoDays && shieldsBefore > 0
  const count = s?.last === yesterday || repaired ? (s.count ?? 0) + 1 : 1
  let shields = repaired ? shieldsBefore - 1 : shieldsBefore
  if (count > 0 && count % 7 === 0) shields = Math.min(2, shields + 1)
  return { last: t, count, best: Math.max(s?.best ?? 0, s?.count ?? 0, count), shields }
}

/** Call when a study session is finished. */
export function bumpStreak(c: CourseId) {
  const k = key(c, 'streak')
  const s = readKey<Streak | null>(k, null)
  const next = nextStreak(s, today())
  if (next !== s) writeKey(k, next)
}

export function getStreak(c: CourseId): { count: number; doneToday: boolean; best: number; shields: number } {
  const s = readKey<Streak | null>(key(c, 'streak'), null)
  if (!s) return { count: 0, doneToday: false, best: 0, shields: 0 }
  const y = new Date()
  y.setDate(y.getDate() - 1)
  const alive = s.last === today() || s.last === today(y)
  return { count: alive ? s.count : 0, doneToday: s.last === today(), best: Math.max(s.best ?? 0, s.count), shields: s.shields ?? 0 }
}
