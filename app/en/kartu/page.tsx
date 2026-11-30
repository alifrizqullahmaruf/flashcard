import { ComingSoon } from '@/components/en/ComingSoon'

export const metadata = { title: 'Kartu' }

export default function EnKartu() {
  return (
    <ComingSoon
      label="Kosakata"
      title="Kartu kata"
      items={[
        '±3.000 kata inti dari daftar terbuka NGSL & BSL, dengan arti Indonesia dan level CEFR',
        'Topik kerja & sehari-hari: sewa rumah, melamar kerja, kontrak, kesehatan, transportasi …',
        'Kolokasi yang sering salah karena terjemahan langsung (make a conclusion ✗ → reach a conclusion)',
        'Latihan ejaan: dengar lalu ketik (ejaan UK & US diterima)',
      ]}
    />
  )
}
