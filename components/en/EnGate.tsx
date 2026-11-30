'use client'
import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { hasFirebaseConfig } from '@/lib/firebase/client'
import { startSync, useSyncStatus } from '@/lib/de/sync'
import { useProgress } from '@/lib/de/useProgress'
import { getEnProfile } from '@/lib/en/profile'

/** Starts account sync and sends new Klar English learners to onboarding. Mounted once in the /en layout. */
export function EnGate() {
  const status = useSyncStatus()
  const loaded = useProgress(() => ({ p: getEnProfile() }))
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => startSync(), [])

  // wait for the first sync, so a returning learner on a new device keeps their profile
  const settled = !hasFirebaseConfig() || status.state === 'ok' || status.state === 'offline' || status.state === 'error' || (status.state === 'off' && status.ready)
  const exempt = /^\/en\/mulai-belajar(\/|$)/.test(pathname)
  const needsOnboarding = settled && loaded !== null && loaded.p === null && !exempt

  useEffect(() => {
    if (needsOnboarding) router.replace(`/en/mulai-belajar?next=${encodeURIComponent(pathname)}`)
  }, [needsOnboarding, pathname, router])

  return null
}
