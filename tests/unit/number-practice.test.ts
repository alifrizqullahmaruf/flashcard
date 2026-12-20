// @vitest-environment jsdom
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import CardGroupStudy from '@/components/learn/CardGroupStudy'
import { DeckProgressBar } from '@/components/learn/CourseProgress'
import { CourseProvider, DE_COURSE, type CourseApi } from '@/components/learn/course'
import { EN_COURSE } from '@/components/en/course'
import { JA_COURSE } from '@/components/ja/course'
import { DE_GROUPS } from '@/lib/de/card-groups'
import { EN_GROUPS } from '@/lib/en/card-groups'
import { JA_GROUPS } from '@/lib/ja/card-groups'
import { getCategory } from '@/lib/de/content'
import { getEnCategory } from '@/lib/en/content'
import { getJaCategory } from '@/lib/ja/content'
import { review as reviewWord } from '@/lib/learn/srs'
import { numberGroups } from '@/lib/de/number-groups'
import { groupsFor, selectGroup } from '@/lib/learn/card-groups'
import { getDueAll, getStreak, newLeftToday, newToday, review } from '@/lib/de/progress'
import { spoken } from '@/lib/de/speech-texts'
import zahlen from '@/lib/de/vocab/a1/zahlen'
import { getDailyLog } from '@/lib/learn/engagement'

let host: HTMLDivElement
let root: Root

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-11-24T09:00:00'))
  localStorage.clear()
  host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
  localStorage.clear()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function wordsOf(group: string) {
  return selectGroup(zahlen, numberGroups, group)!.words
}

const sources = {
  de: [getCategory, DE_GROUPS],
  en: [getEnCategory, EN_GROUPS],
  ja: [getJaCategory, JA_GROUPS],
} as const

function openSelection(api: CourseApi, level: string, slug: string, group: string) {
  if (!vi.isMockFunction(api.speaker.speak)) vi.spyOn(api.speaker, 'speak').mockReturnValue(false)
  const [getCat, catalog] = sources[api.course]
  const parent = getCat(level, slug)!
  const { title, words } = selectGroup(parent, groupsFor(catalog, level, slug), group)!
  const study = createElement(CardGroupStudy, {
    course: api.course, level, levelLabel: level.toUpperCase(), selection: { ...parent, words }, group, title,
  })
  act(() => root.render(createElement(CourseProvider, { value: api, children: study })))
  return words
}

function openGroup(group: string) {
  openSelection(DE_COURSE, 'a1', 'zahlen', group)
}

function click(label: string) {
  const button = [...host.querySelectorAll('button')].find((b) => b.textContent?.trim() === label)
  if (!button || button.disabled) throw new Error(`Cannot click ${label}: ${host.textContent}`)
  act(() => button.click())
}

function grade(label: 'Hafal' | 'Lupa' | 'Sulit') {
  click(label)
  act(() => { vi.advanceTimersByTime(260) })
}

function typeAnswer(answer: string) {
  const input = host.querySelector('input')!
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, answer)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

function expectMoneyDeck() {
  expect(host.textContent).toContain('1 / 5')
  expect(host.querySelector('.flip-face:not([inert]) .de-word')?.textContent).toBe('der Euro')
  expect(host.textContent).not.toContain('istirahat')
}

const euro = () => JSON.parse(localStorage.getItem('de:srs:a1:zahlen')!).Euro

