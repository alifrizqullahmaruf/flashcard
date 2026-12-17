/**
 * Audio for any course language, in order of preference:
 *  1. Native-speaker recording (when the manifest has one) for single words
 *  2. Pre-generated speech (files listed in the course's audio manifest)
 *  3. Device speech synthesis as a last resort (best voice for the language)
 */
export type AudioEntry = { tts: string; native?: { src: string; author: string; license: string; word: string; page?: string } }

export type Speaker = {
  /** Play text. rate < 0.8 = slow mode. Returns false when nothing can play. */
  speak: (text: string, rate?: number) => boolean
  audioFor: (text: string) => AudioEntry | undefined
  lang: string
}

let player: HTMLAudioElement | null = null

function playFile(src: string, rate: number) {
  window.speechSynthesis?.cancel()
  if (!player) player = new Audio()
  player.pause()
  player.src = src
  player.preservesPitch = true // slow down without the "chipmunk" effect
  player.defaultPlaybackRate = rate
  player.playbackRate = rate
  return player.play()
}

// Neural/"natural" voices sound far less robotic than the old desktop ones.
const VOICE_RANK: [RegExp, number][] = [
  [/natural|neural|online/i, 50], // Edge: "Microsoft Katja Online (Natural)"
  [/premium|enhanced|siri/i, 40], // iOS/macOS downloaded voices
  [/google/i, 30], // Chrome/Android "Google Deutsch" / "Google UK English"
  [/anna|helena|petra|markus|yannick|viktor|sonia|ryan|libby|daniel|serena/i, 15],
  [/desktop|hedda|stefan|hazel|george|compact|espeak/i, -20], // old SAPI / eSpeak = robotic
]

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const prefix = lang.slice(0, 2).toLowerCase()
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(prefix))
  const score = (v: SpeechSynthesisVoice) =>
    VOICE_RANK.reduce((s, [re, pts]) => (re.test(v.name) ? s + pts : s), 0) + (v.lang === lang ? 5 : 0) + (v.localService ? 0 : 3)
  return voices.sort((a, b) => score(b) - score(a))[0]
}

function speakSynth(text: string, rate: number, lang: string) {
  if (!('speechSynthesis' in window)) return false
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang
  u.rate = rate
  const voice = pickVoice(lang)
  if (voice) u.voice = voice
  synth.speak(u)
  return true
}

/**
 * Play one line and resolve when it finishes or is stopped. A playback failure
 * resolves to false so the dialog can stop and show feedback.
 */
export function playToEnd(src: string | undefined, text: string, lang: string, rate?: number): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(false)
    const viaSynth = () => {
      if (!('speechSynthesis' in window)) return resolve(false)
      const synth = window.speechSynthesis
      const voice = pickVoice(lang)
      if (!voice && lang === 'ja-JP') return resolve(false)
      synth.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = lang
      u.rate = rate ?? 0.9
      if (voice) u.voice = voice
      u.onend = () => resolve(true)
      u.onerror = (event) => resolve(event.error === 'canceled' || event.error === 'interrupted')
      synth.speak(u)
    }
    if (!src) return viaSynth()
    if (!player) player = new Audio()
    const p = player
    const cleanup = () => {
      p.removeEventListener('ended', done)
      p.removeEventListener('pause', done)
      p.removeEventListener('error', failed)
    }
    const done = () => {
      cleanup()
      resolve(true)
    }
    const failed = () => {
      cleanup()
      viaSynth()
    }
    playFile(src, rate ?? 1)
      .then(() => {
        p.addEventListener('ended', done)
        p.addEventListener('pause', done)
        p.addEventListener('error', failed)
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') resolve(true)
        else failed()
      })
  })
}

/** Stop whatever is playing (clip or device voice). */
export function stopAudio() {
  if (typeof window === 'undefined') return
  player?.pause()
  window.speechSynthesis?.cancel()
}

/** A speaker for one language: `manifest` maps audio keys to files, `key` turns text into a manifest key. */
export function makeSpeaker(manifest: Record<string, AudioEntry>, key: (text: string) => string, lang: string): Speaker {
  const audioFor = (text: string) => manifest[key(text)]
  function speak(text: string, rate = 0.9) {
    if (typeof window === 'undefined') return false
    const playbackRate = rate < 0.8 ? 0.7 : 1
    const e = audioFor(text)
    if (e) {
      const src = e.native?.src ?? e.tts
      playFile(src, playbackRate).catch(() => {
        // native file failed? try the TTS file, then the device voice
        if (src !== e.tts) playFile(e.tts, playbackRate).catch(() => speakSynth(text, rate, lang))
        else speakSynth(text, rate, lang)
      })
      return true
    }
    return speakSynth(text, rate, lang)
  }
  return { speak, audioFor, lang }
}
