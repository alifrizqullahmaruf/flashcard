import type { Dialog } from '@/lib/learn/dialog'

const freizeit: Dialog[] = [
  {
    title: 'Rencana akhir pekan',
    scene: 'Lukas dan Sari mengobrol tentang hobi dan membuat rencana untuk akhir pekan.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hallo Sari! Was machst du gern in deiner Freizeit?', id: 'Halo Sari! Apa yang suka kamu lakukan di waktu luangmu?' },
      { who: 'b', text: 'Ich spiele Klavier und ich singe in einem Verein. Und du?', id: 'Aku main piano dan aku bernyanyi di sebuah klub. Kalau kamu?' },
      { who: 'a', text: 'Ich male gern Bilder. Und ich sehe oft Filme.', id: 'Aku suka melukis gambar. Dan aku sering menonton film.' },
      { who: 'b', text: 'Am Samstag gibt es ein Konzert im Park. Hast du Lust?', id: 'Hari Sabtu ada konser di taman. Kamu mau ikut?' },
      { who: 'a', text: 'Ja, gern! Danach können wir auf eine Party gehen und tanzen.', id: 'Ya, mau! Setelah itu kita bisa pergi ke pesta dan berdansa.' },
      { who: 'b', text: 'Gute Idee. Am Sonntag möchte ich mit meinem Hund spazieren gehen.', id: 'Ide bagus. Hari Minggu aku mau jalan-jalan dengan anjingku.' },
      { who: 'a', text: 'Darf ich mitkommen? Ich mag Hunde sehr.', id: 'Boleh aku ikut? Aku suka sekali anjing.' },
      { who: 'b', text: 'Natürlich! Wir treffen uns um zehn Uhr am Schwimmbad.', id: 'Tentu saja! Kita bertemu jam sepuluh di kolam renang.' },
      { who: 'a', text: 'Super, dann können wir danach schwimmen!', id: 'Asyik, jadi setelah itu kita bisa berenang!' },
    ],
  },
  {
    title: 'Mendaftar di klub olahraga',
    scene: 'Rizky datang ke klub sepak bola dan berbicara dengan Pak Weber, pengurus klub.',
    a: { name: 'Herr Weber', voice: 'm' },
    b: { name: 'Rizky', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Tag! Kann ich Ihnen helfen?', id: 'Selamat siang! Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Guten Tag. Ich möchte in Ihrem Verein Fußball spielen.', id: 'Selamat siang. Saya ingin bermain sepak bola di klub Anda.' },
      { who: 'a', text: 'Sehr gern. Spielen Sie schon lange Fußball?', id: 'Dengan senang hati. Apakah Anda sudah lama bermain sepak bola?' },
      { who: 'b', text: 'Ja, seit zehn Jahren. Sport ist mein Hobby.', id: 'Ya, sudah sepuluh tahun. Olahraga adalah hobi saya.' },
      { who: 'a', text: 'Wir trainieren am Dienstag und am Donnerstag. Wir laufen auch viel.', id: 'Kami berlatih hari Selasa dan Kamis. Kami juga banyak berlari.' },
      { who: 'b', text: 'Gut. Gibt es im Verein auch andere Spiele?', id: 'Baik. Apakah di klub juga ada permainan lain?' },
      { who: 'a', text: 'Ja, am Freitag spielen wir Tischtennis. Im Sommer machen wir einen Ausflug.', id: 'Ya, hari Jumat kami main tenis meja. Pada musim panas kami berdarmawisata.' },
      { who: 'b', text: 'Das klingt lustig! Gibt es auch eine Party?', id: 'Kedengarannya seru! Apakah ada pesta juga?' },
      { who: 'a', text: 'Ja, im Dezember. Sie sind herzlich eingeladen.', id: 'Ya, bulan Desember. Dengan senang hati kami mengundang Anda.' },
    ],
  },
]

export default freizeit
