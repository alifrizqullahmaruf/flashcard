import type { Dialog } from '@/lib/learn/dialog'

const person: Dialog[] = [
  {
    title: 'Kenalan di kelas bahasa',
    scene: 'Hari pertama kursus bahasa Jerman. Dewi duduk di sebelah Tom.',
    a: { name: 'Tom', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hallo! Ich bin Tom. Wie heißt du?', id: 'Halo! Aku Tom. Siapa namamu?' },
      { who: 'b', text: 'Hallo, Tom! Ich heiße Dewi.', id: 'Halo, Tom! Namaku Dewi.' },
      { who: 'a', text: 'Woher kommst du, Dewi?', id: 'Kamu berasal dari mana, Dewi?' },
      { who: 'b', text: 'Ich komme aus Indonesien, aus Surabaya. Und du?', id: 'Aku dari Indonesia, dari Surabaya. Kalau kamu?' },
      { who: 'a', text: 'Ich komme aus Irland. Aber ich wohne jetzt in Deutschland.', id: 'Aku dari Irlandia. Tapi sekarang aku tinggal di Jerman.' },
      { who: 'b', text: 'Welche Sprachen sprichst du?', id: 'Bahasa apa saja yang kamu kuasai?' },
      { who: 'a', text: 'Englisch und ein bisschen Deutsch. Bist du Studentin?', id: 'Bahasa Inggris dan sedikit bahasa Jerman. Kamu mahasiswi?' },
      { who: 'b', text: 'Ja, ich bin Studentin. Ich bin zweiundzwanzig Jahre alt.', id: 'Ya, aku mahasiswi. Umurku dua puluh dua tahun.' },
    ],
  },
  {
    title: 'Mendaftar di kantor',
    scene: 'Pak Becker membantu Rina mengisi formulir pendaftaran di kantor kota.',
    a: { name: 'Herr Becker', voice: 'm' },
    b: { name: 'Rina', voice: 'f' },
    lines: [
      { who: 'a', text: 'Guten Morgen! Haben Sie einen Ausweis?', id: 'Selamat pagi! Apakah Anda punya kartu identitas?' },
      { who: 'b', text: 'Guten Morgen. Ja, hier, bitte.', id: 'Selamat pagi. Ya, ini, silakan.' },
      { who: 'a', text: 'Danke. Wie ist Ihr Familienname?', id: 'Terima kasih. Siapa nama keluarga Anda?' },
      { who: 'b', text: 'Wijaya. Ich buchstabiere: W, I, J, A, Y, A.', id: 'Wijaya. Saya eja: W, I, J, A, Y, A.' },
      { who: 'a', text: 'Und Ihr Vorname?', id: 'Dan nama depan Anda?' },
      { who: 'b', text: 'Rina. Ich wohne in der Goethestraße, Hausnummer 12.', id: 'Rina. Saya tinggal di Jalan Goethe, nomor rumah 12.' },
      { who: 'a', text: 'Und wie ist Ihre Telefonnummer?', id: 'Dan berapa nomor telepon Anda?' },
      { who: 'b', text: 'Null eins sieben sechs, zwei drei vier fünf.', id: 'Nol satu tujuh enam, dua tiga empat lima.' },
      { who: 'a', text: 'Gut. Bitte unterschreiben Sie das Formular hier.', id: 'Baik. Silakan tanda tangani formulirnya di sini.' },
      { who: 'b', text: 'Gern. Vielen Dank! Auf Wiedersehen.', id: 'Baik. Terima kasih banyak! Sampai jumpa.' },
    ],
  },
]

export default person
