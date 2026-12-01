'use client'
/**
 * Picture for a vocabulary card: Fluent Emoji Flat icon (MIT, © Microsoft),
 * a colour swatch, or a written number. Words without one render nothing.
 * Which word gets which picture comes from the course (components/learn/course.tsx);
 * icon bodies: lib/de/visual-icons.json, built by scripts/de-visual/build.ts.
 * The icon bodies (~350 KB) are loaded lazily so they stay out of the main bundle.
 */
import { useEffect, useState } from 'react'
import type { Word } from '@/lib/de/content'
import { useCourse } from '@/components/learn/course'

// one lazy load per course
const iconsPromise = new Map<string, Promise<Record<string, string>>>()

export default function WordVisual({ w, size = 64 }: { w: Word; size?: number }) {
  const course = useCourse()
  const v = course.visual(w)
  const [body, setBody] = useState<string | null>(null)
  useEffect(() => {
    if (!v?.icon) return
    let alive = true
    if (!iconsPromise.has(course.course)) iconsPromise.set(course.course, course.loadIcons())
    iconsPromise.get(course.course)!.then((icons) => alive && setBody(icons[v.icon!] ?? null))
    return () => {
      alive = false
    }
  }, [v?.icon])

  if (!v) return null
  if (v.color)
    return <span aria-hidden className="block shrink-0 rounded-[14px] border border-ink-faint" style={{ width: size, height: size, background: v.color }} />
  if (v.number)
    return (
      <span aria-hidden className="shrink-0 grid place-items-center rounded-[14px] bg-bg-soft font-semibold tracking-tight" style={{ width: size, height: size, fontSize: size * (v.number.length > 3 ? 0.26 : 0.42) }}>
        {v.number}
      </span>
    )
  // keep the space while the icon loads, so the card doesn't jump
  return body ? (
    <svg aria-hidden viewBox="0 0 32 32" width={size} height={size} className="shrink-0" dangerouslySetInnerHTML={{ __html: body }} />
  ) : (
    <span aria-hidden className="block shrink-0" style={{ width: size, height: size }} />
  )
}
