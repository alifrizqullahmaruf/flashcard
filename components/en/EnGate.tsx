'use client'
import { OnboardingGate } from '@/components/learn/OnboardingGate'
import { getEnProfile } from '@/lib/en/profile'

const hasEnProfile = () => getEnProfile() !== null

/** Starts account sync and sends new Klar English learners to onboarding. Mounted once in the /en layout. */
export function EnGate() {
  return <OnboardingGate base="/en" hasProfile={hasEnProfile} exempt={/^\/en\/mulai-belajar(\/|$)/} />
}
