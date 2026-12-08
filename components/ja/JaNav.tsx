'use client'
import { BookOpen, ChartColumn, GraduationCap, House, Layers } from 'lucide-react'
import BottomNav, { type NavLink } from '@/components/learn/BottomNav'

// Same tabs as Klar Deutsch and Klar English; "Tes" = JFT-Basic simulation.
const links: NavLink[] = [
  { href: '/ja', label: 'Beranda', Icon: House, match: (p) => p === '/ja' },
  { href: '/ja/materi', label: 'Materi', Icon: BookOpen, match: (p) => p.startsWith('/ja/materi') },
  { href: '/ja/kartu', label: 'Kartu', Icon: Layers, match: (p) => p.startsWith('/ja/kartu') || p.startsWith('/ja/kana') },
  { href: '/ja/tes', label: 'Tes', Icon: GraduationCap, match: (p) => p.startsWith('/ja/tes') },
  { href: '/ja/progress', label: 'Progress', Icon: ChartColumn, match: (p) => p.startsWith('/ja/progress') },
]

/** Study sessions, onboarding and the simulation are full-screen: no tab bar. */
const isFocusRoute = (p: string) =>
  /^\/ja\/(mulai-belajar|hari-ini)(\/|$)/.test(p) || /^\/ja\/kartu\/[^/]+\/[^/]+/.test(p) || /\/latihan(\/|$)/.test(p) || /^\/ja\/tes\/simulasi(\/|$)/.test(p)

export default function JaNav() {
  return <BottomNav links={links} isFocusRoute={isFocusRoute} />
}
