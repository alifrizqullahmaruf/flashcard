import { describe, expect, it } from 'vitest'
import { isSyncKey } from '@/lib/learn/keys'
import { kanjiChars, normalizeKana, parseRuby, romajiOf, sameKana, stripMarkup, toSpokenText, typedToKana } from '@/lib/ja/text'
import { JA_CATEGORIES, buildJaPron, readingOf } from '@/lib/ja/content'
import { JA_GRAMMAR, JA_PRACTICE } from '@/lib/ja/grammar'
import { EXAM_SECTIONS, buildExam, buildSectionPractice, estimateLevel, scoreExam } from '@/lib/ja/exam'
import { JA_LEVELS } from '@/lib/ja/levels'

/** Deterministic rng for exam tests. */
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

describe('Japanese text', () => {
  it('reads furigana and cloze markup', () => {
    const t = '七時[しちじ]{{に}}起[お]きます。'
    expect(stripMarkup(t)).toBe('七時に起きます。')
    expect(toSpokenText(t)).toBe('しちじにおきます。')
    expect(parseRuby(t, true).map((s) => s.text)).toEqual(['七時', '＿＿', '起', 'きます。'])
    expect(kanjiChars('日本[にほん]語[ご]々')).toEqual(['日', '本', '語'])
  })
  it('makes romaji from the reading, or null when a kanji has no furigana', () => {
    expect(romajiOf('学生[がくせい]')).toBe('gakusei')
    expect(romajiOf('学生')).toBeNull()
    expect(romajiOf('こんにちは')).toBe('konnichiwa')
    expect(romajiOf('こんばんは')).toBe('konbanwa')
    expect(romajiOf('母[はは]は 会社[かいしゃ]へ 行[い]く')).toBe('hahawa kaishae iku')
    expect(romajiOf('気[き]をつける')).toBe('kiotsukeru')
    expect(romajiOf('会社[かいしゃ]{{へ}}行[い]く')).toBe('kaishaeiku')
    expect(romajiOf('はじめまして')).toBe('hajimemashite')
  })
  it('compares typed answers loosely: katakana = hiragana, ー = long vowel, ou = oo', () => {
    expect(sameKana('コーヒー', 'こおひい')).toBe(true)
    expect(sameKana('toukyou', 'とうきょう')).toBe(true)
    expect(sameKana('tookyoo', 'とうきょう')).toBe(true)
    expect(sameKana('wo', 'を')).toBe(true)
    expect(sameKana('', 'あ')).toBe(false)
    expect(sameKana('か', 'が')).toBe(false)
    expect(normalizeKana('はい。')).toBe('hai')
  })
  it('converts romaji to kana while typing', () => {
    expect(typedToKana('gakusei')).toBe('がくせい')
    expect(typedToKana('kon')).toBe('こn') // IME mode keeps a lone n until the next letter
    expect(typedToKana('konnichiwa')).toBe('こんにちわ')
    expect(typedToKana('onna')).toBe('おんな')
    expect(sameKana(typedToKana('kann'), 'かん')).toBe(true)
  })
})

