import type { MetadataRoute } from 'next'

/** Web App Manifest → lets phones install Klar to the home screen (PWA). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Klar — Belajar bahasa untuk kerja & hidup',
    short_name: 'Klar',
    description: 'Kursus bahasa Jerman, Inggris, dan Jepang untuk lulus tes: materi, latihan, dan flashcard bersuara.',
    id: '/',
    start_url: '/mulai',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FAFAFA',
    theme_color: '#FAFAFA',
    lang: 'id',
    categories: ['education'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
