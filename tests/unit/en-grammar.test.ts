import { describe, expect, it } from 'vitest'
import { EN_GRAMMAR, EN_PRACTICE, getEnPractice } from '@/lib/en/grammar'
import { validate } from '../../scripts/en-grammar/validate'
import { lessonExamples, lessonSpeech, matchSpeakable, pairSpeech, solution } from '@/lib/de/speech-texts'
import { enAudioKey } from '@/lib/en/speech'
import { foldEn } from '@/lib/en/spelling'

describe('Klar English grammar (Materi)', () => {
  it('has the 11 planned topics in plan order, each with a lesson and practice', () => {
    expect(EN_GRAMMAR.flatMap((l) => l.topics.map((t) => `${l.id}/${t.slug}`))).toEqual([
      'b1/plural',
      'b1/tenses',
      'b1/articles',
      'b1/agreement',
      'b1/prepositions',
      'b2/complex',
      'b2/passive',
      'b2/modals',
      'b2/verbpatterns',
      'b2/comparatives',
      'b2/formal',
    ])
    for (const l of EN_GRAMMAR) for (const t of l.topics) expect(t.body && getEnPractice(l.id, t.slug), t.slug).toBeTruthy()
  })

  it('passes the content validator with no errors', () => {
    const errors = validate().filter((p) => p.level === 'ERROR')
    expect(errors.map((e) => `${e.where}: ${e.msg}`)).toEqual([])
  })

  it('accepts every listed answer for gaps after the course folding (UK/US spelling, case, apostrophes)', () => {
    for (const topics of Object.values(EN_PRACTICE))
      for (const p of Object.values(topics))
        for (const ex of p.items)
          if (ex.type === 'gap') for (const a of ex.answer) expect(foldEn(a.toLowerCase()), a).toBe(foldEn(a.toLowerCase().replace(/’/g, "'")))
  })
})

describe('English grammar audio', () => {
  it('every lesson example, answer sentence and matched item has a recording', async () => {
    const manifest = (await import('@/lib/en/audio-manifest.json')).default as Record<string, { tts: string }>
    const texts: string[] = []
    for (const lv of EN_GRAMMAR) for (const t of lv.topics) if (t.body) for (const [en] of lessonExamples(t.body)) texts.push(lessonSpeech(en))
    for (const topics of Object.values(EN_PRACTICE))
      for (const p of Object.values(topics))
        for (const ex of p.items) {
          const s = solution(ex)
          if (s) texts.push(s)
          if (ex.type === 'match') for (const [l] of ex.pairs) if (matchSpeakable(l)) texts.push(pairSpeech(l))
        }
    const missing = texts.map(enAudioKey).filter((k) => k && !manifest[k])
    expect(missing.length, `run scripts/en-audio/collect.ts + build.py --course en (e.g. ${missing.slice(0, 3).join(' | ')})`).toBe(0)
  })
})
