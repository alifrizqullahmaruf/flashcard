'use client'
import Image from 'next/image'
import Link from 'next/link'
import { CircleUserRound } from 'lucide-react'
import { getProfile } from '@/lib/de/progress'
import { useSyncStatus } from '@/lib/de/sync'
import { OnboardingGate } from '@/components/learn/OnboardingGate'

const hasDeProfile = () => getProfile() !== null

/** Starts progress sync + sends new Klar Deutsch learners to onboarding. Mounted once in the /de layout. */
export function AccountGate() {
  return <OnboardingGate base="/de" hasProfile={hasDeProfile} exempt={/^\/de\/(mulai-belajar|offline|akun)(\/|$)/} />
}

/** Small avatar (Google photo) linking to the account page (one account for every course). */
export function AccountChip() {
  const { user } = useSyncStatus()
  return (
    <Link href="/de/akun" aria-label="Akun" className="w-8 h-8 rounded-pill overflow-hidden border border-ink-faint flex items-center justify-center bg-surface shrink-0">
      {user?.photo ? (
        <Image src={user.photo} alt="" width={32} height={32} unoptimized className="w-full h-full object-cover" />
      ) : (
        <CircleUserRound size={18} className="text-ink-muted" />
      )}
    </Link>
  )
}
