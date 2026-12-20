import { describe, expect, it } from 'vitest'
import { toPron } from '@/lib/learn/pron'
import { CATEGORIES } from '@/lib/de/content'
import { EN_CATEGORIES } from '@/lib/en/content'
import { pronunciationKey } from '@/lib/de/speech-texts'
import DE_PRON from '@/lib/de/pron.json'
import EN_PRON from '@/lib/en/pron.json'

describe('toPron — German', () => {
  it('splits syllables, marks stress in capitals and long vowels doubled', () => {
    expect(toPron('dɛɾ bˈɑːnhoːf', 'de')).toEqual(['dèr BAAN-hoof', '/dɛʁ ˈbaːnhoːf/'])
    expect(toPron('diː brˈøːtçən', 'de')).toEqual(['dii BRÖÖT-chen', '/diː ˈbʁøːtçən/'])
  })
  it('keeps legal onsets together (schw, schr, str)', () => {
    expect(toPron('diː ɡəʃvˈɪstɜ', 'de')[0]).toBe('dii ge-SYVIS-ta')
    expect(toPron('ʃtrˈɑːsə', 'de')[0]).toBe('SYTRAA-se')
  })
  it('vocalises r after a long vowel and -er', () => {
    expect(toPron('fˈɑːtɜ', 'de')).toEqual(['FAA-ta', '/ˈfaːtɐ/'])
    expect(toPron('ˈuːɾ', 'de')).toEqual(['uua', '/uːɐ̯/'])
  })
  it('devoices before a voiceless consonant and keeps affricates whole', () => {
    expect(toPron('mˈɛːdçən', 'de')[0]).toBe('MÈÈT-chen')
    expect(toPron('tsˈuːk', 'de')).toEqual(['tsuuk', '/t͡suːk/'])
  })
  it('treats pf / tsch as one sound only where the spelling has them', () => {
    expect(toPron('ˈapfˌɑːrən', 'de', 'abfahren')[0]).toBe('AP-faa-ren')
    expect(toPron('ˈapfəl', 'de', 'Apfel')[0]).toBe('A-pfel')
    expect(toPron('dˈɔøtʃ', 'de', 'deutsch')[0]).toBe('doic')
    expect(toPron('ɛnt-ʃˈʊldɪɡən', 'de', 'entschuldigen')[0]).toBe('ènt-SYUL-di-gen')
  })
  it('handles English loans and nasal vowels', () => {
    expect(toPron('das (en)bˈeɪbi(de)', 'de')[0]).toBe('das BÉI-bi')
    expect(toPron('rɛstoːrˈɑ̃', 'de')[0]).toBe('rès-too-RANG')
  })
})

describe('toPron — English', () => {
  it('uses British vowels and onsets', () => {
    expect(toPron('ɹɪkwˈaɪəmənts', 'en')).toEqual(['ri-KWAI-e-ments', '/rɪˈkwaɪəmənts/'])
    expect(toPron('kˈat', 'en')).toEqual(['kat', '/kæt/'])
    expect(toPron('nˈɜːs', 'en')[0]).toBe('nöös')
    expect(toPron('θˈɔːt', 'en')[0]).toBe('thoot')
  })
  it('keeps "ts" as two sounds and drops espeak glides', () => {
    expect(toPron('kˈats', 'en')[1]).toBe('/kæts/')
    expect(toPron('fɪʲˈɒnseɪ', 'en')[0]).toBe('fi-ON-séi')
  })
})

describe('pron.json', () => {
  it('covers every German and English headword, including contextual readings', () => {
    for (const [categories, guides] of [[CATEGORIES, DE_PRON], [EN_CATEGORIES, EN_PRON]] as const) {
      for (const c of Object.values(categories).flat()) {
        for (const word of c.words) expect(guides, word.de).toHaveProperty([pronunciationKey(word)])
      }
    }
  })
  it('preserves German compound boundaries, consonant clusters and verb stress', () => {
    expect(DE_PRON['der Familienstand'][1]).toContain('ʃtant')
    expect(DE_PRON['der Erwachsene'][1]).toContain('vaksənə')
    expect(DE_PRON['die Postleitzahl'][0]).toBe('dii POST-lait-tsaal')
    expect(DE_PRON.wohin[1]).toBe('/voːˈhɪn/')
    expect(DE_PRON.zumachen[0]).toBe('TSUU-ma-khen')
  })
  it('respellings use only letters a learner can read', () => {
    for (const p of [DE_PRON, EN_PRON]) for (const [k, [say]] of Object.entries(p as unknown as Record<string, [string, string]>)) expect(say, k).toMatch(/^[a-zA-ZéèüöÉÈÜÖ' -]+$/)
  })
})
