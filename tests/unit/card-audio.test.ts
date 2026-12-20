// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { deSpeaker } from '@/components/de/speaker'
import { enSpeaker } from '@/components/en/course'
import { jaSpeaker } from '@/components/ja/course'
import { EN_CATEGORIES } from '@/lib/en/content'
import native from '@/lib/de/native-audio.json'

const upgrades = Object.values(EN_CATEGORIES).flat().flatMap((c) => c.words.filter((w) => w.de === 'upgrade'))
const verb = upgrades.find((w) => w.kind === 'verb')!
const noun = upgrades.find((w) => w.kind === 'noun')!

afterEach(() => vi.unstubAllGlobals())

it('selects different clips for the verb and noun, with identical playback choices at either speed', async () => {
  const play = vi.fn().mockResolvedValue(undefined)
  const clip = { pause: vi.fn(), play }
  const speak = vi.fn()
  vi.stubGlobal('Audio', vi.fn(function () { return clip }))
  vi.stubGlobal('SpeechSynthesisUtterance', class { constructor(public text: string) {} })
  vi.stubGlobal('speechSynthesis', { cancel: vi.fn(), speak, getVoices: () => [{ lang: 'ja-JP', name: 'Japanese' }] })
  const verbClip = enSpeaker.audioFor(verb)!.tts
  expect(verbClip).not.toBe(enSpeaker.audioFor(noun)!.tts)
  enSpeaker.speak(verb)
  expect(clip).toMatchObject({ src: verbClip, playbackRate: 1 })
  enSpeaker.speak(verb, 0.55)
  expect(clip).toMatchObject({ src: verbClip, playbackRate: 0.7, preservesPitch: true })

  // Superseding a pending play must not trigger another word via the device voice.
  play.mockRejectedValueOnce(new DOMException('Interrupted', 'AbortError'))
  enSpeaker.speak(verb)
  deSpeaker.speak('eins')
  await Promise.resolve()
  expect(clip).toMatchObject({ src: native.eins.src, playbackRate: 1 })
  expect(speak).not.toHaveBeenCalled()

  play.mockRejectedValueOnce(new Error('Native clip unavailable'))
  deSpeaker.speak('eins', 0.55)
  await Promise.resolve()
  expect(clip).toMatchObject({ src: deSpeaker.audioFor('eins')!.tts, playbackRate: 0.7, preservesPitch: true })
  expect(speak).not.toHaveBeenCalled()

  play.mockRejectedValueOnce(new Error('Offline'))
  enSpeaker.speak(verb)
  await Promise.resolve()
  expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text: 'upgrade', lang: 'en-GB' }))
  play.mockRejectedValueOnce(new Error('Offline'))
  jaSpeaker.speak('十ぷん まってください。')
  await Promise.resolve()
  expect(speak).toHaveBeenLastCalledWith(expect.objectContaining({ text: 'ジュップン マッテクダサイ。', lang: 'ja-JP' }))
})
