'use client'
import { BookOpen, ChartColumn, GraduationCap, House, Layers } from 'lucide-react'
import BottomNav, { type NavLink } from '@/components/learn/BottomNav'

const links: NavLink[] = [
  { href: '/de', label: 'Beranda', Icon: House, match: (p) => p === '/de' },
  { href: '/de/materi', label: 'Materi', Icon: BookOpen, match: (p) => p.startsWith('/de/materi') },
  { href: '/de/kartu', label: 'Kartu', Icon: Layers, match: (p) => p.startsWith('/de/kartu') },
  { href: '/de/ujian', label: 'Ujian', Icon: GraduationCap, match: (p) => p.startsWith('/de/ujian') },
  { href: '/de/progress', label: 'Progress', Icon: ChartColumn, match: (p) => p.startsWith('/de/progress') },
]

/** Study sessions are full-screen (like Anki/Duolingo): no tab bar, back link at the top. */
const isFocusRoute = (p: string) =>
  /^\/de\/kartu\/[^/]+\/[^/]+/.test(p) || /\/latihan(\/|$)/.test(p) || /^\/de\/(hari-ini|latihan-artikel|mulai-belajar|konteks)(\/|$)/.test(p) || /^\/de\/ujian\/(simulasi|[^/]+\/\d)/.test(p)

export default function DeNav() {
  return <BottomNav links={links} isFocusRoute={isFocusRoute} />
}
