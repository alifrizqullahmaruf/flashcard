/**
 * JFT-Basic simulation, built from Klar Japanese's own decks and grammar practice.
 *
 * Four sections, as in the real test (Japan Foundation):
 *   script        Huruf & Kosakata        — how a kanji word is read, what a word means
 *   conversation  Percakapan & Ekspresi   — fill the blank, pick the right expression for a situation
 *   listening     Mendengar               — hear a word or expression, pick its meaning
 *   reading       Membaca                 — read a sentence (no furigana), pick its meaning
 *
 * Exam mode: no romaji and no furigana anywhere. Results never touch the FSRS schedule.
 * Scores are percentages per section: the official 10–250 conversion is not published.
 */
import type { Word } from '@/lib/de/content'
import type { Exercise } from '@/lib/de/exercises'
import { JA_CATEGORIES, readingOf } from './content'
import { JA_PRACTICE } from './grammar'
import { JA_LEVELS, type JaLevelId } from './levels'
import { hasKanji, romajiOf } from './text'
import { readKey, writeKey } from '@/lib/learn/storage'

export type ExamSection = 'script' | 'conversation' | 'listening' | 'reading'

export const EXAM_SECTIONS: { id: ExamSection; label: string; ja: string; size: number }[] = [
  { id: 'script', label: 'Huruf & Kosakata', ja: '文字と語彙', size: 10 },
  { id: 'conversation', label: 'Percakapan & Ekspresi', ja: '会話と表現', size: 8 },
  { id: 'listening', label: 'Mendengar', ja: '聴解', size: 8 },
  { id: 'reading', label: 'Membaca', ja: '読解', size: 6 },
]
export const EXAM_SECONDS_PER_QUESTION = 45

export type ExamQuestion = {
  qid: string
  section: ExamSection
  /** Instruction in Indonesian. */
  prompt: string
  /** Japanese shown as the question (plain text: no furigana, no romaji). */
  ja: string | null
  /** Indonesian context, e.g. the meaning of a sentence with a blank. */
  text: string | null
  /** Played by the device voice (listening). */
  speak: string | null
  options: string[]
  optionsJa: boolean
  answer: string
  /** Shown on the result screen. */
  reveal: { ja: string; romaji: string | null; meaning: string }
}

type Rng = () => number

function shuffle<T>(arr: T[], rng: Rng): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Correct answer + 3 different distractors, shuffled; null when the pool is too small. */
function options(answer: string, pool: string[], rng: Rng): string[] | null {
  const others = shuffle([...new Set(pool)].filter((x) => x !== answer), rng).slice(0, 3)
  return others.length < 3 ? null : shuffle([answer, ...others], rng)
}

/** Levels up to and including `upTo` (A2.2 = everything). */
export const levelsUpTo = (upTo: JaLevelId) => JA_LEVELS.slice(0, JA_LEVELS.findIndex((l) => l.id === upTo) + 1).map((l) => l.id)

/** Grammar sentence for reading: drop the bracketed readings, fill the blank. */
const plainSentence = (ex: Extract<Exercise, { type: 'mcq' }>) => ex.sentence!.replace(/\([^)]*\)/g, '').replace('___', ex.answer)

