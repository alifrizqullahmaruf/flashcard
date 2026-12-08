/**
 * Audio for any course language, in order of preference:
 *  1. Native-speaker recording (when the manifest has one) for single words
 *  2. Pre-recorded Piper voice (files listed in the course's audio manifest)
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

function playFile(src: string, slow: boolean) {
  window.speechSynthesis?.cancel()
  if (!player) player = new Audio()
  player.pause()
  player.src = src
  player.preservesPitch = true // slow down without the "chipmunk" effect
  player.playbackRate = slow ? 0.7 : 1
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
 * Play one clip (or the device voice when there is no file) and resolve when it has
 * finished or was stopped, so a caller can play lines one after another.
 */
export function playToEnd(src: string | undefined, text: string, lang: string, slow = false): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve()
    const viaSynth = () => {
      if (!('speechSynthesis' in window)) return resolve()
      const synth = window.speechSynthesis
      synth.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = lang
      u.rate = slow ? 0.6 : 0.9
      const voice = pickVoice(lang)
      if (voice) u.voice = voice
      u.onend = u.onerror = () => resolve()
      synth.speak(u)
    }
    if (!src) return viaSynth()
    if (!player) player = new Audio()
    const p = player
    const done = () => {
      p.removeEventListener('ended', done)
      p.removeEventListener('pause', done)
      resolve()
    }
    playFile(src, slow)
      .then(() => {
        p.addEventListener('ended', done)
        p.addEventListener('pause', done)
      })
      .catch(viaSynth)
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
    const slow = rate < 0.8
    const e = audioFor(text)
    if (e) {
      const src = e.native?.src ?? e.tts
      playFile(src, slow).catch(() => {
        // native file failed? try the TTS file, then the device voice
        if (src !== e.tts) playFile(e.tts, slow).catch(() => speakSynth(text, rate, lang))
        else speakSynth(text, rate, lang)
      })
      return true
    }
    return speakSynth(text, rate, lang)
  }
  return { speak, audioFor, lang }
}
