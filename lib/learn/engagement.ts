/**
 * Engagement layer shared by every course: XP, levels, daily activity, quests,
 * reminder settings and lightweight personal records.
 *
 * It is a mirror of real study actions — never a replacement for the FSRS schedule.
 * XP is synced (`<course>:xp`); daily logs, quest claims, settings and the last route
 * stay on the device. Points are awarded only from an explicit user action, so a
 * retry cannot double-count.
 */
import { key, type CourseId } from './keys'
import { readKey, today, writeKey } from './storage'

export type EngageKind = 'review' | 'new' | 'grammar' | 'context' | 'dialog' | 'kana' | 'section' | 'sim' | 'session' | 'quick'

/** XP per action. Small, steady rewards; the daily cap below prevents grinding. */
export const XP_RULES: Record<EngageKind, number> = {
  review: 6,
  new: 4,
  grammar: 6,
  context: 8,
  dialog: 4,
  kana: 1,
  section: 20,
  sim: 50,
  session: 15,
  quick: 10,
}

/** No more than this much XP per calendar day (quests excluded, they are capped by rewards). */
export const DAILY_XP_CAP = 300

export type XpState = {
  xp: number
  days: number
  reviews: number
  correct: number
  newWords: number
  grammar: number
  contexts: number
  dialogs: number
  kana: number
  sections: number
  sims: number
  sessions: number
  lastDay?: string
}

const XP_KEY = (c: CourseId) => key(c, 'xp')
const dailyKey = (c: CourseId, d = today()) => key(c, 'daily', d)
const questKey = (c: CourseId, d = today()) => key(c, 'quest', d)
const settingsKey = (c: CourseId) => key(c, 'settings')
const remindDismissKey = (c: CourseId, d = today()) => key(c, 'remind', d)
const lastRouteKey = (c: CourseId) => key(c, 'last')

const EMPTY: XpState = {
  xp: 0,
  days: 0,
  reviews: 0,
  correct: 0,
  newWords: 0,
  grammar: 0,
  contexts: 0,
  dialogs: 0,
  kana: 0,
  sections: 0,
  sims: 0,
  sessions: 0,
}

export const LEVEL_TITLES = ['Pemula', 'Pelajar', 'Rajin', 'Mahir', 'Jago', 'Master', 'Legenda']

/** Level curve: level 2 at 50 XP, 3 at 200, 4 at 450, 5 at 800 … */
export function levelForXp(xp: number): number {
  return Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1
}

export function levelInfo(xp: number) {
  const level = levelForXp(xp)
  const base = 50 * (level - 1) ** 2
  const next = 50 * level ** 2
  const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)]
  return {
    level,
    title,
    xp,
    base,
    next,
    into: xp - base,
    needed: next - base,
    pct: Math.max(0, Math.min(100, Math.round(((xp - base) / Math.max(1, next - base)) * 100))),
  }
}

export function getXpState(c: CourseId): XpState {
  return { ...EMPTY, ...readKey<Partial<XpState>>(XP_KEY(c), {}) }
}

export type DailyLog = Record<string, number>

export function getDailyLog(c: CourseId, d = today()): DailyLog {
  return readKey<DailyLog>(dailyKey(c, d), {})
}

function dispatch(course: CourseId, amount: number, leveledUp: boolean, level: number) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('klar-engage', { detail: { course, amount, leveledUp, level } }))
}

/** Add XP without counting an activity (quest rewards, corrections). */
export function addXp(c: CourseId, amount: number): { level: number; leveledUp: boolean } {
  if (amount <= 0) return { level: levelForXp(getXpState(c).xp), leveledUp: false }
  const s = getXpState(c)
  const prev = levelForXp(s.xp)
  const next = { ...s, xp: s.xp + amount }
  writeKey(XP_KEY(c), next)
  const level = levelForXp(next.xp)
  dispatch(c, amount, level > prev, level)
  return { level, leveledUp: level > prev }
}

/** Record one study action: totals, today's log and XP (capped per day). */
export function recordEvent(c: CourseId, kind: EngageKind, opts: { ok?: boolean; xp?: number } = {}) {
  const day = today()
  const s = getXpState(c)
  const log = getDailyLog(c, day)
  const used = log.xp ?? 0
  const want = opts.xp ?? XP_RULES[kind]
  const award = Math.max(0, Math.min(want, DAILY_XP_CAP - used))

  const next: XpState = {
    ...s,
    xp: s.xp + award,
    days: s.lastDay === day ? s.days : s.days + 1,
    lastDay: day,
    reviews: s.reviews + (kind === 'review' ? 1 : 0),
    correct: s.correct + (kind === 'review' && opts.ok ? 1 : 0),
    newWords: s.newWords + (kind === 'new' ? 1 : 0),
    grammar: s.grammar + (kind === 'grammar' ? 1 : 0),
    contexts: s.contexts + (kind === 'context' ? 1 : 0),
    dialogs: s.dialogs + (kind === 'dialog' ? 1 : 0),
    kana: s.kana + (kind === 'kana' ? 1 : 0),
    sections: s.sections + (kind === 'section' ? 1 : 0),
    sims: s.sims + (kind === 'sim' ? 1 : 0),
    sessions: s.sessions + (kind === 'session' ? 1 : 0),
  }
  writeKey(XP_KEY(c), next)

  const nextLog: DailyLog = { ...log, [kind]: (log[kind] ?? 0) + 1, xp: used + award }
  writeKey(dailyKey(c, day), nextLog)

  const level = levelForXp(next.xp)
  dispatch(c, award, level > levelForXp(s.xp), level)
  return { awarded: award, level, leveledUp: level > levelForXp(s.xp) }
}

