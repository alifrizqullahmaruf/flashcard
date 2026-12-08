/**
 * IELTS General Training Reading practice (Klar English, computer-delivered format).
 * The format follows the official test (3 sections, 40 questions, 60 minutes); every text and
 * question here is written by us. Spec: docs/plans/ielts-roadmap/05-spec-reading.md
 *
 * The answer groups `gap`, `mcq`, `multi` and `match` have the same shape as Listening's, so the
 * question UI is shared; Reading adds True/False/Not Given, headings and "which paragraph".
 */
import type { ChoiceItem, GapItem, WordLimit } from '../listening/types'

/**
 * Where an answer is in the text: an exact, case-sensitive substring of one paragraph of the
 * block's passage (the validator checks it). The review highlights it. Omitted only for NOT GIVEN.
 */
export interface Sourced {
  quote?: string
}

export interface Paragraph {
  /** "A", "B" … when questions refer to paragraphs (headings, which paragraph); also used for short texts A–E. */
  label?: string
  /** a small heading printed above the paragraph, e.g. an advert's name or "Opening hours" */
  heading?: string
  text: string
}

export interface Passage {
  title: string
  /** one line under the title, e.g. "Notice for all residents" */
  subtitle?: string
  paragraphs: Paragraph[]
}

export type Tfng = 'TRUE' | 'FALSE' | 'NOT GIVEN'

export type RGroup =
  | {
      kind: 'gap'
      instruction: string // "Complete the sentences below." / "Answer the questions below."
      limit: WordLimit
      title?: string
      /** same line syntax as Listening: `{{n}}` gap, "# " sub-heading, "- " bullet, " | " table row */
      lines: string[]
      items: (GapItem & Sourced)[]
    }
  | {
      kind: 'mcq'
      instruction: string // "Choose the correct letter, A, B, C or D."
      items: (ChoiceItem & Sourced & { options: string[] })[]
    }
  | {
      kind: 'multi'
      instruction: string // "Choose TWO letters, A–E."
      n: [number, number]
      text: string
      options: string[]
      answer: [string, string]
      explain: string
      /** one quote per right answer, same order as `answer` */
      quotes: [string, string]
    }
  | {
      kind: 'match'
      instruction: string // "Look at the following statements and the list of people below. Match each statement with the correct person, A–E."
      prompt?: string // heading of the options box, e.g. "List of people"
      options: string[]
      items: (ChoiceItem & Sourced)[]
    }
  | {
      kind: 'tfng'
      instruction: string // "Do the following statements agree with the information given in the text?"
      items: { n: number; text: string; answer: Tfng; explain: string; quote?: string }[]
    }
  | {
      kind: 'headings'
      instruction: string // "The text has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below."
      /** printed with Roman numerals i, ii, iii … ; more headings than items */
      headings: string[]
      /** `text` is the paragraph, e.g. "Paragraph B"; `answer` is a Roman numeral, e.g. "iv" */
      items: (ChoiceItem & Sourced)[]
    }
  | {
      kind: 'para'
      instruction: string // "Which paragraph contains the following information? Write the correct letter, A–F."
      /** `answer` is a paragraph label of the block's passage */
      items: (ChoiceItem & Sourced)[]
    }

export interface Block {
  passage: Passage
  groups: RGroup[]
}

export interface Section {
  n: 1 | 2 | 3
  /** Indonesian, one sentence: what the texts are, for practice mode */
  context: string
  blocks: Block[]
}

export interface ReadingTest {
  id: string // 's1'
  title: string // 'Set 1'
  sections: [Section, Section, Section]
}

/** A short B1 practice text that trains one question type, with a strategy tip in Indonesian. */
export interface Drill {
  id: string // 'tfng'
  title: string // Indonesian, e.g. "True / False / Not Given"
  /** 3–5 short strategy points in Indonesian */
  tips: string[]
  block: Block
}
