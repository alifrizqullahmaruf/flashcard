import { describe, expect, it } from 'vitest'
import { statSync } from 'node:fs'
import { join } from 'node:path'
import { DIALOGS } from '@/lib/ja/dialogs'
import DIALOG_AUDIO from '@/lib/ja/dialog-audio.json'
import { JA_CATEGORIES } from '@/lib/ja/content'
import { JA_LEVELS } from '@/lib/ja/levels'
import { lineKey, markWords, wordsUsed } from '@/lib/learn/dialog'

const KANJI = /[㐀-䶿一-鿿豈-﫿々〆ヶ]/

const decks = JA_LEVELS.filter((lv) => lv.id !== 'kana').flatMap((lv) =>
  JA_CATEGORIES[lv.id].map((c) => ({ ...c, level: lv.id })),
)

describe('Japanese dialogs', () => {
  it('has a dialog for every vocabulary deck', () => {
    for (const d of decks) expect(DIALOGS[d.slug], d.slug).toBeTruthy()
  })
  it('pairs kana lines with romaji, Indonesian and speech text and uses at least three deck words', () => {
    for (const d of decks)
      for (const dia of DIALOGS[d.slug]) {
        for (const l of dia.lines) {
          expect(l.text, `${d.slug}/${l.text}`).not.toMatch(KANJI)
          expect(l.romaji, l.text).toMatch(/^\p{Script=Latin}[\p{Script=Latin}\s.,!?'’-]*$/u)
          expect(l.id, l.text).toBeTruthy()
          expect(l.speech, l.text).toMatch(/[。？！]$/)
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

  it('ships an audio clip for every Japanese dialog line', () => {
    const manifest: Record<string, string> = DIALOG_AUDIO
    for (const dialog of Object.values(DIALOGS).flat()) {
      for (const { who, text } of dialog.lines) {
        const path = manifest[lineKey(dialog[who].voice, text)]
        expect(path, text).toMatch(/^\/audio\/ja\/dialog\/[a-f0-9]{16}\.mp3$/)
        expect(statSync(join('public', path)).size, text).toBeGreaterThan(1000)
      }
    }
  })
})
