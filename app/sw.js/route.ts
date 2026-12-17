import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/**
 * /sw.js — the service worker (source: lib/pwa/sw.js), stamped with this deploy's version.
 * A new version on every deploy makes the browser install the new worker, which is what
 * shows the "Versi baru tersedia" banner. Built once at build time; headers in next.config.ts
 * keep it from being cached.
 */
export const dynamic = 'force-static'

const VERSION = (process.env.VERCEL_GIT_COMMIT_SHA ?? '').slice(0, 12) || `local-${Date.now()}`

// Development can retire an old worker via the page or via the browser's update check.
const DEV_WORKER = `
  if (typeof window === 'undefined') {
    self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
    self.addEventListener('activate', event => event.waitUntil(self.registration.unregister()));
  } else if ('serviceWorker' in navigator) {
    const workers = navigator.serviceWorker;
    workers.getRegistration('/').then(async registration => {
      const worker = registration?.active ?? registration?.waiting ?? registration?.installing;
      if (!worker || registration.scope !== location.origin + '/') return;
      if (new URL(worker.scriptURL).pathname !== '/sw.js') return;
      const controlled = Boolean(workers.controller);
      if (await registration.unregister() && controlled) location.reload();
    }).catch(() => {});
  }
`

export function GET() {
  const src = process.env.NODE_ENV === 'development'
    ? DEV_WORKER
    : readFileSync(join(process.cwd(), 'lib/pwa/sw.js'), 'utf8').replace("const VERSION = '__VERSION__'", `const VERSION = '${VERSION}'`)
  return new Response(src, {
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Service-Worker-Allowed': '/',
    },
  })
}
