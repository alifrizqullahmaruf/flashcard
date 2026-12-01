import { MateriList } from '@/components/learn/Materi'
import { EN_GRAMMAR, getEnPractice } from '@/lib/en/grammar'

export const metadata = { title: 'Materi' }

/** Klar English grammar — same Materi screen as Klar Deutsch. */
export default function EnMateri() {
  return (
    <MateriList
      label="Grammar"
      subtitle="Grammar yang paling sering menurunkan band pelajar Indonesia."
      levels={EN_GRAMMAR}
      base="/en"
      getPractice={getEnPractice}
    />
  )
}
