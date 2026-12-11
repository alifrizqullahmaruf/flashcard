/**
 * Klar Japanese grammar (Materi): sentence patterns per JFT-Basic level, in the same
 * shape as Klar Deutsch's levels/topics so the shared Materi screens show them unchanged.
 */
import type { GrammarTopic } from '@/lib/de/content'
import type { TopicPractice } from '@/lib/de/exercises'
import * as partikel from './partikel'
import * as izin from './izin'
import * as harian from './harian'
import * as lanjut from './lanjut'
import * as ungkapan from './ungkapan'
import * as sifat from './sifat'
import * as biasa from './biasa'
import * as perbandingan from './perbandingan'
import * as potensial from './potensial'
import * as penghitung from './penghitung'

export type GrammarLevel = { id: string; label: string; exam: string; vocab: string; topics: GrammarTopic[] }

type Mod = { TOPIC: { slug: string; title: string; summary: string }; LESSON: string; PRACTICE: TopicPractice }
const topic = (m: Mod): GrammarTopic => ({ ...m.TOPIC, body: m.LESSON })

const LEVELS: { id: string; label: string; exam: string; vocab: string; mods: Mod[] }[] = [
  { id: 'a1', label: 'A1', exam: 'JFT-Basic 145–174', vocab: 'kalimat dasar', mods: [partikel, sifat] },
  {
    id: 'a21',
    label: 'A2.1',
    exam: 'JFT-Basic 175–199',
    vocab: 'aturan & kegiatan sehari-hari',
    mods: [izin, harian, biasa, perbandingan],
  },
  {
    id: 'a22',
    label: 'A2.2',
    exam: 'JFT-Basic 200+',
    vocab: 'instruksi kerja & ungkapan',
    mods: [lanjut, ungkapan, potensial, penghitung],
  },
]

export const JA_GRAMMAR: GrammarLevel[] = LEVELS.map(({ mods, ...lv }) => ({ ...lv, topics: mods.map(topic) }))

export const JA_PRACTICE: Record<string, Record<string, TopicPractice>> = Object.fromEntries(
  LEVELS.map((lv) => [lv.id, Object.fromEntries(lv.mods.map((m) => [m.TOPIC.slug, m.PRACTICE]))]),
)

export const getJaGrammarLevel = (level: string) => JA_GRAMMAR.find((l) => l.id === level)
export const getJaPractice = (level: string, topic: string): TopicPractice | undefined => JA_PRACTICE[level]?.[topic]
