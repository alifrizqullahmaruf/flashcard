import type { Dialog } from '@/lib/learn/dialog'

const pronomen: Dialog[] = [
  {
    title: 'Hadiah untuk ibu',
    scene: 'Kakak beradik Lukas dan Sari mencari hadiah ulang tahun untuk ibu mereka.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Sari, unsere Mutter hat am Sonntag Geburtstag.', id: 'Sari, ibu kita ulang tahun hari Minggu.' },
      { who: 'b', text: 'Ich weiß. Was schenken wir ihr?', id: 'Aku tahu. Kita kasih hadiah apa untuknya?' },
      { who: 'a', text: 'Vielleicht ein Buch? Sie liest doch gern.', id: 'Mungkin buku? Dia kan suka membaca.' },
      { who: 'b', text: 'Nein, sie hat schon alle Bücher von ihrer Lieblingsautorin.', id: 'Jangan, dia sudah punya semua buku dari penulis favoritnya.' },
      { who: 'a', text: 'Und dieser Schal hier? Er ist schön und nicht teuer.', id: 'Kalau syal ini? Bagus dan tidak mahal.' },
      { who: 'b', text: 'Gut, den kaufen wir. Ich bezahle ihn, und du kaufst Blumen.', id: 'Oke, kita beli itu. Aku yang bayar syalnya, dan kamu beli bunga.' },
      { who: 'a', text: 'Einverstanden. Wann treffen wir uns am Sonntag?', id: 'Setuju. Hari Minggu kita ketemu jam berapa?' },
      { who: 'b', text: 'Um zehn Uhr. Ich hole dich ab.', id: 'Jam sepuluh. Aku jemput kamu.' },
      { who: 'a', text: 'Super, dann gehen wir beide zusammen zu ihr.', id: 'Asyik, jadi kita berdua pergi bersama ke rumahnya.' },
    ],
  },
  {
    title: 'Membuat janji dokter',
    scene: 'Budi menelepon praktik dokter dan berbicara dengan Bu Schneider di bagian pendaftaran.',
    a: { name: 'Frau Schneider', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Praxis Doktor Weber, guten Tag. Hier spricht Frau Schneider.', id: 'Praktik Dokter Weber, selamat siang. Dengan Ibu Schneider.' },
      { who: 'b', text: 'Guten Tag. Mein Name ist Budi Santoso. Ich brauche einen Termin.', id: 'Selamat siang. Nama saya Budi Santoso. Saya perlu janji temu.' },
      { who: 'a', text: 'Was für ein Problem haben Sie?', id: 'Anda punya keluhan apa?' },
      { who: 'b', text: 'Mein Rücken tut weh, schon seit einer Woche.', id: 'Punggung saya sakit, sudah seminggu ini.' },
      { who: 'a', text: 'Können Sie am Montag zwischen neun und elf Uhr kommen?', id: 'Bisakah Anda datang hari Senin antara jam sembilan dan sebelas?' },
      { who: 'b', text: 'Ja, das geht. Kann man mit dem Bus zu Ihnen kommen?', id: 'Ya, bisa. Apakah bisa ke tempat Anda naik bus?' },
      { who: 'a', text: 'Ja, der Bus fährt durch die Altstadt. Die Haltestelle ist vor der Praxis.', id: 'Ya, busnya lewat kota tua. Haltenya ada di depan praktik.' },
      { who: 'b', text: 'Gut. Muss ich etwas mitbringen?', id: 'Baik. Apakah saya harus membawa sesuatu?' },
      { who: 'a', text: 'Ja, bitte bringen Sie Ihre Versicherungskarte mit.', id: 'Ya, tolong bawa kartu asuransi Anda.' },
      { who: 'b', text: 'Mache ich. Vielen Dank. Auf Wiederhören!', id: 'Baik. Terima kasih banyak. Sampai jumpa!' },
    ],
  },
]

export default pronomen