describe('course-specific practice snapshots', () => {
  it.each([
    [EN_COURSE, 'b1', 'time-numbers', 'nama-bulan'],
    [JA_COURSE, 'a1', 'angka-waktu', 'angka-1-10'],
  ] as const)('isolates case %# from identical German keys and other groups', (api, level, slug, group) => {
    const words = openSelection(api, level, slug, group)
    const parent = sources[api.course][0](level, slug)!
    const outside = parent.words.find((w) => !words.includes(w))!
    const deKey = `de:srs:${level}:${slug}`
    act(() => {
      for (const w of words.slice(0, 2)) reviewWord('de', level, slug, w.de, 'hafal')
      api.review(level, slug, outside.de, 'hafal')
    })
    const before = localStorage.getItem(deKey)
    click('Sesi Pintar')
    expect(host.textContent).toContain('Kenali kata')
    expect(host.textContent).not.toMatch(/Artikel|Dialog/)
    click('Flashcard')
    grade('Hafal')
    grade('Hafal')
    click('Sesi Pintar')
    expect(host.textContent).toContain('Pilih arti')
    const answers = [...host.querySelectorAll('.grid-cols-1 button')].map((b) => b.textContent)
    expect(answers.sort()).toEqual(words.slice(0, 2).map((w) => w.id).sort())
    expect(localStorage.getItem(deKey)).toBe(before)
  })
})

