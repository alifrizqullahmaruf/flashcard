import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readingBandGT } from '@/lib/en/score'
import { blockNumbers, DRILLS, getDrill, getReading, READING, sectionNumbers, SECTION_RANGE } from '@/lib/en/tes/reading'
import { bandFor, byType, markBlock, markGroup, markSection, rawScore } from '@/lib/en/tes/reading/score'
import type { RGroup } from '@/lib/en/tes/reading/types'
import { sentences } from '@/components/en/tes/ReadingPassage'

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

/** The right answer to every question of a section, as a learner would enter it. */
function keyFor(groups: RGroup[]) {
  const a: Record<number, string> = {}
  for (const g of groups) {
    if (g.kind === 'multi') g.n.forEach((n, i) => (a[n] = g.answer[i]))
    else if (g.kind === 'gap') g.items.forEach((it) => (a[it.n] = it.answer[0]))
    else g.items.forEach((it) => (a[it.n] = it.answer))
  }
  return a
}

describe('Reading content', () => {
  it('passes the content validator (spec 05)', () => {
    const root = join(__dirname, '..', '..')
    const out = execFileSync(process.execPath, ['--import', 'tsx', join(root, 'scripts/en-reading/validate.ts')], { cwd: root, encoding: 'utf8' })
    expect(out).toContain('all good')
  }, 60_000)

  it('has 2 sets of 3 sections numbered 1–40 without gaps', () => {
    expect(READING.map((t) => t.id)).toEqual(['s1', 's2'])
    for (const t of READING) {
      expect(t.sections.map((s) => s.n)).toEqual([1, 2, 3])
      for (const s of t.sections) expect(sectionNumbers(s)).toEqual(range(...SECTION_RANGE[s.n as 1 | 2 | 3]))
      expect(t.sections.flatMap(sectionNumbers)).toEqual(range(1, 40))
    }
  })

  it('has one B1 drill per question type, each with tips', () => {
    expect(DRILLS.map((d) => d.id)).toEqual(['tfng', 'headings', 'para', 'match', 'gap', 'short', 'mcq'])
    for (const d of DRILLS) {
      expect(d.tips.length).toBeGreaterThanOrEqual(3)
      expect(blockNumbers(d.block).length).toBeGreaterThanOrEqual(5)
    }
    expect(getDrill('nope')).toBeUndefined()
    expect(getReading('s9')).toBeUndefined()
  })

  it('every quote shows up as a highlight in the passage view', () => {
    for (const t of READING)
      for (const s of t.sections)
        for (const b of s.blocks)
          for (const r of markBlock(b, {}))
            if (r.quote) expect(b.passage.paragraphs.some((p) => p.text.includes(r.quote!)), `${t.id} Q${r.n}`).toBe(true)
  })
})

describe('Reading marking', () => {
  it('the answer key scores 40/40 and band 9 in every set', () => {
    for (const t of READING) {
      const answers = keyFor(t.sections.flatMap((s) => s.blocks.flatMap((b) => b.groups)))
      const r = t.sections.flatMap((s) => markSection(s, answers))
      expect(r).toHaveLength(40)
      expect(rawScore(r), t.id).toBe(40)
      expect(bandFor(rawScore(r))).toBe(9)
    }
  })

  it('blank answers score 0 and are marked blank', () => {
    const r = READING[0].sections.flatMap((s) => markSection(s, {}))
    expect(rawScore(r)).toBe(0)
    expect(r.every((x) => x.mark === 'blank')).toBe(true)
  })

  it('every drill key scores full marks', () => {
    for (const d of DRILLS) {
      const r = markBlock(d.block, keyFor(d.block.groups))
      expect(rawScore(r), d.id).toBe(r.length)
    }
  })

  it('TRUE/FALSE/NOT GIVEN: exact choice, case-insensitive', () => {
    const g: RGroup = { kind: 'tfng', instruction: '', items: [{ n: 1, text: 'x', answer: 'NOT GIVEN', explain: '' }] }
    expect(markGroup(g, { 1: 'not given' })[0].mark).toBe('correct')
    expect(markGroup(g, { 1: 'FALSE' })[0].mark).toBe('wrong')
  })

  it('choose two: one mark per right letter, in any order', () => {
    const g: RGroup = { kind: 'multi', instruction: '', n: [21, 22], text: '', options: ['a', 'b', 'c', 'd', 'e'], answer: ['B', 'D'], explain: '', quotes: ['q1', 'q2'] }
    expect(rawScore(markGroup(g, { 21: 'D', 22: 'B' }))).toBe(2)
    expect(rawScore(markGroup(g, { 21: 'B', 22: 'C' }))).toBe(1)
    expect(rawScore(markGroup(g, { 21: 'A', 22: 'C' }))).toBe(0)
  })

  it('gap answers keep the word limit', () => {
    const g: RGroup = {
      kind: 'gap',
      instruction: '',
      limit: { words: 1, number: false },
      lines: ['{{1}}'],
      items: [{ n: 1, answer: ['school'], explain: '' }],
    }
    expect(markGroup(g, { 1: 'School' })[0].mark).toBe('correct')
    expect(markGroup(g, { 1: 'the school' })[0].mark).toBe('over-limit')
  })

  it('breaks the score down by question type', () => {
    const t = READING[0]
    const r = t.sections.flatMap((s) => markSection(s, {}))
    const types = byType(r)
    expect(types.reduce((n, x) => n + x.total, 0)).toBe(40)
    expect(new Set(types.map((x) => x.kind)).size).toBe(7)
  })

  it('uses the General Training table (stricter than Academic)', () => {
    expect(bandFor(30)).toBe(6)
    expect(bandFor(34)).toBe(6.5)
    expect(bandFor(35)).toBe(7)
    expect(bandFor(23)).toBe(readingBandGT(23))
  })
})

describe('passage sentences', () => {
  it('splits into sentences that join back to the paragraph', () => {
    const p = 'The centre opens at 9 a.m. on weekdays. Is parking free? Yes! “Ask at reception.” Thanks'
    const s = sentences(p)
    expect(s.join('')).toBe(p)
    expect(s.length).toBeGreaterThanOrEqual(4)
  })
})
