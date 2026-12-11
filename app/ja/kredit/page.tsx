import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Heading } from '@/components/learn/ui'
import { Disclaimer } from '@/components/ja/Disclaimer'

export const metadata = { title: 'Kredit' }

/** Sources and licences used by Klar Japanese. */
export default function JaKredit() {
  return (
    <div className="flex flex-col gap-5 text-[15px] leading-relaxed stagger-up">
      <Link href="/ja/progress" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Progress
      </Link>
      <Heading label="Credits" title="Kredit & sumber" />
      <section className="flex flex-col gap-1">
        <p className="font-semibold">Urutan goresan kanji</p>
        <p className="text-ink-muted">
          Data dari{' '}
          <a href="https://kanjivg.tagaini.net/" target="_blank" rel="noreferrer" className="underline">
            KanjiVG
          </a>{' '}
          © Ulrich Apel, dilisensikan{' '}
          <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer" className="underline">
            CC BY-SA 3.0
          </a>
          . File diambil per huruf saat kamu membukanya.
        </p>
      </section>
      <section className="flex flex-col gap-1">
        <p className="font-semibold">Romaji ↔ kana</p>
        <p className="text-ink-muted">
          Konversi memakai pustaka{' '}
          <a href="https://github.com/WaniKani/WanaKana" target="_blank" rel="noreferrer" className="underline">
            WanaKana
          </a>{' '}
          (MIT).
        </p>
      </section>
      <section className="flex flex-col gap-1">
        <p className="font-semibold">Kosakata, kalimat & soal</p>
        <p className="text-ink-muted">
          Ditulis sendiri mengikuti level JFT-Basic dan tema kehidupan & kerja di Jepang. Bukan salinan buku Irodori atau soal resmi. Info level dan skor dari situs resmi{' '}
          <a href="https://www.jpf.go.jp/jft-basic/" target="_blank" rel="noreferrer" className="underline">
            JFT-Basic
          </a>
          .
        </p>
      </section>
      <section className="flex flex-col gap-1">
        <p className="font-semibold">Gambar kartu</p>
        <p className="text-ink-muted">
          Gambar pada kartu kosakata memakai <b>Fluent Emoji</b> (gaya Flat) © Microsoft Corporation, lisensi MIT. Pilihan gambar per kata dicek manual; kata abstrak sengaja tanpa gambar.
        </p>
      </section>
      <section className="flex flex-col gap-1">
        <p className="font-semibold">Suara</p>
        <p className="text-ink-muted">Suara bahasa Jepang memakai suara bawaan perangkatmu (ja-JP). Kualitasnya tergantung perangkat.</p>
      </section>
      <Disclaimer />
    </div>
  )
}
