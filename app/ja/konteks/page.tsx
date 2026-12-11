import { Heading } from '@/components/learn/ui'
import JaContextPractice from '@/components/ja/ContextPractice'
import { TrackLastRoute } from '@/components/learn/Engagement'

export const metadata = { title: 'Latihan konteks' }

/** Fill-in & dictation with studied words — the Japanese counterpart of /de/konteks and /en/konteks. */
export default function JaKonteksPage() {
  return (
    <div className="flex flex-col gap-4 stagger-up">
      <TrackLastRoute course="ja" route="/ja/konteks" />
      <Heading label="文脈 · In context" title="Latihan konteks" subtitle="Kalimat rumpang & dikte dari kalimat contoh kata yang sudah kamu pelajari. Ketik dalam kana." />
      <JaContextPractice />
    </div>
  )
}
