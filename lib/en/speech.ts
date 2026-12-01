/** Key of an English text in lib/en/audio-manifest.json (same normalisation for the build and the app). */
export const enAudioKey = (text: string) => text.trim().replace(/\s+/g, ' ')
