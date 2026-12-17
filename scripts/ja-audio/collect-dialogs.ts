import { DIALOGS } from '../../lib/ja/dialogs'
import { lineKey, type Voice } from '../../lib/learn/dialog'

const lines = new Map<string, { key: string; voice: Voice; speech: string }>()
for (const dialog of Object.values(DIALOGS).flat()) {
  for (const line of dialog.lines) {
    const voice = dialog[line.who].voice
    const key = lineKey(voice, line.text)
    const previous = lines.get(key)
    if (previous && previous.speech !== line.speech) throw new Error(`Different readings for the same audio key: ${key}`)
    lines.set(key, { key, voice, speech: line.speech })
  }
}

process.stdout.write(JSON.stringify([...lines.values()]))
