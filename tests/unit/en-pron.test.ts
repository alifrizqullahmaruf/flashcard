import { describe, expect, it } from 'vitest'
import EN_PRON from '@/lib/en/pron.json'

const pronunciation: Record<string, string[]> = EN_PRON

describe('British English card pronunciation', () => {
  it('distinguishes the travel noun from the technology verb in both guides', () => {
    expect(pronunciation.upgrade).toEqual(['AP-gréid', '/ˈʌpɡreɪd/'])
    expect(pronunciation['upgrade|verb']).toEqual(['ap-GRÉID', '/ʌpˈɡreɪd/'])
  })

  it('uses verb stress and endings without changing noun phrases', () => {
    expect(pronunciation.increase).toEqual(['in-KRIIS', '/ɪnˈkriːs/'])
    expect(pronunciation['rent increase'][1]).toBe('/rɛnt ˈɪŋkriːs/')
    expect(pronunciation.graduate).toEqual(['GRAJ-u-éit', '/ˈɡrædʒueɪt/'])
    expect(pronunciation['graduate scheme'][1]).toBe('/ˈɡrædʒuət skiːm/')
    expect(pronunciation.transfer[1]).toBe('/trænsˈfɜː/')
    expect(pronunciation['airport transfer'][1]).toBe('/ˈeəpɔːt ˈtrænsfɜː/')
  })

  it.each([
    ['refund', '/ˈriːfʌnd/'],
    ['buffet', '/ˈbʊfeɪ/'],
    ['object to', '/əbˈdʒɛkt tuː/'],
    ['close down', '/kləʊz daʊn/'],
    ['underestimate', '/ˌʌndəˈrɛstɪmeɪt/'],
    ['coursework', '/ˈkɔːswɜːk/'],
    ['Ms', '/mɪz/'],
    ['A&E', '/eɪ ənd iː/'],
    ['boarding pass', '/ˈbɔːdɪŋ pɑːs/'],
    ['thirteen', '/ˌθɜːˈtiːn/'],
    ['thirty', '/ˈθɜːti/'],
  ])('selects the course reading of %s', (key, ipa) => {
    expect(pronunciation[key][1]).toBe(ipa)
  })
})
