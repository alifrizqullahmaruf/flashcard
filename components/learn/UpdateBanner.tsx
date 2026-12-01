'use client'
import { RefreshCw } from 'lucide-react'
import { applyUpdate, useUpdateReady } from '@/lib/de/pwa'

/** "Versi baru tersedia" — shown on every Klar page once a new deploy has been downloaded. */
export function UpdateBanner() {
  const ready = useUpdateReady()
  if (!ready) return null
  return (
    <div
      role="status"
      className="fixed inset-x-0 z-50 px-4 pointer-events-none"
      style={{ top: 'calc(env(safe-area-inset-top) + 12px)' }}
    >
      <div className="pointer-events-auto mx-auto max-w-md bg-ink text-white rounded-card-lg shadow-lg px-4 py-3 flex items-center gap-3">
        <RefreshCw size={18} className="shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug">Versi baru tersedia</p>
          <p className="text-xs text-white/70 leading-snug">Progresmu aman. Muat ulang untuk memakai versi terbaru.</p>
        </div>
        <button onClick={applyUpdate} className="h-9 px-3 rounded-btn bg-white text-ink text-sm font-medium btn-press shrink-0">
          Muat ulang
        </button>
      </div>
    </div>
  )
}
