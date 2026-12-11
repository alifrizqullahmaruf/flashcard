'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { RotateCcw, Volume2, X } from 'lucide-react'
import { useCourse } from '@/components/learn/course'

/**
 * Kanji stroke order from KanjiVG (CC BY-SA 3.0, credited on /ja/kredit and in the sheet).
 * One SVG per character, fetched on demand from GitHub (open CORS) and kept in memory.
 * The order of the <path> elements in a KanjiVG file is the stroke order.
 */
const SOURCES = [
  (hex: string) => `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`,
  (hex: string) => `https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/${hex}.svg`,
]
const cache = new Map<string, string[]>()
const hexOf = (ch: string) => (ch.codePointAt(0) ?? 0).toString(16).padStart(5, '0')

async function loadStrokes(ch: string): Promise<string[]> {
  const hit = cache.get(ch)
  if (hit) return hit
  let last: unknown = null
  for (const src of SOURCES) {
    try {
      const res = await fetch(src(hexOf(ch)))
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const doc = new DOMParser().parseFromString(await res.text(), 'image/svg+xml')
      const paths = [...doc.querySelectorAll('path')].map((p) => p.getAttribute('d')).filter((d): d is string => !!d)
      if (!paths.length) throw new Error('no strokes')
      cache.set(ch, paths)
      return paths
    } catch (e) {
      last = e
    }
  }
  throw last ?? new Error('failed')
}

const STROKE_MS = 550

/** Draws the strokes one after another (dash-offset animation set on the DOM, so no re-render). */
function StrokeCanvas({ strokes, run }: { strokes: string[]; run: number }) {
  const refs = useRef<(SVGPathElement | null)[]>([])
  useEffect(() => {
    refs.current.forEach((p, i) => {
      if (!p) return
      const len = Math.ceil(p.getTotalLength()) + 2
      p.style.animation = 'none'
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = `${len}`
      void p.getBoundingClientRect() // restart the animation
      p.style.animation = `kanji-stroke ${STROKE_MS}ms ease-in-out ${i * (STROKE_MS + 120)}ms forwards`
    })
  }, [strokes, run])
  return (
    <svg viewBox="0 0 109 109" className="w-full h-full">
      <style>{'@keyframes kanji-stroke{to{stroke-dashoffset:0}}'}</style>
      <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="#E5E5E5" strokeDasharray="3 3" />
      <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="#E5E5E5" strokeDasharray="3 3" />
      {strokes.map((d, i) => (
        <path key={`bg-${i}`} d={d} fill="none" stroke="#F0F0F0" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {strokes.map((d, i) => (
        <path
          key={`s-${i}`}
          ref={(el) => {
            refs.current[i] = el
          }}
          d={d}
          fill="none"
          stroke={i === strokes.length - 1 ? '#DC2626' : '#0A0A0A'}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}

/** One character: loads its strokes (remounted per character, so state starts clean). */
function StrokeViewer({ ch }: { ch: string }) {
  const { speaker } = useCourse()
  const [strokes, setStrokes] = useState<string[] | null>(() => cache.get(ch) ?? null)
  const [error, setError] = useState(false)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (cache.has(ch)) return
    let alive = true
    loadStrokes(ch)
      .then((s) => alive && setStrokes(s))
      .catch(() => alive && setError(true))
    return () => {
      alive = false
    }
  }, [ch])

  return (
    <>
      <div className="aspect-square w-full rounded-card-lg border border-ink-faint bg-surface flex items-center justify-center p-3">
        {strokes ? (
          <StrokeCanvas strokes={strokes} run={run} />
        ) : error ? (
          <p className="text-ink-muted text-sm text-center px-4">Urutan goresan tidak bisa dimuat. Periksa koneksi internet.</p>
        ) : (
          <p className="text-ink-subtle text-sm">Memuat…</p>
        )}
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-ink-muted">
          <span lang="ja" className="text-2xl text-ink mr-2">
            {ch}
          </span>
          {strokes ? `${strokes.length} goresan` : ''}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => speaker.speak(ch)} aria-label="Dengarkan" className="h-10 w-10 rounded-pill bg-bg-soft flex items-center justify-center btn-press">
            <Volume2 size={17} />
          </button>
          <button
            type="button"
            disabled={!strokes}
            onClick={() => setRun((r) => r + 1)}
            className="h-10 px-4 rounded-pill bg-ink text-white text-sm font-medium flex items-center gap-1.5 btn-press disabled:opacity-40"
          >
            <RotateCcw size={15} />
            Ulangi
          </button>
        </div>
      </div>
    </>
  )
}

function Sheet({ kanji, start, onClose }: { kanji: string[]; start: number; onClose: () => void }) {
  const [active, setActive] = useState(start)
  const ch = kanji[active] ?? kanji[0]
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[70] bg-black/40 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-sm bg-bg rounded-card-lg p-5 flex flex-col gap-4 sheet-up" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <p className="font-semibold text-lg">Urutan goresan</p>
          <button type="button" onClick={onClose} aria-label="Tutup" className="text-ink-muted">
            <X size={20} />
          </button>
        </div>
        {kanji.length > 1 && (
          <div className="flex gap-2 flex-wrap">
            {kanji.map((k, i) => (
              <button
                key={k}
                type="button"
                lang="ja"
                onClick={() => setActive(i)}
                className={`w-11 h-11 rounded-card text-xl border ${i === active ? 'border-ink bg-surface' : 'border-ink-faint text-ink-muted'}`}
              >
                {k}
              </button>
            ))}
          </div>
        )}
        <StrokeViewer key={ch} ch={ch} />
        <p className="text-ink-subtle text-[10px]">Data goresan: KanjiVG © Ulrich Apel, CC BY-SA 3.0</p>
      </div>
    </div>
  )
}

/** Row of a deck's kanji; tapping one opens the stroke-order sheet. */
export function KanjiStrip({ kanji }: { kanji: string[] }) {
  const [open, setOpen] = useState<number | null>(null)
  if (!kanji.length) return null
  return (
    <section className="flex flex-col gap-2">
      <p className="de-label">Kanji di deck ini · ketuk untuk urutan goresan</p>
      <div className="flex gap-1.5 flex-wrap">
        {kanji.map((k, i) => (
          <button key={k} type="button" lang="ja" onClick={() => setOpen(i)} className="w-10 h-10 rounded-card bg-surface border border-ink-faint text-lg btn-press transition-transform duration-150 active:scale-90 hover:bg-bg-soft">
            {k}
          </button>
        ))}
      </div>
      {open !== null && typeof document !== 'undefined' && createPortal(<Sheet kanji={kanji} start={open} onClose={() => setOpen(null)} />, document.body)}
    </section>
  )
}
