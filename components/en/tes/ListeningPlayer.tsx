'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import AUDIO from '@/lib/en/listening-audio.json'

export type Clip = { src: string; dur: number; marks: number[] }
const CLIPS = AUDIO as Record<string, Clip>
export const getClip = (id: string): Clip | undefined => CLIPS[id]

export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** One <audio> element for a page (iOS lets a user-started element keep playing the next clip). */
export function usePlayer(onEnded?: () => void) {
  const ref = useRef<HTMLAudioElement | null>(null)
  const ended = useRef(onEnded)
  useEffect(() => {
    ended.current = onEnded
  })
  const [s, setS] = useState({ playing: false, time: 0, dur: 0 })

  const el = useCallback(() => {
    if (!ref.current) {
      const a = new Audio()
      a.preload = 'auto'
      const sync = () => setS({ playing: !a.paused && !a.ended, time: a.currentTime, dur: a.duration || 0 })
      for (const ev of ['play', 'pause', 'timeupdate', 'loadedmetadata', 'seeked']) a.addEventListener(ev, sync)
      a.addEventListener('ended', () => {
        sync()
        ended.current?.()
      })
      ref.current = a
    }
    return ref.current
  }, [])

  useEffect(() => () => ref.current?.pause(), [])

  return {
    ...s,
    /** Load `src` (if new) and play, optionally from second `from`. */
    play: (src: string, from?: number) => {
      const a = el()
      if (!a.src.endsWith(src)) a.src = src
      if (from != null) a.currentTime = from
      void a.play().catch(() => setS((x) => ({ ...x, playing: false })))
    },
    pause: () => ref.current?.pause(),
    seek: (t: number) => {
      if (ref.current) ref.current.currentTime = Math.max(0, Math.min(t, ref.current.duration || t))
    },
  }
}

/**
 * Player bar. `locked` = exam mode: no pausing, no seeking (the recording plays once, as in the test).
 */
export function PlayerBar({
  player,
  clip,
  locked,
  label,
}: {
  player: ReturnType<typeof usePlayer>
  clip: Clip | undefined
  locked?: boolean
  label?: string
}) {
  if (!clip) return <p className="text-sm text-coral-deep">Audio belum tersedia.</p>
  const dur = player.dur || clip.dur
  const pct = dur ? Math.min(100, (player.time / dur) * 100) : 0
  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg p-3 flex items-center gap-3 shadow-sm">
      {!locked && (
        <>
          <button
            type="button"
            onClick={() => (player.playing ? player.pause() : player.play(clip.src))}
            className="w-11 h-11 rounded-full bg-ink text-white flex items-center justify-center btn-press shrink-0"
            aria-label={player.playing ? 'Jeda' : 'Putar'}
          >
            {player.playing ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
          </button>
          <button type="button" onClick={() => player.seek(player.time - 10)} className="w-9 h-9 rounded-full border border-ink-faint flex items-center justify-center btn-press shrink-0" aria-label="Mundur 10 detik">
            <RotateCcw size={15} />
          </button>
        </>
      )}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        {label && <p className="text-[12px] font-semibold text-ink-muted truncate">{label}</p>}
        <input
          type="range"
          min={0}
          max={dur || 1}
          step={0.5}
          value={player.time}
          disabled={locked}
          onChange={(e) => player.seek(Number(e.target.value))}
          className="w-full accent-[var(--color-ink)] disabled:opacity-100"
          aria-label="Posisi audio"
          style={locked ? { pointerEvents: 'none' } : undefined}
        />
        <div className="flex justify-between text-[11px] tabular-nums text-ink-subtle">
          <span>{mmss(player.time)}</span>
          <span>{locked && player.playing ? 'Sedang diputar · tidak bisa dijeda' : `${Math.round(pct)}%`}</span>
          <span>{mmss(dur)}</span>
        </div>
      </div>
    </div>
  )
}
