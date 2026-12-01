'use client'
import { BookOpen, ChartColumn, GraduationCap, House, Layers } from 'lucide-react'
import BottomNav, { type NavLink } from '@/components/learn/BottomNav'

// Same tabs as Klar Deutsch; "Tes" = IELTS practice & mock tests (Klar Deutsch: "Ujian").
const links: NavLink[] = [
  { href: '/en', label: 'Beranda', Icon: House, match: (p) => p === '/en' },
  { href: '/en/materi', label: 'Materi', Icon: BookOpen, match: (p) => p.startsWith('/en/materi') },
  { href: '/en/kartu', label: 'Kartu', Icon: Layers, match: (p) => p.startsWith('/en/kartu') },
  { href: '/en/tes', label: 'Tes', Icon: GraduationCap, match: (p) => p.startsWith('/en/tes') },
  { href: '/en/progress', label: 'Progress', Icon: ChartColumn, match: (p) => p.startsWith('/en/progress') },
]

/** Study sessions and onboarding are full-screen (like Klar Deutsch): no tab bar. */
const isFocusRoute = (p: string) =>
  /^\/en\/(mulai-belajar|hari-ini|konteks)(\/|$)/.test(p) || /^\/en\/kartu\/[^/]+\/[^/]+/.test(p) || /\/latihan(\/|$)/.test(p) || /^\/en\/tes\/listening\/[^/]+/.test(p)

export default function EnNav() {
  return <BottomNav links={links} isFocusRoute={isFocusRoute} />
}
