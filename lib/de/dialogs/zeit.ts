import type { Dialog } from '@/lib/learn/dialog'

const zeit: Dialog[] = [
  {
    title: 'Rencana akhir pekan',
    scene: 'Lukas mengajak Sari menonton film di akhir pekan.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Sari, was machst du am Wochenende?', id: 'Sari, akhir pekan ini kamu ngapain?' },
      { who: 'b', text: 'Am Samstag arbeite ich, aber am Sonntag bin ich frei.', id: 'Hari Sabtu aku kerja, tapi hari Minggu aku bebas.' },
      { who: 'a', text: 'Super! Gehen wir am Sonntag am Nachmittag ins Kino?', id: 'Asyik! Minggu sore kita ke bioskop, yuk?' },
      { who: 'b', text: 'Gern. Um wie viel Uhr?', id: 'Boleh. Jam berapa?' },
      { who: 'a', text: 'Der Film beginnt um drei Uhr. Er dauert zwei Stunden.', id: 'Filmnya mulai jam tiga. Durasinya dua jam.' },
      { who: 'b', text: 'Okay. Am Sonntag stehe ich immer spät auf.', id: 'Oke. Hari Minggu aku selalu bangun siang.' },
      { who: 'a', text: 'Ich auch! Am Wochenende stehe ich nie früh auf.', id: 'Aku juga! Kalau akhir pekan aku tidak pernah bangun pagi.' },
      { who: 'b', text: 'Und am Abend? Wollen wir danach essen gehen?', id: 'Lalu malamnya? Habis itu kita makan, yuk?' },
      { who: 'a', text: 'Gute Idee. Ich rufe dich morgen an.', id: 'Ide bagus. Besok aku telepon kamu.' },
      { who: 'b', text: 'Prima, bis morgen!', id: 'Sip, sampai besok!' },
    ],
  },
  {
    title: 'Membuat janji ke dokter',
    scene: 'Pak Hidayat menelepon praktik dokter. Bu Klein menjawab di resepsionis.',
    a: { name: 'Frau Klein', voice: 'f' },
    b: { name: 'Herr Hidayat', voice: 'm' },
    lines: [
      { who: 'a', text: 'Praxis Doktor Braun, guten Morgen!', id: 'Praktik Dokter Braun, selamat pagi!' },
      { who: 'b', text: 'Guten Morgen. Ich brauche bitte einen Termin.', id: 'Selamat pagi. Saya perlu membuat janji temu.' },
      { who: 'a', text: 'Gern. Geht es am Montag um zehn Uhr?', id: 'Baik. Bisa hari Senin jam sepuluh?' },
      { who: 'b', text: 'Am Montag arbeite ich leider. Geht es auch am Dienstag?', id: 'Sayangnya hari Senin saya kerja. Bisa hari Selasa?' },
      { who: 'a', text: 'Am Dienstag leider nicht. Aber am Mittwoch, am Vormittag?', id: 'Hari Selasa sayangnya tidak bisa. Tapi bagaimana kalau hari Rabu pagi?' },
      { who: 'b', text: 'Ja, das passt. Welches Datum ist das?', id: 'Ya, cocok. Itu tanggal berapa?' },
      { who: 'a', text: 'Das ist der zwölfte Mai, um neun Uhr.', id: 'Itu tanggal dua belas Mei, jam sembilan.' },
      { who: 'b', text: 'Gut. Ich war noch nie bei Ihnen.', id: 'Baik. Saya belum pernah ke praktik ini.' },
      { who: 'a', text: 'Dann kommen Sie bitte zehn Minuten früher.', id: 'Kalau begitu silakan datang sepuluh menit lebih awal.' },
      { who: 'b', text: 'Mache ich. Vielen Dank, bis Mittwoch!', id: 'Baik. Terima kasih banyak, sampai hari Rabu!' },
    ],
  },
]

export default zeit
