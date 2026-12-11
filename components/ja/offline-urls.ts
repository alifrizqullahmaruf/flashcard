import { JA_CATEGORIES } from '@/lib/ja/content'
import { EXAM_SECTIONS } from '@/lib/ja/exam'
import { JA_GRAMMAR, JA_PRACTICE } from '@/lib/ja/grammar'
import { JA_LEVELS } from '@/lib/ja/levels'

/**
 * Everything Klar Japanese needs offline: pages (decks, kana table, grammar lessons + practice,
 * JFT simulation). There is no recorded audio yet — the device voice (ja-JP) needs no download.
 */
export function jaOfflineUrls(): string[] {
  const pages = ['/ja', '/mulai', '/ja/offline', '/ja/hari-ini', '/ja/kartu', '/ja/kana', '/ja/konteks', '/ja/materi', '/ja/progress', '/ja/tes', '/ja/tes/simulasi', '/ja/kredit']
  for (const s of EXAM_SECTIONS) pages.push(`/ja/tes/latihan/${s.id}`)
  for (const lv of JA_LEVELS) for (const c of JA_CATEGORIES[lv.id]) pages.push(`/ja/kartu/${lv.id}/${c.slug}`)
  for (const lv of JA_GRAMMAR)
    for (const t of lv.topics) {
      pages.push(`/ja/materi/${lv.id}/${t.slug}`)
      if (JA_PRACTICE[lv.id]?.[t.slug]) pages.push(`/ja/materi/${lv.id}/${t.slug}/latihan`)
    }
  return pages
}
