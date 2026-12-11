import { describe, expect, it } from 'vitest'
import { DIALOGS } from '@/lib/ja/dialogs'
import { JA_CATEGORIES } from '@/lib/ja/content'
import { JA_LEVELS } from '@/lib/ja/levels'
import { markWords, wordsUsed } from '@/lib/learn/dialog'

const KANJI = /[㐀-䶿一-鿿豈-﫿々〆ヶ]/

const decks = JA_LEVELS.filter((lv) => lv.id !== 'kana').flatMap((lv) =>
  JA_CATEGORIES[lv.id].map((c) => ({ ...c, level: lv.id })),
)

describe('Japanese dialogs', () => {
  it('has a dialog for every vocabulary deck', () => {
    for (const d of decks) expect(DIALOGS[d.slug], d.slug).toBeTruthy()
  })
  it('writes lines in kana and uses at least three deck words', () => {
    for (const d of decks)
      for (const dia of DIALOGS[d.slug]) {
        for (const l of dia.lines) {
          expect(l.text, `${d.slug}/${l.text}`).not.toMatch(KANJI)
          expect(l.id, l.text).toBeTruthy()
        }
        expect(wordsUsed(dia, d.words, 'ja').length, d.slug).toBeGreaterThanOrEqual(3)
      }
  })
  it('word marking keeps the line intact', () => {
    for (const d of decks)
      for (const dia of DIALOGS[d.slug])
        for (const l of dia.lines) {
          expect(markWords(l.text, d.words, 'ja').map((p) => p.t).join(''), l.text).toBe(l.text)
        }
  })
})
