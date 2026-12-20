import { CATEGORIES, LEVELS } from '@/lib/de/content'
import { DE_GROUPS } from '@/lib/de/card-groups'
import { groupsFor, groupSlugs } from '@/lib/learn/card-groups'
import { PRACTICE } from '@/lib/de/exercises'
import MANIFEST from '@/lib/de/audio-manifest.json'
import EXAM_AUDIO from '@/lib/de/exam-audio.json'
import DIALOG_AUDIO from '@/lib/de/dialog-audio.json'
import { SETS, TEILE } from '@/lib/de/pruefung'

/** Everything Klar Deutsch needs offline: pages, card audio, dialog audio, exam listening audio. */
export function deOfflineUrls(): string[] {
  const pages = ['/de', '/mulai', '/de/offline', '/de/materi', '/de/kartu', '/de/progress', '/de/hari-ini', '/de/latihan-artikel', '/de/kredit']
  for (const lv of LEVELS) {
    for (const t of lv.topics) {
      if (!t.body) continue
      pages.push(`/de/materi/${lv.id}/${t.slug}`)
      if (PRACTICE[lv.id]?.[t.slug]) pages.push(`/de/materi/${lv.id}/${t.slug}/latihan`)
    }
    for (const c of CATEGORIES[lv.id]) {
      const parent = `/de/kartu/${lv.id}/${c.slug}`
      pages.push(parent)
      for (const slug of groupSlugs(groupsFor(DE_GROUPS, lv.id, c.slug))) pages.push(`${parent}/${slug}`)
    }
  }
  const audio = Object.values(MANIFEST as Record<string, { tts: string; native?: { src: string } }>).flatMap((e) =>
    e.native ? [e.tts, e.native.src] : [e.tts],
  )
  // exam practice (each set has its own URL) + its listening audio
  pages.push('/de/ujian', '/de/ujian/simulasi')
  for (const [m, parts] of Object.entries(TEILE)) {
    pages.push(`/de/ujian/${m}`)
    for (const t of parts) for (const s of SETS) pages.push(`/de/ujian/${m}/${t.n}?set=${s}`)
  }
  return [...pages, ...audio, ...Object.values(EXAM_AUDIO as Record<string, string>), ...Object.values(DIALOG_AUDIO as Record<string, string>)]
}
