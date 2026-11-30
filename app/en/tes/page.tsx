import { ComingSoon } from '@/components/en/ComingSoon'

export const metadata = { title: 'Tes' }

export default function EnTes() {
  return (
    <ComingSoon
      label="Test"
      title="Tes IELTS"
      subtitle="General Training · format komputer"
      items={[
        'Listening (didahulukan): 4 bagian, audio diputar sekali seperti tes komputer',
        'Reading General Training: teks sehari-hari, teks kerja, satu teks panjang',
        'Writing: surat dengan pemeriksa 3 poin wajib & nada, lalu esai',
        'Speaking: rekam jawaban Part 1–3, latihan pelafalan (th, v, konsonan akhir)',
        'Simulasi bertimer + rapor: perkiraan band per skill dibandingkan targetmu',
      ]}
    />
  )
}
