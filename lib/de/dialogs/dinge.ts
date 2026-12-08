import type { Dialog } from '@/lib/learn/dialog'

const dinge: Dialog[] = [
  {
    title: 'Mencari apartemen',
    scene: 'Anna sedang mencari tempat tinggal dan minta tolong temannya, Budi.',
    a: { name: 'Anna', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Budi, hast du kurz Zeit? Ich habe ein Problem.', id: 'Budi, kamu ada waktu sebentar? Aku punya masalah.' },
      { who: 'b', text: 'Klar, Anna. Brauchst du Hilfe?', id: 'Tentu, Anna. Kamu butuh bantuan?' },
      { who: 'a', text: 'Ja. Ich suche ein Apartment. Hier ist eine Anzeige.', id: 'Iya. Aku sedang cari apartemen. Ini ada iklannya.' },
      { who: 'b', text: 'Zwei Räume im dritten Stock. Das klingt gut!', id: 'Dua ruangan di lantai empat. Kedengarannya bagus!' },
      { who: 'a', text: 'Ja, und es gibt einen Laden und ein Lokal in der Nähe.', id: 'Iya, dan di dekatnya ada toko dan restoran.' },
      { who: 'b', text: 'Und der Blick? Siehst du Bäume?', id: 'Pemandangannya bagaimana? Kelihatan pohon-pohon?' },
      { who: 'a', text: 'Ja, einen großen Baum und viele Blumen.', id: 'Iya, ada satu pohon besar dan banyak bunga.' },
      { who: 'b', text: 'Super! Und was ist dein Plan?', id: 'Keren! Terus rencanamu bagaimana?' },
      { who: 'a', text: 'Ich rufe am Anfang der Woche an. Brauche ich Papiere?', id: 'Aku telepon di awal minggu. Apa aku perlu dokumen?' },
      { who: 'b', text: 'Ja, bring deinen Pass und alle Papiere. Viel Glück!', id: 'Iya, bawa paspormu dan semua dokumen. Semoga berhasil!' },
    ],
  },
  {
    title: 'Belanja di toko kelontong',
    scene: 'Bu Schneider berbelanja bahan makanan di toko kecil milik Pak Weber.',
    a: { name: 'Herr Weber', voice: 'm' },
    b: { name: 'Frau Schneider', voice: 'f' },
    lines: [
      { who: 'a', text: 'Guten Tag! Kann ich Ihnen helfen?', id: 'Selamat siang! Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Ja, bitte. Ich brauche Lebensmittel für das Wochenende.', id: 'Ya, tolong. Saya perlu bahan makanan untuk akhir pekan.' },
      { who: 'a', text: 'Gern. Unser Schinken ist heute sehr gut.', id: 'Baik. Ham kami hari ini sangat bagus.' },
      { who: 'b', text: 'Dann nehme ich zweihundert Gramm Schinken. Und ein Kilo Birnen, bitte.', id: 'Kalau begitu saya ambil dua ratus gram ham. Dan satu kilo pir, ya.' },
      { who: 'a', text: 'Moment, ich lege die Birnen auf die Waage. Das Gewicht ist genau ein Kilo.', id: 'Sebentar, saya taruh pirnya di timbangan. Beratnya pas satu kilo.' },
      { who: 'b', text: 'Prima. Haben Sie auch Öl?', id: 'Bagus. Apakah Anda juga punya minyak?' },
      { who: 'a', text: 'Ja, hier, bitte. Oh, die Maschine an der Kasse geht nicht!', id: 'Ya, ini silakan. Aduh, mesin di kasir tidak berfungsi!' },
      { who: 'b', text: 'Kein Problem, ich habe Zeit.', id: 'Tidak masalah, saya ada waktu.' },
      { who: 'a', text: 'Danke. So, jetzt ist alles wieder in Ordnung. Das macht zwölf Euro.', id: 'Terima kasih. Nah, sekarang semuanya beres lagi. Totalnya dua belas euro.' },
      { who: 'b', text: 'Hier, bitte. Jetzt habe ich Appetit auf ein Brot!', id: 'Ini, silakan. Sekarang saya jadi ingin makan roti!' },
    ],
  },
]

export default dinge
