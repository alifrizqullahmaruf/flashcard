import type { Metadata, Viewport } from 'next'
import { geist } from '@/lib/de/font'
import './globals.css'

export const metadata: Metadata = {
  title: 'Klar',
  description: 'Belajar bahasa Jerman, Inggris, dan Jepang dengan materi, latihan, dan flashcard.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FAFAFA',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${geist.variable} antialiased`}>
      {process.env.NODE_ENV === 'development' && (
        <head>
          {/* This script can run even when an old worker serves incompatible client bundles. */}
          <script src="/sw.js" async />
        </head>
      )}
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
