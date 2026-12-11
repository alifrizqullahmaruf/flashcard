import type { Metadata, Viewport } from 'next'
import { geist } from '@/lib/de/font'
import EnNav from '@/components/en/EnNav'
import { EnGate } from '@/components/en/EnGate'
import { EnCourse } from '@/components/en/course'
import { PwaRegister } from '@/components/de/Pwa'
import { EngagementToasts } from '@/components/learn/Engagement'

export const metadata: Metadata = {
  title: { default: 'Klar English — Persiapan IELTS General Training untuk kerja', template: '%s · Klar English' },
  description:
    'Latihan bahasa Inggris untuk tes IELTS General Training: target band sesuai negara tujuan kerja, kosakata, dan latihan format tes. Tidak berafiliasi dengan IELTS.',
  applicationName: 'Klar English',
  appleWebApp: { capable: true, title: 'Klar English', statusBarStyle: 'default' },
}

export const viewport: Viewport = { themeColor: '#FAFAFA' }

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`de-ui ${geist.variable} min-h-dvh`}>
      <main className="mx-auto max-w-md px-5 pt-6 pb-8">
        <EnCourse>{children}</EnCourse>
      </main>
      <EnNav />
      <PwaRegister />
      <EnGate />
      <EngagementToasts />
    </div>
  )
}
