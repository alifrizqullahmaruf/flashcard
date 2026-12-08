/**
 * Klar English Reading tests (IELTS General Training, computer-delivered format): 2 sets × 3 sections,
 * 40 questions, 60 minutes; plus short B1 drills, one per question type.
 * Spec: docs/plans/ielts-roadmap/05-spec-reading.md
 */
import type { Drill, ReadingTest } from './types'
import { SECTION as s1n1 } from './s1n1'
import { SECTION as s1n2 } from './s1n2'
import { SECTION as s1n3 } from './s1n3'
import { SECTION as s2n1 } from './s2n1'
import { SECTION as s2n2 } from './s2n2'
import { SECTION as s2n3 } from './s2n3'
import { DRILL as tfng } from './drills/tfng'
import { DRILL as headings } from './drills/headings'
import { DRILL as para } from './drills/para'
import { DRILL as match } from './drills/match'
import { DRILL as gap } from './drills/gap'
import { DRILL as short } from './drills/short'
import { DRILL as mcq } from './drills/mcq'

export const READING: ReadingTest[] = [
  { id: 's1', title: 'Set 1', sections: [s1n1, s1n2, s1n3] },
  { id: 's2', title: 'Set 2', sections: [s2n1, s2n2, s2n3] },
]

export const DRILLS: Drill[] = [tfng, headings, para, match, gap, short, mcq]

export const getReading = (id: string) => READING.find((t) => t.id === id)
export const getDrill = (id: string) => DRILLS.find((d) => d.id === id)

export * from './shared'