export function buildExam(upTo: JaLevelId = 'a22', rng: Rng = Math.random): ExamQuestion[] {
  const levels = levelsUpTo(upTo)
  const words = (lv: JaLevelId) => JA_CATEGORIES[lv].flatMap((c) => c.words)
  const kana = levels.includes('kana') ? words('kana') : []
  const vocab: Word[] = shuffle(
    levels.filter((l) => l !== 'kana').flatMap(words),
    rng,
  )
  const grammar = levels.flatMap((l) => Object.values(JA_PRACTICE[l] ?? {}).flatMap((p) => p.items))
  const blanks = shuffle(grammar.filter((e): e is Extract<Exercise, { type: 'mcq' }> => e.type === 'mcq' && !!e.sentence), rng)
  const situations = shuffle(grammar.filter((e): e is Extract<Exercise, { type: 'mcq' }> => e.type === 'mcq' && !e.sentence), rng)

  const meaningPool = vocab.map((w) => w.id)
  const readingPool = vocab.filter((w) => w.ruby).map(readingOf)
  const reveal = (w: Word) => ({ ja: w.de, romaji: romajiOf(w.ruby ?? w.de), meaning: w.id })

  const out: ExamQuestion[] = []
  const push = (q: Omit<ExamQuestion, 'qid'>) => {
    out.push({ ...q, qid: `q${out.length}` })
    return 1
  }
  const size = (s: ExamSection) => EXAM_SECTIONS.find((x) => x.id === s)!.size
  const used = new Set<string>()

  // ── Huruf & Kosakata: 2 kana, then kanji readings, topped up with meanings ──
  let n = 0
  for (const k of shuffle(kana, rng).slice(0, 2)) {
    const opts = options(k.id, kana.map((x) => x.id), rng)
    if (opts) n += push({ section: 'script', prompt: 'Bagaimana huruf ini dibaca?', ja: k.de, text: null, speak: null, options: opts, optionsJa: false, answer: k.id, reveal: { ja: k.de, romaji: null, meaning: k.id } })
  }
  for (const w of vocab) {
    if (n >= size('script')) break
    if (!hasKanji(w.de)) continue
    const opts = options(readingOf(w), readingPool, rng)
    if (!opts) continue
    used.add(w.de)
    n += push({ section: 'script', prompt: 'Bagaimana kata ini dibaca?', ja: w.de, text: null, speak: null, options: opts, optionsJa: true, answer: readingOf(w), reveal: reveal(w) })
  }
  for (const w of vocab) {
    if (n >= size('script')) break
    if (used.has(w.de)) continue
    const opts = options(w.id, meaningPool, rng)
    if (!opts) continue
    used.add(w.de)
    n += push({ section: 'script', prompt: 'Apa arti kata ini?', ja: w.de, text: null, speak: null, options: opts, optionsJa: false, answer: w.id, reveal: reveal(w) })
  }

  // ── Percakapan & Ekspresi: blanks and situations, alternating ──
  n = 0
  const nSit = Math.min(3, situations.length)
  const nBlank = size('conversation') - nSit
  const conv = [...blanks.slice(0, nBlank), ...situations.slice(0, nSit)]
  for (const ex of shuffle(conv, rng)) {
    const opts = shuffle(ex.options, rng)
    if (ex.sentence) {
      const full = plainSentence(ex)
      push({ section: 'conversation', prompt: 'Pilih yang tepat untuk bagian kosong.', ja: ex.sentence.replace(/\([^)]*\)/g, ''), text: ex.q, speak: null, options: opts, optionsJa: true, answer: ex.answer, reveal: { ja: full, romaji: null, meaning: ex.q } })
    } else {
      push({ section: 'conversation', prompt: ex.q, ja: null, text: null, speak: null, options: opts, optionsJa: true, answer: ex.answer, reveal: { ja: ex.answer, romaji: null, meaning: ex.explain } })
    }
  }

  // ── Mendengar: words not used above ──
  n = 0
  for (const w of vocab) {
    if (n >= size('listening')) break
    if (used.has(w.de)) continue
    const opts = options(w.id, meaningPool, rng)
    if (!opts) continue
    used.add(w.de)
    n += push({ section: 'listening', prompt: 'Dengarkan, lalu pilih artinya.', ja: null, text: null, speak: w.de, options: opts, optionsJa: false, answer: w.id, reveal: reveal(w) })
  }

  // ── Membaca: whole sentences without furigana ──
  n = 0
  const sentencePool = blanks.map((b) => b.q)
  for (const ex of blanks.slice(nBlank)) {
    if (n >= size('reading')) break
    const opts = options(ex.q, sentencePool, rng)
    if (!opts) continue
    n += push({ section: 'reading', prompt: 'Apa arti kalimat ini?', ja: plainSentence(ex), text: null, speak: null, options: opts, optionsJa: false, answer: ex.q, reveal: { ja: plainSentence(ex), romaji: null, meaning: ex.q } })
  }

  return out
}

/* ── results (synced as `ja:exam:jft`, same shape as the other courses' exam results) ── */

export type SectionScore = { correct: number; total: number }
export interface JaSim {
  id: string // ISO timestamp of completion
  level: JaLevelId
  pct: number
  bySection: Record<ExamSection, SectionScore>
}
interface ExamState {
  practice: Record<string, { best: number; at: string }>
  sims: JaSim[] // newest first
}

const KEY = 'ja:exam:jft'

export function getExamResults(): ExamState {
  const s = readKey<ExamState>(KEY, { practice: {}, sims: [] })
  return { practice: s.practice ?? {}, sims: s.sims ?? [] }
}

export function scoreExam(questions: ExamQuestion[], answers: Record<string, string>): { pct: number; bySection: Record<ExamSection, SectionScore> } {
  const bySection = Object.fromEntries(EXAM_SECTIONS.map((s) => [s.id, { correct: 0, total: 0 }])) as Record<ExamSection, SectionScore>
  for (const q of questions) {
    bySection[q.section].total++
    if (answers[q.qid] === q.answer) bySection[q.section].correct++
  }
  const correct = Object.values(bySection).reduce((a, s) => a + s.correct, 0)
  return { pct: questions.length ? Math.round((correct / questions.length) * 100) : 0, bySection }
}

export function recordExam(level: JaLevelId, pct: number, bySection: Record<ExamSection, SectionScore>): JaSim {
  const s = getExamResults()
  const r: JaSim = { id: new Date().toISOString(), level, pct, bySection }
  writeKey(KEY, { ...s, sims: [r, ...s.sims].slice(0, 30) })
  return r
}

/* ── practice per section (same generated bank as the simulation) ── */

/** Questions of one section only — a shorter, untimed practice run. */
export function buildSectionPractice(level: JaLevelId, section: ExamSection, rng: Rng = Math.random): ExamQuestion[] {
  return buildExam(level, rng).filter((q) => q.section === section)
}

export function practiceBest(level: JaLevelId, section: ExamSection) {
  return getExamResults().practice[`${level}:${section}`]
}

export function recordPractice(level: JaLevelId, section: ExamSection, pct: number) {
  const s = getExamResults()
  const key = `${level}:${section}`
  const best = Math.max(s.practice[key]?.best ?? 0, pct)
  writeKey(KEY, { ...s, practice: { ...s.practice, [key]: { best, at: new Date().toISOString() } } })
  return best
}

/** Rough level estimate from a simulation percentage (the official 10–250 conversion is not published). */
export type EstimatedLevel = { id: 'below' | 'a1' | 'a21' | 'a22'; label: string; range: string }

export function estimateLevel(pct: number): EstimatedLevel {
  if (pct >= 80) return { id: 'a22', label: 'A2.2', range: '200–250' }
  if (pct >= 62) return { id: 'a21', label: 'A2.1', range: '175–199' }
  if (pct >= 42) return { id: 'a1', label: 'A1', range: '145–174' }
  return { id: 'below', label: 'di bawah A1', range: '< 145' }
}
