import JftSimulation from '@/components/ja/JftSimulation'
import { TrackLastRoute } from '@/components/learn/Engagement'

export const metadata = { title: 'Simulasi JFT-Basic' }

export default function JaSimulasiPage() {
  return (
    <>
      <TrackLastRoute course="ja" route="/ja/tes/simulasi" />
      <JftSimulation />
    </>
  )
}
