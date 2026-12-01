/**
 * Klar English Listening tests (IELTS computer-delivered format): 2 sets × 4 parts × 10 questions.
 * Spec: docs/plans/ielts-roadmap/04-spec-listening.md
 */
import type { Group, ListeningTest, Part } from './types'
import { PART as s1p1 } from './s1p1'
import { PART as s1p2 } from './s1p2'
import { PART as s1p3 } from './s1p3'
import { PART as s1p4 } from './s1p4'
import { PART as s2p1 } from './s2p1'
import { PART as s2p2 } from './s2p2'
import { PART as s2p3 } from './s2p3'
import { PART as s2p4 } from './s2p4'

export const LISTENING: ListeningTest[] = [
  { id: 's1', title: 'Set 1', parts: [s1p1, s1p2, s1p3, s1p4] },
  { id: 's2', title: 'Set 2', parts: [s2p1, s2p2, s2p3, s2p4] },
]

export const getListening = (id: string) => LISTENING.find((t) => t.id === id)

/** Audio clip id of a part, e.g. "s1-p2" (lib/en/listening-audio.json). */
export const partAudioId = (set: string, n: number) => `${set}-p${n}`

/** Question numbers a group asks, in order. */
export function groupNumbers(g: Group): number[] {
  if (g.kind === 'multi') return [...g.n]
  return g.items.map((x) => x.n)
}

export const partNumbers = (p: Part) => p.groups.flatMap(groupNumbers)

/** Indonesian label of a question type, for result breakdowns. */
export const GROUP_LABEL: Record<Group['kind'], string> = {
  gap: 'Isian formulir/catatan',
  mcq: 'Pilihan ganda',
  multi: 'Pilih dua',
  match: 'Menjodohkan',
  map: 'Peta/denah',
}
