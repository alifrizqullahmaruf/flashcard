import { EN_CATEGORIES } from '@/lib/en/content'
import { EN_GRAMMAR, getEnPractice } from '@/lib/en/grammar'
import MANIFEST from '@/lib/en/audio-manifest.json'

/** Everything Klar English needs offline: pages (cards, grammar lessons + practice) and all audio. */
export function enOfflineUrls(): string[] {
  const pages = ['/en', '/mulai', '/de/offline', '/en/hari-ini', '/en/konteks', '/en/kartu', '/en/progress', '/en/materi', '/en/tes', '/en/kredit']
  for (const [level, cats] of Object.entries(EN_CATEGORIES)) for (const c of cats) pages.push(`/en/kartu/${level}/${c.slug}`)
  for (const lv of EN_GRAMMAR)
    for (const t of lv.topics) {
      pages.push(`/en/materi/${lv.id}/${t.slug}`)
      if (getEnPractice(lv.id, t.slug)) pages.push(`/en/materi/${lv.id}/${t.slug}/latihan`)
    }
  const audio = Object.values(MANIFEST as Record<string, { tts: string }>).map((e) => e.tts)
  return [...pages, ...audio]
}
