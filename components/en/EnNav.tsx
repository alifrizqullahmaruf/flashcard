'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, ChartColumn, GraduationCap, House, Layers } from 'lucide-react'

// Same tabs as Klar Deutsch (Beranda · Materi · Kartu · Ujian · Progress); "Tes" = IELTS practice & mock tests.
const links = [
  { href: '/en', label: 'Beranda', Icon: House, match: (p: string) => p === '/en' },
  { href: '/en/materi', label: 'Materi', Icon: BookOpen, match: (p: string) => p.startsWith('/en/materi') },
  { href: '/en/kartu', label: 'Kartu', Icon: Layers, match: (p: string) => p.startsWith('/en/kartu') },
  { href: '/en/tes', label: 'Tes', Icon: GraduationCap, match: (p: string) => p.startsWith('/en/tes') },
  { href: '/en/progress', label: 'Progress', Icon: ChartColumn, match: (p: string) => p.startsWith('/en/progress') },
]

/** Onboarding is full-screen: no tab bar. */
const isFocusRoute = (p: string) => /^\/en\/mulai-belajar(\/|$)/.test(p)

export default function EnNav() {
  const pathname = usePathname()
  if (isFocusRoute(pathname)) return null
  return (
    <>
      <div className="h-20" aria-hidden />
      <nav
        className="fixed bottom-0 inset-x-0 z-40 bg-surface/90 backdrop-blur border-t border-ink-faint"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="Navigasi utama"
      >
        <div className="mx-auto max-w-md grid grid-cols-5">
          {links.map(({ href, label, Icon, match }) => {
            const active = match(pathname)
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 h-16 transition-colors ${active ? 'text-ink' : 'text-ink-subtle'}`}
              >
                {active && <span className="absolute top-0 h-[2px] w-8 rounded-b bg-ink" />}
                <Icon size={22} strokeWidth={active ? 2 : 1.6} />
                <span className={`text-[11px] leading-none ${active ? 'font-semibold' : 'font-medium'}`}>{label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
