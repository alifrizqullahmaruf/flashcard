import type { Metadata, Viewport } from 'next'
import { geist } from '@/lib/de/font'
import JaNav from '@/components/ja/JaNav'
import { JaGate } from '@/components/ja/JaGate'
import { JaCourse } from '@/components/ja/course'
import { PwaRegister } from '@/components/de/Pwa'
import { EngagementToasts } from '@/components/learn/Engagement'

export const metadata: Metadata = {
  title: { default: 'Klar 日本語 — Persiapan JFT-Basic A2 untuk kerja', template: '%s · Klar 日本語' },
  description:
    'Latihan bahasa Jepang untuk JFT-Basic A2 (skor 200+, syarat visa kerja SSW): kana, kosakata kerja & sehari-hari, pola kalimat, dan simulasi 4 bagian. Tidak berafiliasi dengan The Japan Foundation.',
  applicationName: 'Klar 日本語',
  appleWebApp: { capable: true, title: 'Klar 日本語', statusBarStyle: 'default' },
}

export const viewport: Viewport = { themeColor: '#FAFAFA' }

export default function JaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`de-ui ${geist.variable} min-h-dvh`}>
      <main className="mx-auto max-w-md px-5 pt-6 pb-8">
        <JaCourse>{children}</JaCourse>
      </main>
      <JaNav />
      <PwaRegister />
      <JaGate />
      <EngagementToasts />
    </div>
  )
}
