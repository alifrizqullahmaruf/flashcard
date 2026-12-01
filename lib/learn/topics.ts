/**
 * Grammar topic progress shared by every course: read → practised → mastered,
 * plus the due grammar exercises for "Hari ini". Keys stay as Klar Deutsch had them
 * (`de:topic:a1:artikel`), Klar English uses `en:topic:b1:plural`.
 */
import { key, type CourseId } from './keys'
import { readKey, today, writeKey } from './storage'
import * as srs from './srs'

export const MASTERY_PCT = 80 // full-practice score for "Dikuasai"

export type TopicStatus = { read?: string; mastered?: string; best?: number }
export type TopicStage = 'belum' | 'dibaca' | 'dikuasai'
export type GrammarRef = { level: string; topic: string; idx: number }

const topicKey = (c: CourseId, level: string, topic: string) => key(c, 'topic', level, topic)

export function getTopicStatus(c: CourseId, level: string, topic: string): TopicStatus {
  return readKey<TopicStatus>(topicKey(c, level, topic), {})
}

export function topicStage(s: TopicStatus): TopicStage {
  return s.mastered ? 'dikuasai' : s.read ? 'dibaca' : 'belum'
}

export function markRead(c: CourseId, level: string, topic: string) {
  const s = getTopicStatus(c, level, topic)
  writeKey(topicKey(c, level, topic), { ...s, read: s.read ?? today() })
}

/** Full-practice score. ≥ MASTERY_PCT → Dikuasai (also counts as read). */
export function recordPracticeScore(c: CourseId, level: string, topic: string, pct: number) {
  const s = getTopicStatus(c, level, topic)
  const next: TopicStatus = { ...s, best: Math.max(s.best ?? 0, pct), read: s.read ?? today() }
  if (pct >= MASTERY_PCT && !s.mastered) next.mastered = today()
  writeKey(topicKey(c, level, topic), next)
}

/** Due grammar exercises from topics the learner has read or mastered, most overdue first. */
export function getDueGrammar(c: CourseId, topics: Record<string, Record<string, unknown>>, limit: number): GrammarRef[] {
  const now = Date.now()
  const out: (GrammarRef & { due: number })[] = []
  for (const [level, byTopic] of Object.entries(topics)) {
    for (const topic of Object.keys(byTopic)) {
      if (topicStage(getTopicStatus(c, level, topic)) === 'belum') continue
      for (const [i, card] of Object.entries(srs.getGsrs(c, level, topic))) {
        if (card.due.getTime() <= now) out.push({ level, topic, idx: Number(i), due: card.due.getTime() })
      }
    }
  }
  return out
    .sort((a, b) => a.due - b.due)
    .slice(0, limit)
    .map(({ level, topic, idx }) => ({ level, topic, idx }))
}
