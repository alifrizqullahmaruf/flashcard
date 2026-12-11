/**
 * IELTS practice results (synced with the account as `en:exam:listening`, same shape as
 * Klar Deutsch's exam results, so lib/de/sync.ts merges them: best % per part, simulations by id).
 */
import { readKey, writeKey } from '@/lib/learn/storage'
import { recordEvent } from '@/lib/learn/engagement'
import { LISTENING } from './listening'
import { DRILLS, READING } from './reading'

export interface ListeningSim {
  id: string // ISO timestamp of completion
  set: string
  raw: number // out of 40
  band: number
  byPart: number[] // correct per part (out of 10)
}
export interface ExamState<S> {
  practice: Record<string, { best: number; at: string }> // `${set}:p${n}` → best % (0–100)
  sims: S[] // newest first
}

const KEY = 'en:exam:listening'

export function getListeningResults(): ExamState<ListeningSim> {
  const s = readKey<ExamState<ListeningSim>>(KEY, { practice: {}, sims: [] })
  return { practice: s.practice ?? {}, sims: s.sims ?? [] }
}

export const practiceKey = (set: string, part: number) => `${set}:p${part}`

export function recordListeningPractice(set: string, part: number, correct: number) {
  recordEvent('en', 'section')
  const s = getListeningResults()
  const k = practiceKey(set, part)
  const pct = Math.round(correct * 10) // 10 questions per part
  if (s.practice[k] && s.practice[k].best >= pct) return
  writeKey(KEY, { ...s, practice: { ...s.practice, [k]: { best: pct, at: new Date().toISOString() } } })
}

export function recordListeningSim(set: string, raw: number, band: number, byPart: number[]): ListeningSim {
  recordEvent('en', 'sim')
  const s = getListeningResults()
  const r: ListeningSim = { id: new Date().toISOString(), set, raw, band, byPart }
  writeKey(KEY, { ...s, sims: [r, ...s.sims].slice(0, 30) })
  return r
}

/** Latest full-test band (the most honest "where am I now"), and the best one. */
export function listeningSummary(s = getListeningResults()) {
  const latest = s.sims[0] ?? null
  const best = s.sims.reduce<ListeningSim | null>((b, x) => (!b || x.raw > b.raw ? x : b), null)
  return { latest, best, count: s.sims.length }
}

/** What to do next in Listening: the first part not practised yet, then a full test. */
export function nextListening(s = getListeningResults()): { href: string; title: string; subtitle: string } {
  const sum = listeningSummary(s)
  const fmt = (b: number) => b.toFixed(1).replace('.', ',')
  for (const t of LISTENING)
    for (const p of t.parts)
      if (!s.practice[practiceKey(t.id, p.n)]) {
        if (p.n === 1 && t.id !== LISTENING[0].id && !s.sims.some((x) => x.set === LISTENING[0].id))
          return { href: `/en/tes/listening/${LISTENING[0].id}`, title: `Simulasi Listening ${LISTENING[0].title}`, subtitle: '40 soal, diputar sekali · lihat perkiraan band-mu' }
        return { href: `/en/tes/listening/${t.id}/${p.n}`, title: `Listening ${t.title} · Part ${p.n}`, subtitle: sum.latest ? `Band terakhir ${fmt(sum.latest.band)}` : 'Latihan per part, bisa dijeda & diulang' }
      }
  const untested = LISTENING.find((t) => !s.sims.some((x) => x.set === t.id))
  const t = untested ?? LISTENING[0]
  return { href: `/en/tes/listening/${t.id}`, title: `Simulasi Listening ${t.title}`, subtitle: sum.latest ? `Band terakhir ${fmt(sum.latest.band)}` : '40 soal, diputar sekali' }
}

/* ── Reading (General Training) ───────────────────────── */

export interface ReadingSim {
  id: string // ISO timestamp of completion
  set: string
  raw: number // out of 40
  band: number
  bySection: number[] // correct per section (14, 13, 13)
  minutes: number // time used
}

const READING_KEY = 'en:exam:reading'

export function getReadingResults(): ExamState<ReadingSim> {
  const s = readKey<ExamState<ReadingSim>>(READING_KEY, { practice: {}, sims: [] })
  return { practice: s.practice ?? {}, sims: s.sims ?? [] }
}

/** `${set}:s${n}` for a test section, `drill:${id}` for a B1 drill. */
export const readingKey = (set: string, section: number | string) => (set === 'drill' ? `drill:${section}` : `${set}:s${section}`)

/** Best % per section or drill. */
export function recordReadingPractice(key: string, correct: number, total: number) {
  recordEvent('en', 'section')
  const s = getReadingResults()
  const pct = Math.round((correct / Math.max(1, total)) * 100)
  if (s.practice[key] && s.practice[key].best >= pct) return
  writeKey(READING_KEY, { ...s, practice: { ...s.practice, [key]: { best: pct, at: new Date().toISOString() } } })
}

export function recordReadingSim(set: string, raw: number, band: number, bySection: number[], minutes: number): ReadingSim {
  recordEvent('en', 'sim')
  const s = getReadingResults()
  const r: ReadingSim = { id: new Date().toISOString(), set, raw, band, bySection, minutes }
  writeKey(READING_KEY, { ...s, sims: [r, ...s.sims].slice(0, 30) })
  return r
}

export function readingSummary(s = getReadingResults()) {
  const latest = s.sims[0] ?? null
  const best = s.sims.reduce<ReadingSim | null>((b, x) => (!b || x.raw > b.raw ? x : b), null)
  return { latest, best, count: s.sims.length }
}

/** What to do next in Reading: the B1 drills first, then a full simulation of each set. */
export function nextReading(s = getReadingResults()): { href: string; title: string; subtitle: string } {
  const sum = readingSummary(s)
  const fmt = (b: number) => b.toFixed(1).replace('.', ',')
  const drill = DRILLS.find((d) => !s.practice[readingKey('drill', d.id)])
  if (drill) return { href: `/en/tes/reading/dasar/${drill.id}`, title: `Reading dasar · ${drill.title}`, subtitle: 'Teks pendek B1 + tips cara mengerjakan' }
  const t = READING.find((x) => !s.sims.some((y) => y.set === x.id)) ?? READING[0]
  return { href: `/en/tes/reading/${t.id}`, title: `Simulasi Reading ${t.title}`, subtitle: sum.latest ? `Band terakhir ${fmt(sum.latest.band)}` : '40 soal, 60 menit · perkiraan band' }
}
