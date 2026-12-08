import type { Dialog } from '@/lib/learn/dialog'

const adverbien: Dialog[] = [
  {
    title: 'Ngobrol santai di kafe',
    scene: 'Budi dan Lena bertemu di kafe dan bercerita tentang kesibukan mereka.',
    a: { name: 'Budi', voice: 'm' },
    b: { name: 'Lena', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hallo Lena! Was machst du zurzeit?', id: 'Halo Lena! Kamu sedang sibuk apa sekarang?' },
      { who: 'b', text: 'Ich arbeite gerade sehr viel. Und du?', id: 'Aku sedang banyak sekali kerja. Kalau kamu?' },
      { who: 'a', text: 'Ich lerne meistens allein für meine Prüfung.', id: 'Aku biasanya belajar sendirian untuk ujianku.' },
      { who: 'b', text: 'Und wann ist die Prüfung?', id: 'Lalu kapan ujiannya?' },
      { who: 'a', text: 'Schon nächste Woche. Dann habe ich endlich mehr Zeit.', id: 'Sudah minggu depan. Setelah itu akhirnya aku punya lebih banyak waktu.' },
      { who: 'b', text: 'Wunderbar! Dann gehen wir bald zusammen ins Kino.', id: 'Bagus sekali! Kalau begitu sebentar lagi kita nonton bioskop bersama.' },
      { who: 'a', text: 'Gern! Was sind deine Lieblingsfilme?', id: 'Mau! Film favoritmu apa saja?' },
      { who: 'b', text: 'Komödien finde ich am besten. Und du?', id: 'Menurutku film komedi yang paling bagus. Kalau kamu?' },
      { who: 'a', text: 'Ich auch. Im Sommer gibt es draußen im Park ein Kino.', id: 'Aku juga. Pada musim panas ada bioskop terbuka di taman.' },
      { who: 'b', text: 'Toll, das ist bestimmt günstig. Also, bis bald!', id: 'Keren, pasti murah. Jadi, sampai jumpa lagi!' },
    ],
  },
  {
    title: 'Mencari kantor di gedung',
    scene: 'Sari mencari kantor Bu Klein dan bertanya kepada Pak Weber di meja informasi.',
    a: { name: 'Sari', voice: 'f' },
    b: { name: 'Herr Weber', voice: 'm' },
    lines: [
      { who: 'a', text: 'Entschuldigung, wo ist das Büro von Frau Klein?', id: 'Permisi, di mana kantor Ibu Klein?' },
      { who: 'b', text: 'Das ist oben, im dritten Stock.', id: 'Itu di atas, di lantai empat.' },
      { who: 'a', text: 'Gibt es hier einen Aufzug? Ich habe es eilig.', id: 'Apakah di sini ada lift? Saya sedang terburu-buru.' },
      { who: 'b', text: 'Ja, da hinten. Die Treppe ist gleich daneben.', id: 'Ya, di belakang sana. Tangganya tepat di sebelahnya.' },
      { who: 'a', text: 'Und dann? Ist das weit?', id: 'Lalu? Apakah jauh?' },
      { who: 'b', text: 'Nein, das ist ganz einfach. Oben gehen Sie dann rechts weiter.', id: 'Tidak, gampang sekali. Sampai di atas, Anda belok kanan.' },
      { who: 'a', text: 'Ist Frau Klein jetzt im Büro?', id: 'Apakah Ibu Klein sekarang ada di kantor?' },
      { who: 'b', text: 'Ich glaube schon. Sie ist meistens pünktlich da.', id: 'Saya rasa begitu. Beliau biasanya datang tepat waktu.' },
      { who: 'a', text: 'Gut, dann gehe ich sofort hoch. Vielen Dank!', id: 'Baik, kalau begitu saya langsung naik. Terima kasih banyak!' },
      { who: 'b', text: 'Gern. Bitte seien Sie oben leise. Dort ist gerade eine Prüfung.', id: 'Sama-sama. Tolong jangan berisik di atas. Di sana sedang ada ujian.' },
    ],
  },
]

export default adverbien
