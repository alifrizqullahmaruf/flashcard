'use client'
/**
 * A Reading text. Tap a sentence to highlight it (like the highlighter in the computer test,
 * tapped instead of dragged so it works on a phone). In review, `focus` marks the evidence for
 * one answer and scrolls it into view.
 */
import { useEffect, useRef } from 'react'
import type { Passage } from '@/lib/en/tes/reading/types'

/** Sentences of a paragraph; joining them gives the text back exactly. */
export function sentences(text: string): string[] {
  // a sentence ends at . ! ? (plus closing quotes) when the next one starts with a capital or digit,
  // so "9 a.m. on weekdays" or "e.g. a form" stay whole
  const out: string[] = []
  let from = 0
  for (const m of text.matchAll(/[.!?]+["’”)]*\s+(?=["“‘(]?[A-Z0-9])/g)) {
    const end = m.index + m[0].length
    out.push(text.slice(from, end))
    from = end
  }
  if (from < text.length) out.push(text.slice(from))
  return out.length ? out : [text]
}

export function PassageView({
  passage,
  marks,
  onMark,
  focus,
}: {
  passage: Passage
  /** highlighted sentences, as `${paragraph}:${sentence}` */
  marks: Set<string>
  onMark?: (key: string) => void
  /** review: the quote to show */
  focus?: string | null
}) {
  const focusRef = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (focus) focusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [focus])

  return (
    <article className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-3 text-[16px] leading-relaxed">
      <header>
        <h2 className="font-display font-extrabold text-xl leading-tight">{passage.title}</h2>
        {passage.subtitle && <p className="text-sm text-ink-muted mt-0.5">{passage.subtitle}</p>}
      </header>
      {passage.paragraphs.map((p, pi) => {
        const at = focus ? p.text.indexOf(focus) : -1
        return (
          <div key={pi} className="flex gap-2.5">
            {p.label && <span className="font-bold text-ink-muted w-4 shrink-0">{p.label}</span>}
            <div className="flex-1 min-w-0">
              {p.heading && <p className="font-semibold">{p.heading}</p>}
              {at >= 0 ? (
                <p>
                  {p.text.slice(0, at)}
                  <mark ref={focusRef} className="bg-mint-soft text-ink rounded px-0.5 ring-2 ring-mint">
                    {focus}
                  </mark>
                  {p.text.slice(at + focus!.length)}
                </p>
              ) : (
                <p>
                  {sentences(p.text).map((s, si) => {
                    const key = `${pi}:${si}`
                    const on = marks.has(key)
                    return (
                      <span
                        key={si}
                        onClick={onMark ? () => onMark(key) : undefined}
                        className={`${onMark ? 'cursor-pointer' : ''} ${on ? 'bg-sun-soft rounded' : ''}`}
                      >
                        {s}
                      </span>
                    )
                  })}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </article>
  )
}
