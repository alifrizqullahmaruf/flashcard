/**
 * Local-first storage shared by every course: JSON in localStorage, a change
 * event for reactive UI (useProgress), and the list of keys waiting to be
 * synced to the account (lib/de/sync.ts pushes them).
 */
import { isSyncKey } from './keys'

export { isSyncKey }

/** Fired after every write; the UI re-reads and sync schedules a push. */
export const PROGRESS_EVENT = 'de-progress'

/** One list for all courses (name kept from Klar so pending pushes survive the update). */
const DIRTY_KEY = 'de:dirty'

export function readKey<T>(k: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(k)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeKey(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v))
    markDirty(k)
    window.dispatchEvent(new Event(PROGRESS_EVENT))
  } catch {
    /* storage unavailable */
  }
}

export function dirtyKeys(): string[] {
  return readKey<string[]>(DIRTY_KEY, [])
}

export function clearDirty(keys: string[]) {
  const done = new Set(keys)
  try {
    localStorage.setItem(DIRTY_KEY, JSON.stringify(dirtyKeys().filter((k) => !done.has(k))))
  } catch {
    /* ignore */
  }
}

export function markDirty(k: string) {
  if (!isSyncKey(k)) return
  const d = dirtyKeys()
  if (d.includes(k)) return
  try {
    localStorage.setItem(DIRTY_KEY, JSON.stringify([...d, k]))
  } catch {
    /* ignore */
  }
}

/** Local calendar day, e.g. 2026-11-24 (not UTC). */
export const today = (d = new Date()) => d.toLocaleDateString('sv')