describe('thematic practice', () => {
  it('shares Name with the full category and Hari ini, without carrying over the retry queue', () => {
    openSelection(DE_COURSE, 'a1', 'person', 'identitas-usia')
    expect(host.textContent).toContain('1 / 9')
    expect(host.querySelector('.flip-face:not([inert]) .de-word')?.textContent).toBe('der Name')
    expect(host.textContent).toContain('Artikel')
    expect(host.textContent).not.toContain('Dialog')
    grade('Lupa')
    const stored = JSON.parse(localStorage.getItem('de:srs:a1:person')!)
    expect(stored.Name.lastGrade).toBe('lupa')
    expect(host.querySelector('[aria-expanded]')?.textContent).toContain('8Baru1Belajar')
    for (let i = 0; i < 8; i++) grade('Hafal')
    expect(host.textContent).toContain('10 / 10')
    expect(host.querySelector('.flip-face:not([inert]) .de-word')?.textContent).toBe('der Name')
    vi.setSystemTime(new Date(stored.Name.due))
    expect(getDueAll()).toContainEqual({ level: 'a1', cat: 'person', word: 'Name' })
    openSelection(DE_COURSE, 'a1', 'person', 'semua')
    expect(host.textContent).toContain('1 / 47')
    expect(host.textContent).toContain('Dialog')
    expect(host.querySelector('[aria-expanded]')?.textContent).toContain('38Baru9Belajar')
    expect(JSON.parse(localStorage.getItem('de:srs:a1:person')!).Name).toEqual(stored.Name)
    openSelection(DE_COURSE, 'a1', 'verben', 'kemampuan-izin-keinginan')
    expect(host.textContent).not.toMatch(/Artikel|Dialog/)
  })

  it('counts the same mature word in the group and full-deck progress bars', () => {
    for (let i = 0; i < 3; i++) {
      review('a1', 'person', 'Name', 'hafal')
      vi.setSystemTime(new Date(JSON.parse(localStorage.getItem('de:srs:a1:person')!).Name.due))
    }
    for (const group of ['identitas-usia', 'semua']) {
      const words = openSelection(DE_COURSE, 'a1', 'person', group)
      expect(host.querySelector('[aria-expanded]')?.textContent).toContain('1Hafal')
      act(() => root.render(createElement(DeckProgressBar, {
        level: 'a1', cat: { slug: 'person', words: words.map((w) => w.de) },
      })))
      expect(host.querySelector('span span')?.getAttribute('style')).toContain(group === 'semua' ? '2%' : '11%')
    }
  })

  it('finishes English months in rounds of 5/5/2, repeats and restarts without a quota', () => {
    const words = openSelection(EN_COURSE, 'b1', 'time-numbers', 'nama-bulan')
    expect(host.textContent).toContain('1 / 12')
    click('Sesi Pintar')
    for (const [index, end] of [5, 10, 12].entries()) {
      const start = index * 5
      finishFreshRound(words.slice(start, end), `Ronde ${index + 1} dari 3 · Kata ${start + 1}–${end} dari 12`)
      if (index < 2) click('Lanjut ronde berikutnya')
    }
    expect(EN_COURSE.newLeftToday()).toBe(0)
    expect(Object.keys(localStorage).filter((k) => k.includes(':srs:'))).toEqual(['en:srs:b1:time-numbers'])
    expect(Object.keys(JSON.parse(localStorage.getItem('en:srs:b1:time-numbers')!)).sort()).toEqual(words.map((w) => w.de).sort())
    click('Ulangi ronde')
    expect(host.textContent).toContain('Ronde 3 dari 3 · Kata 11–12 dari 12')
    expect(host.textContent).not.toContain('Sesi selesai!')
    for (const answer of ['November', 'Desember', 'November', 'December']) {
      expect(host.querySelectorAll('.grid-cols-1 button')).toHaveLength(4)
      click(answer)
      click('Lanjut')
    }
    for (const answer of ['November', 'December']) {
      typeAnswer(answer)
      click('Cek jawaban')
      click('Lanjut')
    }
    expect(host.textContent).toContain('100%')
    click('Mulai dari awal')
    expect(host.textContent).toContain('Ronde 1 dari 3')
    expect(host.textContent).toContain('Pilih arti')
    openSelection(EN_COURSE, 'b1', 'time-numbers', 'semua')
    expect(host.textContent).toContain('1 / 97')
    expect(host.textContent).toContain('Dialog')
    expect(host.textContent).not.toMatch(/Artikel|Pilih arti|Sesi selesai/)
  })

  it.each([
    ['a1', 'angka-waktu', 'angka-1-10', '一', 'ichi', 24],
    ['kana', 'hiragana', 'vokal-baris-k', 'あ', 'a', 46],
  ] as const)('accepts romaji and stores only Japanese grades for %s', async (level, slug, group, word, input, total) => {
    openSelection(JA_COURSE, level, slug, group)
    expect(host.textContent).toContain('1 / 10')
    await act(async () => click('Sesi Pintar'))
    expect(host.querySelector('.de-word')?.textContent).toContain(word)
    if (level === 'a1') expect(host.querySelector('.de-word rt')?.textContent).toBe('いち')
    click('Flashcard')
    click('Ketik')
    typeAnswer(input)
    click('Periksa')
    expect(host.textContent).toContain('Tepat! · saran: Hafal')
    grade('Hafal')
    const key = `ja:srs:${level}:${slug}`
    expect(Object.keys(localStorage).filter((k) => k.includes(':srs:'))).toEqual([key])
    expect(JSON.parse(localStorage.getItem(key)!)[word].lastGrade).toBe('hafal')
    await act(async () => { openSelection(JA_COURSE, level, slug, 'semua') })
    expect(host.textContent).toContain(`1 / ${total}`)
    expect(host.textContent?.includes('Dialog')).toBe(level !== 'kana')
    expect(host.textContent).not.toContain('Artikel')
  })

  it.each([
    [DE_COURSE, 'a1', 'person'],
    [EN_COURSE, 'b1', 'time-numbers'],
    [JA_COURSE, 'a1', 'angka-waktu'],
  ] as const)('keeps semua available after grading the full deck (case %#)', (api, level, slug) => {
    const cat = sources[api.course][0](level, slug)!
    for (const w of cat.words) api.review(level, slug, w.de, 'hafal')
    expect(api.newLeftToday()).toBe(0)
    openSelection(api, level, slug, 'semua')
    expect(host.textContent).toContain(`1 / ${cat.words.length}`)
    click('Sesi Pintar')
    expect(host.textContent).toContain('Ronde 1 dari')
    expect(host.textContent).toContain('Pilih arti')
    expect(host.textContent).not.toMatch(/Target|Review berikutnya|istirahat/)
  })
})

