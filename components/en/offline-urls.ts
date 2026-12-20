import { EN_CATEGORIES } from '@/lib/en/content'
import { EN_GROUPS } from '@/lib/en/card-groups'
import { groupsFor, groupSlugs } from '@/lib/learn/card-groups'
import { EN_GRAMMAR, getEnPractice } from '@/lib/en/grammar'
import MANIFEST from '@/lib/en/audio-manifest.json'
import LISTENING_AUDIO from '@/lib/en/listening-audio.json'
import DIALOG_AUDIO from '@/lib/en/dialog-audio.json'
import { LISTENING } from '@/lib/en/tes/listening'
import { DRILLS, READING } from '@/lib/en/tes/reading'

/** Everything Klar English needs offline: pages (cards, grammar lessons + practice, Listening and Reading tests) and all audio, dialogs included. */
export function enOfflineUrls(): string[] {
  const pages = ['/en', '/mulai', '/de/offline', '/en/hari-ini', '/en/konteks', '/en/kartu', '/en/progress', '/en/materi', '/en/tes', '/en/kredit']
  for (const [level, cats] of Object.entries(EN_CATEGORIES)) {
    for (const c of cats) {
      const parent = `/en/kartu/${level}/${c.slug}`
      pages.push(parent)
      for (const slug of groupSlugs(groupsFor(EN_GROUPS, level, c.slug))) pages.push(`${parent}/${slug}`)
    }
  }
  for (const lv of EN_GRAMMAR)
    for (const t of lv.topics) {
      pages.push(`/en/materi/${lv.id}/${t.slug}`)
      if (getEnPractice(lv.id, t.slug)) pages.push(`/en/materi/${lv.id}/${t.slug}/latihan`)
    }
  pages.push('/en/tes/listening')
  for (const t of LISTENING) {
    pages.push(`/en/tes/listening/${t.id}`)
    for (const p of t.parts) pages.push(`/en/tes/listening/${t.id}/${p.n}`)
  }
  pages.push('/en/tes/reading')
  for (const d of DRILLS) pages.push(`/en/tes/reading/dasar/${d.id}`)
  for (const t of READING) {
    pages.push(`/en/tes/reading/${t.id}`)
    for (const s of t.sections) pages.push(`/en/tes/reading/${t.id}/${s.n}`)
  }
  const audio = Object.values(MANIFEST as Record<string, { tts: string }>).map((e) => e.tts)
  audio.push(...Object.values(LISTENING_AUDIO as Record<string, { src: string }>).map((e) => e.src))
  audio.push(...Object.values(DIALOG_AUDIO as Record<string, string>))
  return [...pages, ...audio]
}
