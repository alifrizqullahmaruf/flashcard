/**
 * Klar English grammar (Materi): the topics that cost Indonesian learners the most band
 * points, plus the structures band 7 needs (docs/plans/ielts-roadmap/03-spec-grammar.md), in the same shape as Klar Deutsch's
 * levels/topics, so the shared Materi screens show them unchanged.
 */
import type { GrammarTopic } from '@/lib/de/content'
import type { TopicPractice } from '@/lib/de/exercises'
import * as plural from './plural'
import * as tenses from './tenses'
import * as articles from './articles'
import * as agreement from './agreement'
import * as prepositions from './prepositions'
import * as complex from './complex'
import * as passive from './passive'
import * as modals from './modals'
import * as verbpatterns from './verbpatterns'
import * as comparatives from './comparatives'
import * as formal from './formal'

export type GrammarLevel = { id: string; label: string; exam: string; vocab: string; topics: GrammarTopic[] }

type Mod = { TOPIC: { slug: string; title: string; summary: string }; LESSON: string; PRACTICE: TopicPractice }
const topic = (m: Mod): GrammarTopic => ({ ...m.TOPIC, body: m.LESSON })

const B1: Mod[] = [plural, tenses, articles, agreement, prepositions]
const B2: Mod[] = [complex, passive, modals, verbpatterns, comparatives, formal]

export const EN_GRAMMAR: GrammarLevel[] = [
  { id: 'b1', label: 'B1', exam: 'Fondasi · akurasi dasar', vocab: 'kesalahan paling sering', topics: B1.map(topic) },
  { id: 'b2', label: 'B2', exam: 'Menuju band 6,5–7', vocab: 'struktur kompleks & surat', topics: B2.map(topic) },
]

export const EN_PRACTICE: Record<string, Record<string, TopicPractice>> = {
  b1: Object.fromEntries(B1.map((m) => [m.TOPIC.slug, m.PRACTICE])),
  b2: Object.fromEntries(B2.map((m) => [m.TOPIC.slug, m.PRACTICE])),
}

export const getEnGrammarLevel = (level: string) => EN_GRAMMAR.find((l) => l.id === level)
export const getEnPractice = (level: string, topic: string): TopicPractice | undefined => EN_PRACTICE[level]?.[topic]
