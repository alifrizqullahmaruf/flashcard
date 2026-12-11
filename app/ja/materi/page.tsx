import { MateriList } from '@/components/learn/Materi'
import { JA_GRAMMAR, getJaPractice } from '@/lib/ja/grammar'

export const metadata = { title: 'Materi' }

/** Klar Japanese sentence patterns — same Materi screen as the other courses. */
export default function JaMateri() {
  return (
    <div className="tab-fade-in">
      <MateriList
        label="文法 · Grammar"
        subtitle="Partikel dan pola kalimat untuk bagian Percakapan & Ekspresi JFT-Basic."
        levels={JA_GRAMMAR}
        base="/ja"
        getPractice={getJaPractice}
      />
    </div>
  )
}
