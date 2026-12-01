/**
 * IELTS Listening practice tests (Klar English, computer-delivered format).
 * The format follows the official test (4 parts × 10 questions, heard once);
 * every script and question here is written by us. Spec: docs/plans/ielts-roadmap/04-spec-listening.md
 */

/** Built voices (scripts/en-audio/listening.py): narrator + 2 women + 2 men, all British. */
export type VoiceId = 'narrator' | 'f1' | 'f2' | 'm1' | 'm2'

export interface Speaker {
  /** Name shown in the transcript, e.g. "Receptionist", "Daniel". */
  name: string
  voice: VoiceId
}

/** One spoken line, or a silent pause (reading time) in the recording. */
export type ScriptLine =
  | {
      who: string // key in Part.speakers, or 'narrator'
      text: string
      /** Question numbers whose answer is in this line (shown in review, used to jump the audio). */
      q?: number[]
    }
  | { pause: number } // seconds

/** "ONE WORD AND/OR A NUMBER" → { words: 1, number: true } */
export interface WordLimit {
  words: number
  number: boolean
}

export interface GapItem {
  n: number
  /** Every accepted spelling/form (UK and US spelling are folded automatically; case is ignored). */
  answer: string[]
  explain: string
}

export interface ChoiceItem {
  n: number
  /** Question text (mcq) or the thing to match (match/map). */
  text: string
  answer: string // a letter: 'A', 'B' …
  explain: string
}

export interface MapSpec {
  /** viewBox size; shapes use these coordinates. */
  w: number
  h: number
  shapes: {
    x: number
    y: number
    w: number
    h: number
    kind: 'building' | 'room' | 'green' | 'water' | 'path' | 'parking'
    /** printed inside the shape (a given place name) */
    label?: string
    /** answer letter printed inside the shape (a place to identify) */
    letter?: string
  }[]
  /** extra text on the map, e.g. "Main entrance", "You are here", "N". */
  labels?: { x: number; y: number; text: string; bold?: boolean }[]
}

export type Group =
  | {
      kind: 'gap'
      instruction: string // "Complete the form below."
      limit: WordLimit
      title?: string // "Flat enquiry"
      /**
       * Lines of the form/notes/table. `{{n}}` marks the gap for question n.
       * A line starting with "# " is a sub-heading, "- " a bullet; a line with " | " is a table row
       * (first table row = header).
       */
      lines: string[]
      items: GapItem[]
    }
  | {
      kind: 'mcq'
      instruction: string // "Choose the correct letter, A, B or C."
      items: (ChoiceItem & { options: string[] })[] // options A, B, C in order
    }
  | {
      kind: 'multi'
      instruction: string // "Choose TWO letters, A–E."
      n: [number, number]
      text: string
      options: string[] // A–E
      answer: [string, string] // any order
      explain: string
    }
  | {
      kind: 'match'
      instruction: string // "What does the speaker say about each…? Choose FOUR answers from the box…"
      prompt?: string
      options: string[] // A, B, C … (more options than items)
      items: ChoiceItem[]
    }
  | {
      kind: 'map'
      instruction: string // "Label the plan below. Write the correct letter, A–H, next to Questions 11–15."
      title?: string
      map: MapSpec
      items: ChoiceItem[]
    }

export interface Part {
  n: 1 | 2 | 3 | 4
  /** Indonesian, for practice mode: what the recording is about. */
  context: string
  speakers: Record<string, Speaker>
  groups: Group[]
  /** The whole recording, narrator instructions and reading pauses included. */
  script: ScriptLine[]
}

export interface ListeningTest {
  id: string // 's1'
  title: string // 'Set 1'
  parts: [Part, Part, Part, Part]
}
