/**
 * Marking typed answers the way IELTS Listening/Reading does (docs/plans/ielts-roadmap/01-riset-ielts.md §3):
 * - spelling must be right; UK and US spelling are both accepted; capital letters don't matter
 * - going over the word limit ("NO MORE THAN TWO WORDS AND/OR A NUMBER") makes the answer wrong
 * - a hyphenated word counts as one word; a number (15, 7.30, 1,500, 15th, £450) counts as the number
 */
import { foldEn } from '@/lib/en/spelling'
import type { WordLimit } from './listening/types'

/** Same text for comparing: lower-case, straight apostrophes, no currency/end punctuation, single spaces, UK spelling. */
export function normAnswer(s: string): string {
  const t = s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/(\d),(\d{3})\b/g, '$1$2') // 1,500 → 1500
    .replace(/[£$€]/g, '')
    .replace(/[.,;!?]+$/g, '') // trailing full stop etc.
    .replace(/\s+/g, ' ')
    .trim()
  return foldEn(t)
}

const isNumberToken = (w: string) => /^[£$€]?\d[\d.,:/]*(st|nd|rd|th|am|pm|%)?$/i.test(w)

/** Words and numbers in an answer, by IELTS counting rules. */
export function countWords(s: string): { words: number; numbers: number } {
  const tokens = s.trim().split(/\s+/).filter(Boolean)
  const numbers = tokens.filter(isNumberToken).length
  return { words: tokens.length - numbers, numbers }
}

export function overLimit(s: string, limit: WordLimit): boolean {
  const { words, numbers } = countWords(s)
  if (!limit.number) return words + numbers > limit.words // "ONE WORD ONLY": a number is a word
  return words > limit.words || numbers > 1 // "… AND/OR A NUMBER": up to n words plus one number
}

export type Mark = 'correct' | 'wrong' | 'over-limit' | 'blank'

export function markGap(typed: string | undefined, accepted: string[], limit: WordLimit): Mark {
  if (!typed || !typed.trim()) return 'blank'
  if (overLimit(typed, limit)) return 'over-limit'
  const t = normAnswer(typed)
  return accepted.some((a) => normAnswer(a) === t) ? 'correct' : 'wrong'
}

/** The limit as printed in the instructions, e.g. "ONE WORD AND/OR A NUMBER". */
export function limitText(l: WordLimit): string {
  const n = ['', 'ONE', 'TWO', 'THREE'][l.words] ?? String(l.words)
  if (l.words === 1) return l.number ? 'ONE WORD AND/OR A NUMBER' : 'ONE WORD ONLY'
  return l.number ? `NO MORE THAN ${n} WORDS AND/OR A NUMBER` : `NO MORE THAN ${n} WORDS`
}