/* ── daily quests ─────────────────────────────────── */

export type QuestDef = {
  id: string
  title: string
  hint: string
  event: EngageKind
  target: number
  reward: number
  /** Only offered to these courses (default: every course). */
  courses?: CourseId[]
}

const QUEST_POOL: QuestDef[] = [
  { id: 'review10', title: 'Ulang 10 kartu', hint: 'Kartu yang jatuh tempo hari ini', event: 'review', target: 10, reward: 25 },
  { id: 'new5', title: 'Pelajari 5 kata baru', hint: 'Kata yang belum pernah kamu lihat', event: 'new', target: 5, reward: 25 },
  { id: 'grammar5', title: 'Latih 5 soal pola', hint: 'Dari Materi atau Hari ini', event: 'grammar', target: 5, reward: 20 },
  { id: 'context5', title: 'Latihan konteks 5 soal', hint: 'Kalimat rumpang atau dikte', event: 'context', target: 5, reward: 20 },
  { id: 'dialog1', title: 'Buka 1 dialog', hint: 'Dengarkan percakapan pendek', event: 'dialog', target: 1, reward: 15 },
  { id: 'kana10', title: 'Dengarkan 10 kana', hint: 'Ketuk huruf di tabel kana', event: 'kana', target: 10, reward: 10, courses: ['ja'] },
  { id: 'section1', title: 'Kerjakan 1 latihan bagian', hint: 'Huruf, percakapan, mendengar, atau membaca', event: 'section', target: 1, reward: 25 },
  { id: 'session1', title: 'Selesaikan sesi hari ini', hint: 'Sesi Pintar, kartu, atau sesi cepat', event: 'session', target: 1, reward: 20 },
]

function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

/** Three deterministic quests per course per day (same all day, new tomorrow). */
export function questsForDay(c: CourseId, d = today()): QuestDef[] {
  const pool = QUEST_POOL.filter((q) => !q.courses || q.courses.includes(c))
  const start = hash(`${c}:${d}`) % pool.length
  return [0, 1, 2].map((i) => pool[(start + i * 3) % pool.length])
}

export function questProgress(c: CourseId, q: QuestDef, d = today()): number {
  return getDailyLog(c, d)[q.event] ?? 0
}

export function claimedQuests(c: CourseId, d = today()): string[] {
  return readKey<string[]>(questKey(c, d), [])
}

/** Claim a completed quest exactly once. Returns the XP awarded (0 when not ready/claimed). */
export function claimQuest(c: CourseId, q: QuestDef, d = today()): number {
  const claimed = claimedQuests(c, d)
  if (claimed.includes(q.id)) return 0
  if (questProgress(c, q, d) < q.target) return 0
  writeKey(questKey(c, d), [...claimed, q.id])
  addXp(c, q.reward)
  const log = getDailyLog(c, d)
  writeKey(dailyKey(c, d), { ...log, xp: (log.xp ?? 0) + q.reward })
  return q.reward
}

/* ── weekly recap ─────────────────────────────────── */

export type RecapDay = { date: string; xp: number; reviews: number; newWords: number; active: boolean }

export function getRecap(c: CourseId, days = 7, now = new Date()) {
  const rows: RecapDay[] = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    const date = today(d)
    const log = getDailyLog(c, date)
    rows.push({ date, xp: log.xp ?? 0, reviews: log.review ?? 0, newWords: log.new ?? 0, active: (log.xp ?? 0) > 0 })
  }
  return {
    rows,
    xp: rows.reduce((n, r) => n + r.xp, 0),
    reviews: rows.reduce((n, r) => n + r.reviews, 0),
    newWords: rows.reduce((n, r) => n + r.newWords, 0),
    active: rows.filter((r) => r.active).length,
  }
}

/* ── settings & reminder ──────────────────────────── */

export type EngageSettings = { sound: boolean; reminder: boolean; reminderTime: string }

const DEFAULT_SETTINGS: EngageSettings = { sound: true, reminder: false, reminderTime: '19:00' }

export function getSettings(c: CourseId): EngageSettings {
  return { ...DEFAULT_SETTINGS, ...readKey<Partial<EngageSettings>>(settingsKey(c), {}) }
}

export function saveSettings(c: CourseId, patch: Partial<EngageSettings>) {
  writeKey(settingsKey(c), { ...getSettings(c), ...patch })
}

export function reminderDismissed(c: CourseId, d = today()): boolean {
  return readKey<boolean>(remindDismissKey(c, d), false)
}

export function dismissReminder(c: CourseId, d = today()) {
  writeKey(remindDismissKey(c, d), true)
}

/** Show the in-app reminder only after the chosen time, before today's session. */
export function shouldRemind(c: CourseId, doneToday: boolean, now = new Date()): boolean {
  const s = getSettings(c)
  if (!s.reminder || doneToday || reminderDismissed(c)) return false
  const [h, m] = s.reminderTime.split(':').map(Number)
  return now.getHours() * 60 + now.getMinutes() >= (h || 0) * 60 + (m || 0)
}

/* ── continue where you left off ─────────────────── */

export function setLastRoute(c: CourseId, route: string) {
  writeKey(lastRouteKey(c), route)
}

export function getLastRoute(c: CourseId): string | null {
  return readKey<string | null>(lastRouteKey(c), null)
}
