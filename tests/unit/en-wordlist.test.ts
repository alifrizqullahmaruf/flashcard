import { describe, expect, it } from 'vitest'
import { WORDLIST } from '@/lib/en/wordlist'

describe('English word list (NGSL Project, CC BY-SA 4.0)', () => {
  it('has the three official lists with their published sizes', () => {
    const count = (k: 'ngsl' | 'bsl' | 'spoken') => WORDLIST.filter((w) => w[k] != null).length
    expect(count('ngsl')).toBeGreaterThanOrEqual(2800) // NGSL 1.2: 2,809
    expect(count('bsl')).toBeGreaterThanOrEqual(1700) // BSL 1.20: ~1,700
    expect(count('spoken')).toBeGreaterThanOrEqual(700) // NGSL-Spoken 1.2: 721
  })
  it('headwords are unique, lower-case and sorted', () => {
    const ws = WORDLIST.map((w) => w.w)
    expect(new Set(ws).size).toBe(ws.length)
    expect(ws.every((w) => w === w.toLowerCase())).toBe(true)
    expect([...ws].sort((a, b) => a.localeCompare(b))).toEqual(ws)
  })
  it('contains everyday GT work words', () => {
    const has = new Set(WORDLIST.map((w) => w.w))
    for (const w of ['apply', 'interview', 'rent', 'landlord', 'salary', 'contract']) expect(has.has(w), w).toBe(true)
  })
})
