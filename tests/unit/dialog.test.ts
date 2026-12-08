import { describe, expect, it } from 'vitest'
import { lineKey, markWords, wordsUsed } from '@/lib/learn/dialog'
import { CATEGORIES, type Word } from '@/lib/de/content'
import { DIALOGS } from '@/lib/de/dialogs'
import AUDIO from '@/lib/de/dialog-audio.json'

const w = (de: string, extra: Partial<Word> = {}): Word => ({ de, id: de, kind: 'other', example: '', exampleId: '', ...extra })
const marked = (text: string, words: Word[]) => markWords(text, words).map((p) => (p.w ? `[${p.t}]` : p.t)).join('')

describe('markWords', () => {
  it('finds inflected forms, keeps punctuation outside', () => {
    const words = [w('wohnen', { kind: 'verb' }), w('Kind', { kind: 'noun' }), w('Sprache', { kind: 'noun' })]
    expect(marked('Ich wohne hier. Die Kinder?', words)).toBe('Ich [wohne] hier. Die [Kinder]?')
    expect(marked('Welche Sprachen?', words)).toBe('Welche [Sprachen]?')
  })
  it('matches multi-word entries as one piece and before their parts', () => {
    const words = [w('Tag', { kind: 'noun' }), w('Guten Tag')]
    expect(marked('Guten Tag, Herr Lang! Ein schöner Tag.', words)).toBe('[Guten Tag], Herr Lang! Ein schöner [Tag].')
  })
  it('uses irregular verb forms from `forms`', () => {
    const words = [w('sprechen', { kind: 'verb', forms: 'er spricht · hat gesprochen' })]
    expect(marked('Sprichst du Deutsch? Ich habe gesprochen.', words)).toBe('[Sprichst] du Deutsch? Ich habe [gesprochen].')
  })
  it('does not tag short words inside longer ones', () => {
    expect(marked('Das ist alles.', [w('alt', { kind: 'adj' })])).toBe('Das ist alles.')
  })
  it('rebuilds the exact text', () => {
    const t = 'Hallo! Wie geht’s, Frau Schmidt? – Gut, danke.'
    expect(markWords(t, [w('danke'), w('Hallo')]).map((p) => p.t).join('')).toBe(t)
  })
})

describe('German dialogs', () => {
  const decks = CATEGORIES.a1
  it('every deck has two dialogs', () => {
    for (const c of decks) expect(DIALOGS[c.slug]?.length, c.slug).toBe(2)
  })
  it('each dialog uses the deck words and is speakable', () => {
    for (const c of decks)
      for (const d of DIALOGS[c.slug] ?? []) {
        expect(wordsUsed(d, c.words).length, `${c.slug}: ${d.title}`).toBeGreaterThanOrEqual(6)
        expect(d.lines.length, d.title).toBeGreaterThanOrEqual(6)
        for (const l of d.lines) {
          expect(l.id.trim(), l.text).not.toBe('')
          expect(l.text, d.title).not.toMatch(/[()/\[\]{}<>*_#]|z\.B\./)
        }
      }
  })
  it('every line has a recording (once the audio is built)', () => {
    const audio = AUDIO as Record<string, string>
    if (!Object.keys(audio).length) return
    for (const ds of Object.values(DIALOGS)) for (const d of ds) for (const l of d.lines) expect(audio[lineKey(d[l.who].voice, l.text)], l.text).toBeTruthy()
  })
})
