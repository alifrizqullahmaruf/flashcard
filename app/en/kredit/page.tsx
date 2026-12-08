import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Heading } from '@/components/learn/ui'
import { Disclaimer } from '@/components/en/Disclaimer'

export const metadata = { title: 'Kredit' }

const box = 'bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2 text-sm text-ink-muted'

/** Credits & licences for Klar English (word lists CC BY-SA 4.0 — plan decision K3). */
export default function EnKreditPage() {
  return (
    <div className="flex flex-col gap-4">
      <Link href="/en/progress" className="text-sm font-medium text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} />
        Progress
      </Link>
      <Heading label="Credits" title="Kredit & lisensi" />

      <section className={box}>
        <p className="font-semibold text-ink">Daftar kata</p>
        <p>
          Kosakata berdasarkan <b>New General Service List 1.2</b> (Browne, C., Culligan, B., &amp; Phillips, J.), <b>Business Service List 1.20</b> dan <b>NGSL-Spoken 1.2</b> (Browne, C., &amp;
          Culligan, B.),{' '}
          <a className="underline" href="https://www.newgeneralservicelist.com" target="_blank" rel="noreferrer">
            newgeneralservicelist.com
          </a>
          , berlisensi{' '}
          <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
            CC BY-SA 4.0
          </a>
          .
        </p>
        <p>
          Perubahan: kata dipilih dan dikelompokkan per topik, ditambah arti Indonesia, contoh kalimat, terjemahan, dan catatan. Data kosakata Klar English yang diturunkan dari daftar ini
          dirilis dengan lisensi yang sama (CC BY-SA 4.0).
        </p>
      </section>

      <section className={box}>
        <p className="font-semibold text-ink">Suara</p>
        <p>
          Kata dan kalimat dibacakan dengan suara <b>Cori</b> (bahasa Inggris British) dari Piper TTS, dilatih dari rekaman LibriVox yang berstatus domain publik. Jika file suara belum ada,
          aplikasi memakai suara bawaan perangkat.
        </p>
        <p>
          Rekaman tes Listening dan dialog di kartu memakai Cori dan beberapa pembicara dari model Piper <b>VCTK</b>, yang dilatih dari <i>CSTR VCTK Corpus</i> (Yamagishi, Veaux &amp; MacDonald, University of
          Edinburgh, 2019), lisensi{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer" className="underline">
            CC BY 4.0
          </a>
          . Perubahan: suara sintetis dari naskah yang kami tulis sendiri. Naskah dialog, naskah dan soal Listening ditulis sendiri, tidak diambil dari materi IELTS resmi.
        </p>
      </section>

      <section className={box}>
        <p className="font-semibold text-ink">Gambar kartu</p>
        <p>
          <b>Fluent Emoji</b> (gaya Flat) © Microsoft Corporation, lisensi MIT. Pilihan gambar per kata dicek manual; kata abstrak sengaja tanpa gambar.
        </p>
      </section>

      <section className={box}>
        <p className="font-semibold text-ink">Syarat & aturan tes</p>
        <p>Target band diambil dari halaman resmi pemerintah/regulator (tercantum di halaman Progress). Aturan format dan skor mengikuti informasi publik di ielts.org.</p>
      </section>

      <Disclaimer />
    </div>
  )
}
