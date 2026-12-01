/**
 * Klar English decks (Fase 2c), ordered for learning: Listening Part 1–2 topics first
 * (numbers & dates, personal details, housing …), then the B2 work decks.
 * Spec: docs/plans/ielts-roadmap/02-spec-kosakata.md · data CC BY-SA 4.0 (see /en/kredit).
 */
import type { Category } from '@/lib/de/content'
import timeNumbers from './time-numbers'
import personal from './personal'
import housing from './housing'
import transport from './transport'
import travel from './travel'
import shopping from './shopping'
import money from './money'
import health from './health'
import leisure from './leisure'
import courses from './courses'
import community from './community'
import food from './food'
import events from './events'
import repairs from './repairs'
import environment from './environment'
import technology from './technology'
import verbs from './verbs'
import describing from './describing'
import jobs from './jobs'
import interview from './interview'
import contracts from './contracts'
import workplace from './workplace'
import safety from './safety'
import training from './training'
import meetings from './meetings'
import customers from './customers'
import business from './business'
import letters from './letters'
import opinions from './opinions'
import society from './society'
import linking from './linking'

export const B1_DECKS: Category[] = [timeNumbers, personal, housing, transport, travel, shopping, money, health, leisure, courses, community, food, events, repairs, environment, technology, verbs, describing]
export const B2_DECKS: Category[] = [jobs, interview, contracts, workplace, safety, training, meetings, customers, business, letters, opinions, society, linking]
