import { MateriList } from '@/components/learn/Materi'
import { LEVELS } from '@/lib/de/content'
import { getPractice } from '@/lib/de/exercises'

export default function MateriPage() {
  return <MateriList label="Grammatik" subtitle="Yang wajib dikuasai untuk tiap level Goethe-Zertifikat." levels={LEVELS} base="/de" getPractice={getPractice} />
}