describe('Japanese decks', () => {
  it('every level has decks, unique slugs and unique headwords per deck', () => {
    for (const lv of JA_LEVELS) {
      const cats = JA_CATEGORIES[lv.id]
      expect(cats.length, lv.id).toBeGreaterThan(0)
      expect(new Set(cats.map((c) => c.slug)).size).toBe(cats.length)
      for (const c of cats) {
        expect(c.slug).toMatch(/^[a-z0-9-]+$/) // must fit the sync key rule
        expect(isSyncKey(`ja:srs:${lv.id}:${c.slug}`)).toBe(true)
        expect(new Set(c.words.map((w) => w.de)).size, c.slug).toBe(c.words.length)
      }
    }
  })
  it('every kanji headword has furigana, so it has a reading and romaji', () => {
    for (const cats of Object.values(JA_CATEGORIES))
      for (const c of cats)
        for (const w of c.words) {
          if (/[一-鿿]/.test(w.de)) {
            expect(w.ruby, w.de).toBeTruthy()
            expect(readingOf(w), w.de).not.toMatch(/[一-鿿]/)
          }
          expect(w.ruby ?? '', w.de).not.toMatch(/\{\{/)
        }
  })
  it('romaji line exists for every non-kana word, never for kana drills', () => {
    const pron = buildJaPron()
    expect(pron['学生']).toEqual(['gakusei', 'がくせい'])
    expect(pron['こんにちは'][0]).toBe('konnichiwa')
    expect(pron['こんばんは'][0]).toBe('konbanwa')
    expect(pron['あ']).toBeUndefined()
    for (const lv of ['a1', 'a21', 'a22'] as const) for (const c of JA_CATEGORIES[lv]) for (const w of c.words) expect(pron[w.de], w.de).toBeTruthy()
  })
  it('accepts the displayed romaji letter by letter through the live kana input', () => {
    const pron = buildJaPron()
    for (const lv of ['a1', 'a21', 'a22'] as const) for (const c of JA_CATEGORIES[lv]) for (const w of c.words) {
      const [romaji] = pron[w.de]
      const typed = [...romaji].reduce((input, letter) => typedToKana(input + letter), '')
      expect(sameKana(typed, readingOf(w)), `${w.de}: ${romaji} → ${typed}`).toBe(true)
    }
  })
  it('hints never contain raw furigana markup', () => {
    for (const cats of Object.values(JA_CATEGORIES)) for (const c of cats) for (const w of c.words) expect(w.hint ?? '', w.de).not.toMatch(/\[/)
  })
})

describe('Japanese example sentences', () => {
  it('every non-kana word has a sentence that contains its headword', () => {
    for (const lv of ['a1', 'a21', 'a22'] as const)
      for (const c of JA_CATEGORIES[lv])
        for (const w of c.words) {
          expect(w.example, w.de).toBeTruthy()
          expect(w.exampleId, w.de).toBeTruthy()
          expect(w.example, w.de).toContain(w.de)
          if (w.exampleRuby) expect(stripMarkup(w.exampleRuby), w.de).toBe(w.example)
        }
  })
  it('kana cards keep the example row empty (their romaji is the answer)', () => {
    for (const c of JA_CATEGORIES.kana) for (const w of c.words) expect(w.example, w.de).toBe('')
  })
})

describe('Japanese grammar practice', () => {
  it('every topic has a lesson and practice whose sections exist', () => {
    for (const lv of JA_GRAMMAR)
      for (const t of lv.topics) {
        expect(t.body, t.slug).toBeTruthy()
        const p = JA_PRACTICE[lv.id][t.slug]
        const ids = new Set(p.sections.map((s) => s.id))
        for (const ex of p.items) expect(ids.has(ex.section), `${t.slug}/${ex.section}`).toBe(true)
      }
  })
  it('multiple choice answers are among the options, without duplicates', () => {
    for (const lv of Object.values(JA_PRACTICE))
      for (const p of Object.values(lv))
        for (const ex of p.items)
          if (ex.type === 'mcq') {
            expect(ex.options).toContain(ex.answer)
            expect(new Set(ex.options).size).toBe(ex.options.length)
            if (ex.sentence) expect(ex.sentence).toContain('___')
          }
  })
  it('typed blanks accept kana and the romaji of particles', () => {
    const gaps = Object.values(JA_PRACTICE.a1.partikel.items).filter((e) => e.type === 'gap')
    expect(gaps.length).toBeGreaterThan(0)
    const o = gaps.find((g) => g.type === 'gap' && g.answer[0] === 'を')!
    if (o.type !== 'gap') throw new Error()
    expect(o.answer.some((a) => normalizeKana(a) === normalizeKana('o'))).toBe(true)
    expect(o.answer.some((a) => normalizeKana(a) === normalizeKana('wo'))).toBe(true)
  })
})

describe('JFT-Basic simulation', () => {
  it('fills the four sections for A2.2 without romaji or furigana', () => {
    const qs = buildExam('a22', seeded(7))
    for (const s of EXAM_SECTIONS) expect(qs.filter((q) => q.section === s.id).length, s.id).toBe(s.size)
    for (const q of qs) {
      expect(q.options).toContain(q.answer)
      expect(new Set(q.options).size).toBe(q.options.length)
      if (q.ja) expect(q.ja, q.qid).not.toMatch(/[[\](){}]|[a-z]{3,}/)
    }
    expect(new Set(qs.map((q) => q.qid)).size).toBe(qs.length)
  })
  it('an A1 exam only uses kana and A1 material', () => {
    const a1 = new Set([...JA_CATEGORIES.kana, ...JA_CATEGORIES.a1].flatMap((c) => c.words.map((w) => w.de)))
    const qs = buildExam('a1', seeded(3))
    expect(qs.length).toBeGreaterThan(20)
    for (const q of qs.filter((x) => x.section === 'script' || x.section === 'listening')) expect(a1.has(q.ja ?? q.speak ?? ''), q.ja ?? q.speak ?? '').toBe(true)
  })
  it('scores per section', () => {
    const qs = buildExam('a22', seeded(1))
    const all = Object.fromEntries(qs.map((q) => [q.qid, q.answer]))
    expect(scoreExam(qs, all).pct).toBe(100)
    const { pct, bySection } = scoreExam(qs, {})
    expect(pct).toBe(0)
    expect(bySection.script.total).toBe(10)
  })
  it('builds per-section practice with the official section sizes', () => {
    for (const s of EXAM_SECTIONS) {
      const qs = buildSectionPractice('a22', s.id, seeded(11))
      expect(qs.length, s.id).toBe(s.size)
      expect(qs.every((q) => q.section === s.id), s.id).toBe(true)
    }
  })
  it('estimates a JFT level from the simulation percentage, with a disclaimer', () => {
    expect(estimateLevel(90).id).toBe('a22')
    expect(estimateLevel(70).id).toBe('a21')
    expect(estimateLevel(50).id).toBe('a1')
    expect(estimateLevel(20).label).toBe('di bawah A1')
    expect(estimateLevel(90).range).toBe('200–250')
  })
  it('results are synced under an accepted key', () => {
    expect(isSyncKey('ja:exam:jft')).toBe(true)
    expect(isSyncKey('ja:profile')).toBe(true)
  })
})
