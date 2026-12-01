'use client'
/**
 * PWA helpers: service-worker registration, update notice, install prompt (Android/Chrome),
 * iOS detection, and "download everything for offline" into the SW caches.
 */
import { useSyncExternalStore } from 'react'

/** Cache names — must match lib/pwa/sw.js. */
export const PAGE_CACHE = 'klar-pages'
export const STATIC_CACHE = 'klar-static'
export const AUDIO_CACHE = 'klar-audio'

/* ── small store (install prompt + update) ───────── */

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

let deferred: BIPEvent | null = null
let installed = false
let waiting: ServiceWorker | null = null
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

const CHECK_EVERY = 30 * 60 * 1000 // look for a new deploy every 30 min while the app is open

/** Call once on the client (PwaRegister). Captures the install prompt early and watches for updates. */
export function initPwa() {
  if (typeof window === 'undefined' || (window as unknown as { __klarPwa?: boolean }).__klarPwa) return
  ;(window as unknown as { __klarPwa?: boolean }).__klarPwa = true

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault() // we show our own "Pasang Klar" button
    deferred = e as BIPEvent
    emit()
  })
  window.addEventListener('appinstalled', () => {
    installed = true
    deferred = null
    emit()
  })

  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') registerSw()
}

function registerSw() {
  const sw = navigator.serviceWorker
  // A page that already had a worker reloads when a new one takes over (after "Muat ulang",
  // in this tab or another), so no tab keeps running the old version. The very first worker
  // taking control of a page (first visit) is not an update and doesn't reload.
  let controlled = !!sw.controller
  let reloading = false
  sw.addEventListener('controllerchange', () => {
    if (!controlled) {
      controlled = true
      return
    }
    if (reloading) return
    reloading = true
    window.location.reload()
  })

  sw.register('/sw.js', { scope: '/', updateViaCache: 'none' })
    .then((reg) => {
      const markWaiting = (w: ServiceWorker | null) => {
        if (w && sw.controller) {
          waiting = w
          emit()
        }
      }
      markWaiting(reg.waiting)
      reg.addEventListener('updatefound', () => {
        const w = reg.installing
        w?.addEventListener('statechange', () => w.state === 'installed' && markWaiting(w))
      })
      const check = () => reg.update().catch(() => undefined)
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check())
      setInterval(check, CHECK_EVERY)
    })
    .catch(() => undefined)
}

/** True when a new version is downloaded and waiting for "Muat ulang". */
export function useUpdateReady(): boolean {
  return useSyncExternalStore(subscribe, () => waiting !== null, () => false)
}

/** Switch to the waiting version; every open Klar tab reloads (controllerchange above). */
export function applyUpdate() {
  if (waiting) waiting.postMessage({ type: 'SKIP_WAITING' })
  else window.location.reload()
}

/* ── install prompt ───────────────────────────────── */

export type InstallState = 'installed' | 'prompt' | 'ios' | 'unsupported'

function snapshot(): InstallState {
  const standalone =
    window.matchMedia?.('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true
  if (installed || standalone) return 'installed'
  if (deferred) return 'prompt'
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) return 'ios'
  return 'unsupported'
}

export function useInstallState(): InstallState | null {
  return useSyncExternalStore(subscribe, snapshot, () => null)
}

export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false
  await deferred.prompt()
  const { outcome } = await deferred.userChoice
  deferred = null
  emit()
  return outcome === 'accepted'
}

/* ── offline download ─────────────────────────────── */

const isAudio = (url: string) => url.startsWith('/audio/')
const isStatic = (url: string) => url.startsWith('/_next/static/') || url.startsWith('/icons/')

/**
 * Save every URL for offline use. Pages are always fetched fresh (so "Perbarui unduhan" really
 * updates them) together with the hashed JS/CSS they reference; audio and hashed files are
 * fetched only when missing, since they never change under the same name.
 */
export async function downloadForOffline(urls: string[], onProgress: (done: number, total: number) => void) {
  const [pages, statics, audio] = await Promise.all([caches.open(PAGE_CACHE), caches.open(STATIC_CACHE), caches.open(AUDIO_CACHE)])
  const queue = [...new Set(urls)]
  const seen = new Set(queue)
  let done = 0
  let total = queue.length

  async function save(url: string) {
    if (isAudio(url) || isStatic(url)) {
      const cache = isAudio(url) ? audio : statics
      if (await cache.match(url)) return
      const res = await fetch(url, { credentials: 'same-origin' })
      if (res.status === 200) await cache.put(url, res)
      return
    }
    const res = await fetch(url, { credentials: 'same-origin', cache: 'no-cache' })
    if (!res.ok || res.redirected) return
    const html = await res.clone().text()
    for (const m of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) {
      if (!seen.has(m[1])) {
        seen.add(m[1])
        queue.push(m[1])
        total++
      }
    }
    await pages.put(url, res)
  }

  async function worker() {
    while (queue.length) {
      const url = queue.shift()!
      try {
        await save(url)
      } catch {
        /* offline or failed — skip */
      }
      done++
      onProgress(done, total)
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
}

/** Rough size of what is already cached (bytes), if the browser exposes it. */
export async function storageEstimate(): Promise<number | null> {
  try {
    const est = await navigator.storage?.estimate?.()
    return est?.usage ?? null
  } catch {
    return null
  }
}
