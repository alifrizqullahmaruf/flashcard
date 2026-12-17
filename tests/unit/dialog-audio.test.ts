// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { playToEnd } from '@/components/learn/audio'

function mockSpeech(voices: Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService'>[]) {
  class Utterance {
    onend?: () => void
    constructor(public text: string) {}
  }
  const speak = vi.fn((utterance: Utterance) => utterance.onend?.())
  vi.stubGlobal('SpeechSynthesisUtterance', Utterance)
  vi.stubGlobal('speechSynthesis', { getVoices: () => voices, speak, cancel: vi.fn() })
  return speak
}

afterEach(() => vi.unstubAllGlobals())

describe('dialog audio', () => {
  it('passes the Japanese speech text and requested pace to a Japanese voice', async () => {
    const voice = { name: 'Japanese voice', lang: 'ja-JP', localService: true }
    const speak = mockSpeech([voice])
    const text = 'ご家族はどこにいますか？'

    await expect(playToEnd(undefined, text, 'ja-JP', 0.75)).resolves.toBe(true)
    expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text, voice, lang: 'ja-JP', rate: 0.75 }))
  })

  it('reports missing Japanese voices without speaking through another language', async () => {
    const speak = mockSpeech([{ name: 'English voice', lang: 'en-US', localService: true }])
    await expect(playToEnd(undefined, 'おはようございます。', 'ja-JP')).resolves.toBe(false)
    expect(speak).not.toHaveBeenCalled()
  })

  it('keeps the default synthesis pace for dialogs without an explicit rate', async () => {
    const speak = mockSpeech([{ name: 'English voice', lang: 'en-GB', localService: true }])
    await expect(playToEnd(undefined, 'Good morning.', 'en-GB')).resolves.toBe(true)
    expect(speak).toHaveBeenCalledWith(expect.objectContaining({ rate: 0.9 }))
  })

  it('uses the supplied MP3 at the requested pace with pitch preserved', async () => {
    const speak = mockSpeech([])
    const clip = Object.assign(new EventTarget(), { pause: vi.fn(), play: vi.fn().mockResolvedValue(undefined) })
    vi.stubGlobal('Audio', vi.fn(function () { return clip }))
    const src = '/audio/ja/dialog/sample.mp3'
    const playback = playToEnd(src, 'おはようございます。', 'ja-JP', 0.7)
    await Promise.resolve()

    expect(clip).toMatchObject({ src, playbackRate: 0.7, defaultPlaybackRate: 0.7, preservesPitch: true })
    expect(speak).not.toHaveBeenCalled()
    clip.dispatchEvent(new Event('ended'))
    await expect(playback).resolves.toBe(true)
  })
})
