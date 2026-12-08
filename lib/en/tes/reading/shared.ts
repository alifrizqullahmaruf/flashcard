/** Reading helpers that don't need the content files (used by the validator, scoring and UI). */
import type { Block, RGroup, Section } from './types'

/** Minutes for the whole test (official: 60, transferring answers included). */
export const READING_MINUTES = 60

/** First and last question number of each section. */
export const SECTION_RANGE: Record<1 | 2 | 3, [number, number]> = { 1: [1, 14], 2: [15, 27], 3: [28, 40] }

/** Question numbers a group asks, in order. */
export function groupNumbers(g: RGroup): number[] {
  if (g.kind === 'multi') return [...g.n]
  return g.items.map((x) => x.n)
}

export const blockNumbers = (b: Block) => b.groups.flatMap(groupNumbers)
export const sectionNumbers = (s: Section) => s.blocks.flatMap(blockNumbers)

/** Indonesian label of a question type, for result breakdowns. */
export const READING_LABEL: Record<RGroup['kind'], string> = {
  tfng: 'True/False/Not Given',
  headings: 'Judul paragraf',
  para: 'Informasi di paragraf',
  match: 'Menjodohkan',
  mcq: 'Pilihan ganda',
  multi: 'Pilih dua',
  gap: 'Isian & jawaban singkat',
}

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii']
export const roman = (i: number) => ROMAN[i]
