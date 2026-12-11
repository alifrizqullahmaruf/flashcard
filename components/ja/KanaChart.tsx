'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Layers } from 'lucide-react'
import { useCourse } from '@/components/learn/course'
import { recordEvent } from '@/lib/learn/engagement'
import { DAKUTEN, GOJUON, YOON, convertRows, type KanaRow } from '@/lib/ja/kana'

type Script = 'hiragana' | 'katakana'

function Grid({ rows, cols, romaji }: { rows: KanaRow[]; cols: number; romaji: boolean }) {
  const { speaker, course } = useCourse()
  return (
    <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {rows.flatMap((row, r) =>
        row.cells.map((cell, c) =>
          cell ? (
            <button
              key={`${r}-${c}`}
              type="button"
              onClick={() => {
                speaker.speak(cell.kana)
                recordEvent(course, 'kana')
              }}
              className="aspect-square rounded-card bg-surface border border-ink-faint flex flex-col items-center justify-center active:bg-bg-soft btn-press transition-transform duration-150 active:scale-95"
            >
              <span lang="ja" className="text-2xl leading-none">
                {cell.kana}
              </span>
              {romaji && <span className="text-[10px] text-ink-muted mt-1">{cell.romaji}</span>}
            </button>
          ) : (
            <div key={`${r}-${c}`} />
          ),
        ),
      )}
    </div>
  )
}

/** Interactive hiragana / katakana table: tap a kana to hear it, toggle romaji to quiz yourself. */
export default function KanaChart() {
  const [script, setScript] = useState<Script>('hiragana')
  const [romaji, setRomaji] = useState(true)
  const deck = script === 'hiragana' ? 'hiragana' : 'katakana'
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-pill bg-bg-soft">
          {(['hiragana', 'katakana'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScript(s)}
              className={`py-1.5 px-4 rounded-pill text-[13px] font-medium ${script === s ? 'bg-surface text-ink shadow' : 'text-ink-muted'}`}
            >
              {s === 'hiragana' ? 'Hiragana' : 'Katakana'}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-ink-muted">
          <input type="checkbox" checked={romaji} onChange={(e) => setRomaji(e.target.checked)} className="w-4 h-4 accent-black" />
          Romaji
        </label>
      </div>
      <section key={`${script}-dasar`} className="flex flex-col gap-2 tab-fade-in">
        <p className="de-label">Dasar · 五十音</p>
        <Grid rows={convertRows(GOJUON, script)} cols={5} romaji={romaji} />
      </section>
      <section key={`${script}-dakuten`} className="flex flex-col gap-2 tab-fade-in">
        <p className="de-label">Dakuten & handakuten · ゛゜</p>
        <Grid rows={convertRows(DAKUTEN, script)} cols={5} romaji={romaji} />
      </section>
      <section key={`${script}-yoon`} className="flex flex-col gap-2 tab-fade-in">
        <p className="de-label">Yōon · きゃ</p>
        <Grid rows={convertRows(YOON, script)} cols={3} romaji={romaji} />
      </section>
      <Link href={`/ja/kartu/kana/${deck}`} className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-2">
        <Layers size={17} />
        Hafalkan {script === 'hiragana' ? 'hiragana' : 'katakana'} dengan kartu
      </Link>
    </div>
  )
}
