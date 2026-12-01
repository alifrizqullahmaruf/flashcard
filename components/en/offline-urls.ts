import { EN_CATEGORIES } from '@/lib/en/content'
import MANIFEST from '@/lib/en/audio-manifest.json'

/** Everything Klar English needs offline: pages and the audio of every word and example. */
export function enOfflineUrls(): string[] {
  const pages = ['/en', '/mulai', '/de/offline', '/en/hari-ini', '/en/konteks', '/en/kartu', '/en/progress', '/en/materi', '/en/tes', '/en/kredit']
  for (const [level, cats] of Object.entries(EN_CATEGORIES)) for (const c of cats) pages.push(`/en/kartu/${level}/${c.slug}`)
  const audio = Object.values(MANIFEST as Record<string, { tts: string }>).map((e) => e.tts)
  return [...pages, ...audio]
}