describe('Angka flashcards', () => {
  it.each(['Ingat', 'Ketik'])('shows one numeral without a second translation in %s', (mode) => {
    openGroup('1-100')
    click(mode)
    const front = '.flip-face:not([inert])'
    expect(host.querySelector(front)?.textContent?.match(/\d+/g)).toEqual(['1'])
    for (const word of wordsOf('1-100').slice(0, 3)) {
      if (mode === 'Ketik') {
        typeAnswer(spoken(word))
        click('Periksa')
      }
      grade('Hafal')
    }
    const fourth = host.querySelector(front)!
    expect(fourth.textContent?.match(/\d+/g)).toEqual(['4'])
    expect(fourth.textContent).not.toContain('empat')
    expect(fourth.querySelector('[aria-hidden="true"]')?.textContent).not.toBe('4')
  })

  it('keeps the meaning of ordinals and the article hint for nouns', () => {
    openGroup('urutan')
    click('Ingat')
    expect(host.querySelector('.flip-face:not([inert])')?.textContent).toContain('pertama')
    openGroup('uang')
    const face = host.querySelector('.flip-face:not([inert])')!
    expect(face.textContent).toContain('euro')
    expect(face.textContent).toContain('Jawab lengkap dengan artikel')
  })

  it.each([4, 5])('shows all five cards with %i resting', (count) => {
    for (const w of wordsOf('uang').slice(0, count)) review('a1', 'zahlen', w.de, 'hafal')
    openGroup('uang')
    expectMoneyDeck()
  })

  it('opens both modes with no due cards or daily allowance', () => {
    for (const w of wordsOf('1-100')) review('a1', 'zahlen', w.de, 'hafal')
    expect(newLeftToday()).toBe(0)
    openGroup('1-100')
    expect(host.textContent).toContain('1 / 29')
    click('Sesi Pintar')
    expect(host.textContent).toContain('Ronde 1 dari 6 · Kata 1–5 dari 29')
    expect(host.textContent).toContain('Pilih arti')
    expect(host.textContent).not.toMatch(/Target|Review berikutnya|istirahat/)
  })

  function finishMoneyRound() {
    openGroup('uang')
    expect(newToday()).toBe(0)
    grade('Lupa')
    const due = euro().due
    for (let i = 0; i < 4; i++) grade('Hafal')
    expect(host.textContent).toContain('6 / 6')
    expect(host.textContent).toContain('der Euro')
    grade('Hafal')
    expect(host.textContent).toContain('Ronde selesai!')
    expect(host.textContent).toContain('Kamu bisa langsung mengulang. Nilaimu memperbarui saran di Hari ini.')
    expect(euro()).toMatchObject({ lastGrade: 'lupa', due })
    expect(getDailyLog('de')).toMatchObject({ session: 1, review: 5 })
    expect(getStreak().doneToday).toBe(true)
    click('Ulangi ronde')
    expectMoneyDeck()
    expect(getDailyLog('de').session).toBe(1)
    return due
  }

  it('preserves Lupa on the same-round retry and suggests Euro when due', () => {
    const due = finishMoneyRound()
    expect(getDueAll()).toEqual([])
    vi.setSystemTime(new Date(due))
    expect(getDueAll()).toContainEqual({ level: 'a1', cat: 'zahlen', word: 'Euro' })
    click('Flashcard')
    expectMoneyDeck()
  })

  it('allows a new round to regrade Euro without counting it as new again', () => {
    finishMoneyRound()
    expect(newToday()).toBe(5)
    grade('Hafal')
    expect(euro().lastGrade).toBe('hafal')
    expect(newToday()).toBe(5)
  })

  it('shares grades across overlapping groups and grades Ketik only after confirmation', () => {
    for (const group of ['1-10', '1-100']) {
      openGroup(group)
      click('Ketik')
      typeAnswer('eins')
      click('Periksa')
      expect(newToday()).toBe(group === '1-10' ? 0 : 1)
      grade('Hafal')
    }
    openGroup('semua')
    expect(host.textContent).toContain('1 / 49')
    expect(host.querySelector('[aria-checked="true"]')?.textContent).toBe('Ketik')
    expect(newToday()).toBe(1)
    expect(getDailyLog('de').review).toBe(2)
  })
})

