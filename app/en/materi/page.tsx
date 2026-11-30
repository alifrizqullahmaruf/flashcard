import { ComingSoon } from '@/components/en/ComingSoon'

export const metadata = { title: 'Materi' }

export default function EnMateri() {
  return (
    <ComingSoon
      label="Grammar"
      title="Materi"
      items={[
        'Jamak -s & countable/uncountable',
        'Tenses: present perfect vs past simple, bentuk masa depan',
        'Articles a / an / the',
        'Subject–verb agreement',
        'Preposisi & kolokasi (jebakan terjemahan langsung)',
        'Kalimat kompleks & kata penghubung (pembeda band 6 → 7)',
        'Bahasa formal vs informal untuk surat',
      ]}
    />
  )
}
