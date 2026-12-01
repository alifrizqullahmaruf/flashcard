import { describe, expect, it } from 'vitest'
import { countWords, limitText, markGap, normAnswer, overLimit } from '@/lib/en/tes/check'
import { LISTENING, partAudioId, partNumbers } from '@/lib/en/tes/listening'
import { bandFor, markGroup, markPart, rawScore } from '@/lib/en/tes/listening/score'
import type { Group } from '@/lib/en/tes/listening/types'
import { validate } from '../../scripts/en-listening/validate'

const ONE = { words: 1, number: true }
const TWO = { words: 2, number: true }
const WORD = { words: 1, number: false }

describe('IELTS answer checking', () => {
  it('ignores case, trailing full stops, currency symbols and thousands commas; folds US spelling', () => {
    expect(normAnswer('  Kitchen. ')).toBe('kitchen')
    expect(normAnswer('£1,500')).toBe('1500')
    expect(markGap('COLOR', ['colour'], ONE)).toBe('correct')
    expect(markGap('Theater', ['theatre'], ONE)).toBe('correct')
  })

  it('wrong spelling is wrong', () => {
    expect(markGap('kitchin', ['kitchen'], ONE)).toBe('wrong')
  })

  it('counts words and numbers by IELTS rules', () => {
    expect(countWords('15 March')).toEqual({ words: 1, numbers: 1 })
    expect(countWords('check-in desk')).toEqual({ words: 2, numbers: 0 })
    expect(overLimit('15 March', ONE)).toBe(false) // ONE WORD AND/OR A NUMBER
    expect(overLimit('the kitchen', ONE)).toBe(true)
    expect(overLimit('15', WORD)).toBe(false)
    expect(overLimit('15 March', WORD)).toBe(true) // ONE WORD ONLY
    expect(overLimit('blue plastic box', TWO)).toBe(true)
  })

  it('an answer over the word limit is wrong even if it contains the key', () => {
    expect(markGap('a kitchen', ['kitchen'], ONE)).toBe('over-limit')
    expect(markGap('', ['kitchen'], ONE)).toBe('blank')
  })

  it('prints the limit as on the test paper', () => {
    expect(limitText(ONE)).toBe('ONE WORD AND/OR A NUMBER')
    expect(limitText(WORD)).toBe('ONE WORD ONLY')
    expect(limitText(TWO)).toBe('NO MORE THAN TWO WORDS AND/OR A NUMBER')
  })

  it('choose TWO: one mark per right letter, in any order', () => {
    const g: Group = { kind: 'multi', instruction: '', n: [21, 22], text: '', options: ['a', 'b', 'c', 'd', 'e'], answer: ['B', 'D'], explain: '' }
    expect(rawScore(markGroup(g, { 21: 'D', 22: 'B' }))).toBe(2)
    expect(rawScore(markGroup(g, { 21: 'B', 22: 'C' }))).toBe(1)
    expect(rawScore(markGroup(g, {}))).toBe(0)
  })

  it('raw score → band uses the indicative table', () => {
    expect(bandFor(30)).toBe(7)
    expect(bandFor(23)).toBe(6)
    expect(bandFor(40)).toBe(9)
  })
})

describe('Listening tests content', () => {
  it('has 2 sets, each 4 parts with questions 1–40', () => {
    expect(LISTENING.map((t) => t.id)).toEqual(['s1', 's2'])
    for (const t of LISTENING) expect(t.parts.flatMap(partNumbers)).toEqual(Array.from({ length: 40 }, (_, i) => i + 1))
  })

  it('passes the content validator', () => {
    expect(validate().filter((p) => p.level === 'ERROR').map((p) => `${p.where}: ${p.msg}`)).toEqual([])
  })

  it('every listed answer is marked correct, and a blank test scores 0', () => {
    for (const t of LISTENING)
      for (const p of t.parts) {
        expect(rawScore(markPart(p, {}))).toBe(0)
        for (const g of p.groups) {
          if (g.kind !== 'gap') continue
          for (const it of g.items) for (const a of it.answer) expect(markGap(a, it.answer, g.limit), `${t.id} q${it.n} "${a}"`).toBe('correct')
        }
      }
  })

  it('every part has a recording with a start time for each script line', async () => {
    const audio = (await import('@/lib/en/listening-audio.json')).default as Record<string, { src: string; marks: number[] }>
    for (const t of LISTENING)
      for (const p of t.parts) {
        const clip = audio[partAudioId(t.id, p.n)]
        expect(clip, `${t.id} part ${p.n}: run scripts/en-audio/collect-listening.ts + listening.py`).toBeTruthy()
        expect(clip.marks.length).toBe(p.script.length)
      }
  })
})