// A fresh word has an introduction and a typing task, interleaved with other words.
function finishFreshRound(expected: typeof zahlen.words, label: string) {
  expect(host.textContent).toContain(label)
  const introduced: string[] = []
  for (let i = 0; i < expected.length * 2; i++) {
    if (host.textContent?.includes('Mengerti, lanjut')) {
      introduced.push(host.querySelector('.de-word')!.textContent!)
      click('Mengerti, lanjut')
    } else {
      const prompt = host.querySelector('.tab-fade-in .paper-card p')!.textContent
      const word = expected.find((w) => w.id === prompt)!
      typeAnswer(spoken(word))
      click('Cek jawaban')
      click('Lanjut')
    }
  }
  expect(introduced).toEqual(expected.map(spoken))
  expect(host.textContent).toContain('Sesi selesai!')
  expect(host.textContent).toContain(label)
  expect(host.textContent).toContain('100%')
  expect(host.textContent).not.toMatch(/Review berikutnya|Sesi berikutnya/)
}

describe('Angka Sesi Pintar', () => {
  it('introduces 1–100 in order across six rounds, even after the daily target', () => {
    openGroup('1-100')
    click('Sesi Pintar')
    const words = wordsOf('1-100')
    for (const [index, end] of [5, 10, 15, 20, 25, 29].entries()) {
      const start = index * 5
      finishFreshRound(words.slice(start, end), `Ronde ${index + 1} dari 6 · Kata ${start + 1}–${end} dari 29`)
      expect(newToday()).toBe(end)
      expect(getDailyLog('de')).toMatchObject({ session: index + 1, review: end })
      if (index === 1) expect(newLeftToday()).toBe(0)
      if (index < 5) click('Lanjut ronde berikutnya')
    }
    expect(host.textContent).not.toContain('Lanjut ronde berikutnya')
    click('Mulai dari awal')
    expect(host.textContent).toContain('Ronde 1 dari 6 · Kata 1–5 dari 29')
    expect(host.textContent).toContain('Pilih arti')
    expect(getDailyLog('de').session).toBe(6)
  })

  it('repeats the second of two full rounds and resets on a mode change', () => {
    openGroup('1-10')
    click('Sesi Pintar')
    const words = wordsOf('1-10')
    finishFreshRound(words.slice(0, 5), 'Ronde 1 dari 2 · Kata 1–5 dari 10')
    click('Lanjut ronde berikutnya')
    const last = 'Ronde 2 dari 2 · Kata 6–10 dari 10'
    finishFreshRound(words.slice(5), last)
    expect(host.textContent).not.toContain('Lanjut ronde berikutnya')
    expect(host.textContent).toContain('Mulai dari awal')
    click('Ulangi ronde')
    expect(host.textContent).toContain(last)
    expect(host.textContent).not.toContain('Sesi selesai!')
    click('Flashcard')
    click('Sesi Pintar')
    expect(host.textContent).toContain('Ronde 1 dari 2 · Kata 1–5 dari 10')
  })

  it.each(['besar', 'uang'])('offers only a repeat for single-round %s', (group) => {
    openGroup(group)
    click('Sesi Pintar')
    const words = wordsOf(group)
    const label = `Ronde 1 dari 1 · Kata 1–${words.length} dari ${words.length}`
    finishFreshRound(words, label)
    expect(host.textContent).not.toMatch(/Lanjut ronde berikutnya|Mulai dari awal/)
    click('Ulangi ronde')
    expect(host.textContent).toContain(label)
    expect(host.textContent).not.toContain('Sesi selesai!')
  })

  it('does not use Hafal words outside the selection as distractors', () => {
    review('a1', 'zahlen', 'eins', 'hafal')
    review('a1', 'zahlen', 'elf', 'hafal')
    openGroup('1-10')
    click('Sesi Pintar')
    expect(host.textContent).toContain('Tulis dalam bahasa Jerman')
    expect(host.querySelector('.tab-fade-in .paper-card p')?.textContent).toBe('1')
  })
})
