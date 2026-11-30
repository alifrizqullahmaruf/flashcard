'use client'
import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { hasFirebaseConfig } from '@/lib/firebase/client'
import { startSync, useSyncStatus } from '@/lib/de/sync'
import { useProgress } from '@/lib/de/useProgress'

/**
 * Starts account sync and sends a course's new learners to its onboarding.
 * Mounted once in each course layout (Klar Deutsch, Klar English).
 */
export function OnboardingGate({ base, hasProfile, exempt }: { base: string; hasProfile: () => boolean; exempt: RegExp }) {
  const status = useSyncStatus()
  // null = not read yet (server render / hydration)
  const loaded = useProgress(() => ({ has: hasProfile() }))
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => startSync(), [])

  // wait for the first sync, so a returning learner on a new device keeps their profile
  const settled = !hasFirebaseConfig() || status.state === 'ok' || status.state === 'offline' || status.state === 'error' || (status.state === 'off' && status.ready)
  const inCourse = pathname === base || pathname.startsWith(`${base}/`)
  const needsOnboarding = settled && loaded !== null && !loaded.has && !exempt.test(pathname) && inCourse

  useEffect(() => {
    if (needsOnboarding) router.replace(`${base}/mulai-belajar?next=${encodeURIComponent(pathname)}`)
  }, [needsOnboarding, pathname, router, base])

  return null
}
