'use client'
import { OnboardingGate } from '@/components/learn/OnboardingGate'
import { getJaProfile } from '@/lib/ja/profile'

const hasJaProfile = () => getJaProfile() !== null

/** Starts account sync and sends new Klar Japanese learners to onboarding. Mounted once in the /ja layout. */
export function JaGate() {
  return <OnboardingGate base="/ja" hasProfile={hasJaProfile} exempt={/^\/ja\/(mulai-belajar|kredit)(\/|$)/} />
}
