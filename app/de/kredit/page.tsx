import Link from 'next/link'
import { ArrowLeft, Mic, AudioLines, Smile } from 'lucide-react'
import NATIVE_AUDIO from '@/lib/de/native-audio.json'

export const metadata = { title: 'Kredit audio & gambar' }

export default function KreditPage() {
  const natives = Object.values(NATIVE_AUDIO)
    .sort((a, b) => a.word.localeCompare(b.word, 'de'))

  return (
    <div className="flex flex-col gap-4">
      <Link href="/de/progress" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />Progress
      </Link>
      <h1 className="font-display font-extrabold text-3xl">Kredit audio</h1>

      <section className="paper-card border-2 border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
        <p className="font-extrabold flex items-center gap-2"><Mic size={18} strokeWidth={2.4} />Rekaman penutur asli</p>
        <p className="text-sm text-ink-muted">
          Sebagian kata memakai rekaman penutur asli bahasa Jerman dari Wikimedia Commons.
          Kami menyesuaikan volume, menambahkan jeda di awal dan akhir, lalu mengubah formatnya menjadi MP3.
          Mode pelan memperlambat pemutaran. Setiap rekaman hasil adaptasi tetap memakai lisensi yang tercantum di bawah ini.
        </p>
        <ul className="text-sm flex flex-col gap-1.5 mt-1">
          {natives.map((n) => (
            <li key={n.file} className="flex flex-wrap gap-x-1.5">
              <b lang="de">{n.word}</b>
              <a href={n.page} target="_blank" rel="noreferrer" className="underline text-sky-dark">{n.file}</a>
              <span>oleh {n.author}</span>
              <a href={n.licenseUrl} target="_blank" rel="noreferrer" className="underline text-sky-dark">{n.license}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="paper-card border-2 border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
        <p className="font-extrabold flex items-center gap-2"><AudioLines size={18} strokeWidth={2.4} />Suara kalimat</p>
        <p className="text-sm text-ink-muted">
          Kata lainnya dan kalimat contoh memakai suara sintetis <b>Thorsten</b> yang dibuat dengan Piper TTS dari dataset terbuka Thorsten-Voice (CC0). Dialog latihan ujian (Hören) dan dialog di tiap kategori kartu juga memakai suara perempuan <b>Kerstin</b> dari dataset terbuka Piper (CC0).
        </p>
      </section>
      <section className="paper-card border-2 border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
        <p className="font-extrabold flex items-center gap-2"><Smile size={18} strokeWidth={2.4} />Gambar kartu</p>
        <p className="text-sm text-ink-muted">
          Gambar pada kartu kosakata memakai <b>Fluent Emoji</b> (gaya Flat) © Microsoft Corporation, lisensi MIT. Pilihan gambar per kata dicek manual; kata abstrak sengaja tanpa gambar.
        </p>
      </section>
    </div>
  )
}
