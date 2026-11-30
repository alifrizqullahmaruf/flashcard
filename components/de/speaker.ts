/**
 * German audio: native recording (Wiktionary / Wikimedia Commons) → Piper "Thorsten"
 * (natural German male voice, CC0 dataset) → device voice. Engine: components/learn/audio.ts.
 */
import MANIFEST from '@/lib/de/audio-manifest.json'
import { audioKey } from '@/lib/de/speech-texts'
import { makeSpeaker, type AudioEntry } from '@/components/learn/audio'

export const deSpeaker = makeSpeaker(MANIFEST as Record<string, AudioEntry>, audioKey, 'de-DE')
