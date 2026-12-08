import type { Dialog } from '@/lib/learn/dialog'

const arbeit: Dialog[] = [
  {
    title: 'Ngobrol soal pekerjaan',
    scene: 'Lukas bertemu Sari dan bertanya tentang pekerjaan barunya.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hallo Sari! Arbeitest du jetzt?', id: 'Halo Sari! Sekarang kamu sudah bekerja?' },
      { who: 'b', text: 'Ja, ich habe einen neuen Job. Ich bin Krankenschwester.', id: 'Iya, aku punya pekerjaan baru. Aku perawat.' },
      { who: 'a', text: 'Toll! Arbeitest du Vollzeit?', id: 'Keren! Kamu kerja penuh waktu?' },
      { who: 'b', text: 'Nein, nur Teilzeit. Ich studiere auch noch.', id: 'Nggak, cuma paruh waktu. Aku juga masih kuliah.' },
      { who: 'a', text: 'Ist die Arbeit schwer?', id: 'Pekerjaannya berat?' },
      { who: 'b', text: 'Manchmal. Aber meine Kolleginnen sind sehr nett. Und du?', id: 'Kadang-kadang. Tapi rekan-rekan kerjaku baik sekali. Kalau kamu?' },
      { who: 'a', text: 'Ich mache ein Praktikum in einer Fabrik. Ich will Ingenieur werden.', id: 'Aku magang di sebuah pabrik. Aku ingin jadi insinyur.' },
      { who: 'b', text: 'Super! Verdienst du dort Geld?', id: 'Keren! Kamu dapat gaji di sana?' },
      { who: 'a', text: 'Ja, aber nicht viel. Wann hast du heute Feierabend?', id: 'Iya, tapi tidak banyak. Hari ini kamu pulang kerja jam berapa?' },
      { who: 'b', text: 'Um fünf. Dann bin ich frei. Gehen wir ins Café?', id: 'Jam lima. Setelah itu aku bebas. Kita ke kafe, yuk?' },
    ],
  },
  {
    title: 'Hari pertama di kantor',
    scene: 'Budi mulai bekerja di sebuah perusahaan. Bu Schneider, atasannya, menyambutnya.',
    a: { name: 'Frau Schneider', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Morgen! Ich bin Frau Schneider, Ihre Chefin. Willkommen in unserer Firma!', id: 'Selamat pagi! Saya Bu Schneider, atasan Anda. Selamat datang di perusahaan kami!' },
      { who: 'b', text: 'Guten Morgen, Frau Schneider. Danke! Wo ist mein Büro?', id: 'Selamat pagi, Bu Schneider. Terima kasih! Di mana kantor saya?' },
      { who: 'a', text: 'Hier, bitte. Das ist Ihr Arbeitsplatz und Ihr Computer.', id: 'Di sini, silakan. Ini meja kerja dan komputer Anda.' },
      { who: 'b', text: 'Sehr schön. Um wie viel Uhr muss ich anfangen?', id: 'Bagus sekali. Jam berapa saya harus mulai?' },
      { who: 'a', text: 'Um acht Uhr. Um zwölf Uhr machen wir eine Pause.', id: 'Jam delapan. Jam dua belas kita istirahat.' },
      { who: 'b', text: 'Und wann ist Feierabend?', id: 'Lalu jam berapa pulang kerja?' },
      { who: 'a', text: 'Um halb fünf. Um zehn Uhr haben wir heute eine Besprechung.', id: 'Jam setengah lima. Hari ini jam sepuluh kita ada rapat.' },
      { who: 'b', text: 'Gut. Lerne ich dort auch meine Kollegen kennen?', id: 'Baik. Apakah di sana saya juga berkenalan dengan rekan-rekan kerja saya?' },
      { who: 'a', text: 'Ja, natürlich. Keine Sorge, die Arbeit ist nicht schwer.', id: 'Ya, tentu. Jangan khawatir, pekerjaannya tidak berat.' },
      { who: 'b', text: 'Vielen Dank. Dann fange ich gleich an!', id: 'Terima kasih banyak. Kalau begitu saya langsung mulai!' },
    ],
  },
]

export default arbeit
