import type { Dialog } from '@/lib/learn/dialog'

const formular: Dialog[] = [
  {
    title: 'Mendaftar kursus bahasa',
    scene: 'Budi mendaftar kursus bahasa Jerman. Bu Schneider membantunya mengisi formulir.',
    a: { name: 'Frau Schneider', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Tag! Kann ich Ihnen helfen?', id: 'Selamat siang! Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Guten Tag. Ich möchte mich für den Deutschkurs anmelden.', id: 'Selamat siang. Saya ingin mendaftar kursus bahasa Jerman.' },
      { who: 'a', text: 'Gern. Hier ist die Anmeldung. Wo sind Sie geboren?', id: 'Baik. Ini formulir pendaftarannya. Anda lahir di mana?' },
      { who: 'b', text: 'In Indonesien. Mein Geburtsort ist Bandung.', id: 'Di Indonesia. Tempat lahir saya Bandung.' },
      { who: 'a', text: 'Und Ihr Geburtsjahr?', id: 'Dan tahun lahir Anda?' },
      { who: 'b', text: 'Neunzehnhundertachtundneunzig.', id: 'Seribu sembilan ratus sembilan puluh delapan.' },
      { who: 'a', text: 'Danke. Bitte hier männlich ankreuzen. Und Ihr Familienstand?', id: 'Terima kasih. Tolong beri tanda silang di sini untuk laki-laki. Dan status perkawinan Anda?' },
      { who: 'b', text: 'Ich bin ledig.', id: 'Saya lajang.' },
      { who: 'a', text: 'Der Kurs kostet zweihundert Euro. Möchten Sie bar zahlen?', id: 'Kursusnya dua ratus euro. Anda mau bayar tunai?' },
      { who: 'b', text: 'Nein, ich überweise das Geld von meinem Konto.', id: 'Tidak, saya transfer uangnya dari rekening saya.' },
    ],
  },
  {
    title: 'Ngobrol soal kehidupan',
    scene: 'Lukas dan Sari minum kopi bersama dan mengobrol tentang hidup Sari di Jerman.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Sari, vermisst du deine Heimat?', id: 'Sari, kamu kangen kampung halaman?' },
      { who: 'b', text: 'Ja, manchmal. Meine Verwandten wohnen alle in Indonesien.', id: 'Ya, kadang-kadang. Semua kerabatku tinggal di Indonesia.' },
      { who: 'a', text: 'Und dein Partner? Ist er auch Ausländer?', id: 'Lalu pasanganmu? Dia juga orang asing?' },
      { who: 'b', text: 'Nein, er ist Deutscher. Er ist Hausmann und kocht für uns.', id: 'Bukan, dia orang Jerman. Dia bapak rumah tangga dan memasak untuk kami.' },
      { who: 'a', text: 'Toll! Und was macht dein Studium?', id: 'Keren! Lalu bagaimana kuliahmu?' },
      { who: 'b', text: 'Mein Studium ist fertig. Jetzt bin ich selbstständig.', id: 'Kuliahku sudah selesai. Sekarang aku bekerja mandiri.' },
      { who: 'a', text: 'Super! Und euer Sohn?', id: 'Hebat! Lalu anak laki-laki kalian?' },
      { who: 'b', text: 'Er geht in den Kindergarten hier im Ort.', id: 'Dia masuk taman kanak-kanak di kota kecil ini.' },
      { who: 'a', text: 'Gibt es dort viele ausländische Kinder?', id: 'Di sana banyak anak dari luar negeri?' },
      { who: 'b', text: 'Ja, sehr viele. Herzliche Grüße an deine Familie!', id: 'Ya, banyak sekali. Salam hangat untuk keluargamu!' },
    ],
  },
]

export default formular
