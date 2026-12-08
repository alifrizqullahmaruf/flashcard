import { describe, expect, it } from 'vitest'
import { lineKey, markWords, wordsUsed } from '@/lib/learn/dialog'
import { CATEGORIES, type Word } from '@/lib/de/content'
import { DIALOGS } from '@/lib/de/dialogs'
import AUDIO from '@/lib/de/dialog-audio.json'
import { EN_CATEGORIES } from '@/lib/en/content'
import { DIALOGS as EN_DIALOGS } from '@/lib/en/dialogs'
import EN_AUDIO from '@/lib/en/dialog-audio.json'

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

const markedEn = (text: string, words: Word[]) => markWords(text, words, 'en').map((p) => (p.w ? `[${p.t}]` : p.t)).join('')

describe('markWords (English)', () => {
  it('finds regular forms: -s, -ed, -ing, y → ies, doubled consonants, British -ll-', () => {
    const words = [w('book', { kind: 'verb' }), w('city', { kind: 'noun' }), w('stop', { kind: 'verb' }), w('travel', { kind: 'verb' }), w('make', { kind: 'verb' })]
    expect(markedEn('I booked two cities, stopped, travelled and kept making plans.', words)).toBe('I [booked] two [cities], [stopped], [travelled] and kept [making] plans.')
  })
  it('lowercase nouns count, and possessive ’s is part of the word', () => {
    expect(markedEn('The manager’s office.', [w('manager', { kind: 'noun' })])).toBe('The [manager’s] office.')
  })
  it('matches phrases with an inflected part and irregular forms from `forms`', () => {
    const words = [w('book a table', { kind: 'other' }), w('take over', { kind: 'verb', forms: 'took over · taken over' })]
    expect(markedEn('We booked a table before they took over.', words)).toBe('We [booked a table] before they [took over].')
  })
  it('treats a straight apostrophe in a deck entry like the curly one in dialogs', () => {
    expect(markedEn('I haven’t heard. It’s fine.', [w("haven't"), w("it's")])).toBe('I [haven’t] heard. [It’s] fine.')
  })
  it('does not tag short words inside longer ones', () => {
    expect(markedEn('Ant and art.', [w('an')])).toBe('Ant and art.')
  })
})

describe('English dialogs', () => {
  const decks = Object.values(EN_CATEGORIES).flat()
  it('every deck has two dialogs', () => {
    for (const c of decks) expect(EN_DIALOGS[c.slug]?.length, c.slug).toBe(2)
  })
  it('each dialog uses the deck words and is speakable', () => {
    for (const c of decks)
      for (const d of EN_DIALOGS[c.slug] ?? []) {
        expect(wordsUsed(d, c.words, 'en').length, `${c.slug}: ${d.title}`).toBeGreaterThanOrEqual(8)
        expect(d.lines.length, d.title).toBeGreaterThanOrEqual(6)
        expect(d.a.voice, d.title).not.toBe(d.b.voice)
        for (const l of d.lines) {
          expect(l.id.trim(), l.text).not.toBe('')
          expect(l.text, d.title).not.toMatch(/[()/\[\]{}<>*_#']|e\.g\./)
        }
      }
  })
  it('every line has a recording (once the audio is built)', () => {
    const audio = EN_AUDIO as Record<string, string>
    if (!Object.keys(audio).length) return
    for (const ds of Object.values(EN_DIALOGS)) for (const d of ds) for (const l of d.lines) expect(audio[lineKey(d[l.who].voice, l.text)], l.text).toBeTruthy()
  })
})
