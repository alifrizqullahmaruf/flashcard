import { describe, expect, it } from 'vitest'
import { foldEn, toUK } from '@/lib/en/spelling'

describe('UK and US spelling are both accepted (IELTS rule)', () => {
  it('maps common US spellings to UK', () => {
    expect(['color', 'center', 'organize', 'realization', 'analyze', 'traveled', 'canceling', 'program', 'neighbors', 'enroll'].map(toUK)).toEqual([
      'colour', 'centre', 'organise', 'realisation', 'analyse', 'travelled', 'cancelling', 'programme', 'neighbours', 'enrol',
    ])
  })
  it('leaves normal words alone (no false "corrections")', () => {
    expect(['size', 'prize', 'seize', 'meter', 'citizen', 'rent', 'landlord', 'apply'].map(toUK)).toEqual(['size', 'prize', 'seize', 'metre', 'citizen', 'rent', 'landlord', 'apply'])
  })
  it('folds whole answers: case, punctuation and spelling', () => {
    expect(foldEn('The Theater opens at the Center.')).toBe(foldEn('the theatre opens at the centre'))
    expect(foldEn('I traveled')).toBe(foldEn('I travelled'))
    expect(foldEn('recieve')).not.toBe(foldEn('receive')) // real misspellings still fail
  })
})
