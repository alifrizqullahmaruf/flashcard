import { JA_CATEGORIES } from '@/lib/ja/content'
import { JA_GROUPS } from '@/lib/ja/card-groups'
import { groupsFor, groupSlugs } from '@/lib/learn/card-groups'
import { EXAM_SECTIONS } from '@/lib/ja/exam'
import { JA_GRAMMAR, JA_PRACTICE } from '@/lib/ja/grammar'
import { JA_LEVELS } from '@/lib/ja/levels'
import CARD_AUDIO from '@/lib/ja/card-audio.json'
import DIALOG_AUDIO from '@/lib/ja/dialog-audio.json'

/** Klar Japanese decks, kana, grammar, JFT practice and dialog audio for offline use. */
export function jaOfflineUrls(): string[] {
  const pages = ['/ja', '/mulai', '/ja/offline', '/ja/hari-ini', '/ja/kartu', '/ja/kana', '/ja/konteks', '/ja/materi', '/ja/progress', '/ja/tes', '/ja/tes/simulasi', '/ja/kredit']
  for (const s of EXAM_SECTIONS) pages.push(`/ja/tes/latihan/${s.id}`)
  for (const lv of JA_LEVELS) {
    for (const c of JA_CATEGORIES[lv.id]) {
      const parent = `/ja/kartu/${lv.id}/${c.slug}`
      pages.push(parent)
      for (const slug of groupSlugs(groupsFor(JA_GROUPS, lv.id, c.slug))) pages.push(`${parent}/${slug}`)
    }
  }
  for (const lv of JA_GRAMMAR)
    for (const t of lv.topics) {
      pages.push(`/ja/materi/${lv.id}/${t.slug}`)
      if (JA_PRACTICE[lv.id]?.[t.slug]) pages.push(`/ja/materi/${lv.id}/${t.slug}/latihan`)
    }
  return [...new Set([...pages, ...Object.values(CARD_AUDIO), ...Object.values(DIALOG_AUDIO)])]
}
