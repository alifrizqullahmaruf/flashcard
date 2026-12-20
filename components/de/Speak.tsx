'use client'
import { useEffect, useSyncExternalStore } from 'react'
import { Snail, Volume2, type LucideIcon } from 'lucide-react'
import { useCourse } from '@/components/learn/course'
import { deSpeaker } from './speaker'
import type { Word } from '@/lib/de/content'
import { spoken } from '@/lib/de/speech-texts'

export { deSpeaker }

export const audioFor = deSpeaker.audioFor

/** Play German text. rate < 0.8 = slow mode. */
export const speakDe = (text: string, rate = 0.9) => deSpeaker.speak(text, rate)

const noopSubscribe = () => () => {}

/** Speaker button (+ optional slow button). Plays in the current course's language. */
export default function Speak({ text, size = 'md', withSlow = false }: { text: string | Word; size?: 'sm' | 'md'; withSlow?: boolean }) {
  const label = typeof text === 'string' ? text : spoken(text)
  const { speaker } = useCourse()
  // server: assume supported; client: real check (no setState-in-effect)
  const supported = useSyncExternalStore(
    noopSubscribe,
    () => 'speechSynthesis' in window,
    () => true,
  )
  const hasFile = !!speaker.audioFor(text)

  useEffect(() => {
    if (hasFile || !('speechSynthesis' in window)) return
    // Voices load asynchronously on some browsers (Chrome/Android)
    window.speechSynthesis.getVoices()
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices()
  }, [hasFile])

  if (!supported && !hasFile) return null

  const cls = size === 'sm' ? 'w-8 h-8 text-sm' : 'w-11 h-11 text-lg'

  const btn = (label: string, Icon: LucideIcon, rate: number) => (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation()
        speaker.speak(text, rate)
      }}
      className={`${cls} rounded-pill bg-sky-soft text-sky-dark font-extrabold flex items-center justify-center shrink-0 active:scale-90 transition`}
    >
      <Icon size={size === 'sm' ? 16 : 20} strokeWidth={2.4} />
    </button>
  )

  return (
    <span className="inline-flex gap-1.5">
      {btn(`Dengarkan: ${label}`, Volume2, 0.9)}
      {withSlow && btn(`Dengarkan pelan: ${label}`, Snail, 0.55)}
    </span>
  )
}
