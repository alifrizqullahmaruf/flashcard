/* Klar service worker — offline support for Klar Deutsch (/de), Klar English (/en) and /mulai.
 * Served by app/sw.js/route.ts, which stamps VERSION with the deploy's commit, so every
 * deploy is a new worker: the browser installs it in the background and the app shows
 * "Versi baru tersedia" (components/learn/UpdateBanner.tsx). The new worker takes over only
 * when the user taps "Muat ulang" (or every Klar tab is closed).
 *
 * Caches (names are shared with lib/de/pwa.ts):
 *   klar-pages  — pages, network-first (fresh online, cached offline). Refreshed on every update.
 *   klar-static — hashed JS/CSS + icons, cache-first. Chunks no cached page uses are deleted on update.
 *   klar-audio  — audio, cache-first. File names are a hash of the text, so they never go stale.
 * The old Hafalin app (login, folders, Firebase) is never cached.
 */
const VERSION = '__VERSION__'
const PAGES = 'klar-pages'
const STATIC = 'klar-static'
const AUDIO = 'klar-audio'
const LEGACY = 'klar-v1' // one cache for everything, before update notices (2026-12)
const OFFLINE_URL = '/de/offline'
const PRECACHE = ['/mulai', '/de', '/en', '/ja', OFFLINE_URL, '/ja/offline']
const PRECACHE_STATIC = ['/icons/icon-192.png']

const isKlarPage = (p) => p === '/' || /^\/(de|mulai|en|ja)(\/|$)/.test(p)
const isAudio = (p) => p.startsWith('/audio/')
const isStatic = (p) => p.startsWith('/_next/static/') || p.startsWith('/icons/') || /\/(icon|apple-icon)[^/]*\.(svg|png)$/.test(p)
const chunksIn = (html) => [...html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)].map((m) => m[1])

/** Run `fn` over `items` with a few requests in flight; failures are skipped. */
async function pool(items, fn, n = 6) {
  const queue = [...items]
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (queue.length) {
        const it = queue.shift()
        try {
          await fn(it)
        } catch {
          /* offline or failed — skip */
        }
      }
    }),
  )
}

/** Fetch the new version of every page this device has saved (plus the JS/CSS it needs). */
async function refreshSavedPages() {
  const pages = await caches.open(PAGES)
  const statics = await caches.open(STATIC)
  const urls = new Set(PRECACHE)
  for (const name of [PAGES, LEGACY]) {
    if (!(await caches.has(name))) continue
    for (const req of await (await caches.open(name)).keys()) {
      const u = new URL(req.url)
      if (isKlarPage(u.pathname)) urls.add(u.pathname + u.search)
    }
  }
  const chunks = new Set(PRECACHE_STATIC)
  await pool(urls, async (url) => {
    const res = await fetch(url, { cache: 'no-cache', credentials: 'same-origin' })
    if (!res.ok || res.redirected) return // e.g. logged out → login page: keep the old copy
    for (const c of chunksIn(await res.clone().text())) chunks.add(c)
    await pages.put(url, res)
  })
  await pool(chunks, async (url) => {
    if (await statics.match(url)) return
    const res = await fetch(url)
    if (res.status === 200) await statics.put(url, res)
  })
}

/** Audio saved before the caches were split moves over, so nothing is downloaded twice. */
async function moveLegacyAudio() {
  if (!(await caches.has(LEGACY))) return
  const legacy = await caches.open(LEGACY)
  const audio = await caches.open(AUDIO)
  for (const req of await legacy.keys()) {
    if (!isAudio(new URL(req.url).pathname)) continue
    const res = await legacy.match(req)
    if (res) await audio.put(req, res)
  }
}

/** Delete JS/CSS chunks that no saved page refers to any more (old deploys). */
async function pruneStatic() {
  const pages = await caches.open(PAGES)
  const statics = await caches.open(STATIC)
  const used = new Set(PRECACHE_STATIC)
  for (const req of await pages.keys()) {
    const res = await pages.match(req)
    if (res) for (const c of chunksIn(await res.text())) used.add(c)
  }
  for (const req of await statics.keys()) {
    const p = new URL(req.url).pathname
    if (p.startsWith('/_next/static/') && !used.has(p)) await statics.delete(req)
  }
}

self.addEventListener('install', (event) => {
  // No skipWaiting here: an update waits until the user taps "Muat ulang" (message below).
  // The very first install has no older worker, so it activates straight away.
  event.waitUntil(Promise.all([refreshSavedPages(), moveLegacyAudio()]))
})

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting()
  if (event.data?.type === 'VERSION') event.ports[0]?.postMessage(VERSION)
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = [PAGES, STATIC, AUDIO]
      for (const k of await caches.keys()) if (k.startsWith('klar-') && !keep.includes(k)) await caches.delete(k)
      await pruneStatic()
      await self.clients.claim()
    })(),
  )
})

async function networkFirst(request) {
  const cache = await caches.open(PAGES)
  try {
    const res = await fetch(request)
    if (res.ok && res.type === 'basic' && !res.redirected) cache.put(request, res.clone())
    return res
  } catch {
    const hit = (await cache.match(request, { ignoreSearch: true })) || (await cache.match(OFFLINE_URL))
    return hit || Response.error()
  }
}

/** A cached full file answered as a 206 slice, so long recordings can be seeked offline (Safari needs this). */
async function rangeResponse(full, range) {
  const m = /bytes=(\d*)-(\d*)/.exec(range)
  const buf = await full.arrayBuffer()
  const size = buf.byteLength
  let start = m && m[1] ? Number(m[1]) : 0
  let end = m && m[2] ? Number(m[2]) : size - 1
  if (m && !m[1] && m[2]) [start, end] = [size - Number(m[2]), size - 1] // "bytes=-500" = last 500
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } })
  end = Math.min(end, size - 1)
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': full.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}

async function cacheFirst(request, name) {
  const cache = await caches.open(name)
  const hit = await cache.match(request)
  const range = request.headers.get('Range')
  if (hit && range) return rangeResponse(hit, range)
  if (hit) return hit
  const res = await fetch(request)
  // audio may come back as a 206 range response; only store full 200 responses
  if (res.status === 200) cache.put(request, res.clone())
  return res
}

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  // Next.js client-navigation data (RSC): go to network; if offline, Next falls
  // back to a full page load, which is then served from the page cache below.
  if (url.searchParams.has('_rsc') || req.headers.get('RSC') === '1') return

  if (isAudio(url.pathname)) {
    event.respondWith(cacheFirst(req, AUDIO))
    return
  }
  if (isStatic(url.pathname)) {
    event.respondWith(cacheFirst(req, STATIC))
    return
  }
  if (req.mode === 'navigate' && isKlarPage(url.pathname)) {
    event.respondWith(networkFirst(req))
  }
  // everything else (old app, auth, APIs) → default network behaviour
})
