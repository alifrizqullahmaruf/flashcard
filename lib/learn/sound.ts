/**
 * Small UI sounds synthesised with the Web Audio API (no assets to download).
 * Respects the per-course "Suara" setting; silently does nothing when unsupported.
 */
import { getSettings } from './engagement'
import type { CourseId } from './keys'

let ctx: AudioContext | null = null

function context(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    if (!ctx) ctx = new Ctor()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(ac: AudioContext, freq: number, start: number, dur: number, volume = 0.06, type: OscillatorType = 'sine') {
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, ac.currentTime + start)
  gain.gain.exponentialRampToValueAtTime(volume, ac.currentTime + start + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur)
  osc.connect(gain).connect(ac.destination)
  osc.start(ac.currentTime + start)
  osc.stop(ac.currentTime + start + dur + 0.02)
}

export type UiSound = 'good' | 'bad' | 'levelup' | 'claim'

export function playUi(course: CourseId, sound: UiSound) {
  if (!getSettings(course).sound) return
  const ac = context()
  if (!ac) return
  if (sound === 'good') {
    tone(ac, 660, 0, 0.09)
    tone(ac, 880, 0.07, 0.12)
  } else if (sound === 'bad') {
    tone(ac, 220, 0, 0.12, 0.05, 'triangle')
    tone(ac, 170, 0.09, 0.16, 0.05, 'triangle')
  } else if (sound === 'claim') {
    tone(ac, 740, 0, 0.08)
    tone(ac, 990, 0.06, 0.1)
  } else {
    tone(ac, 523, 0, 0.1)
    tone(ac, 659, 0.09, 0.1)
    tone(ac, 784, 0.18, 0.1)
    tone(ac, 1047, 0.27, 0.22)
  }
}
