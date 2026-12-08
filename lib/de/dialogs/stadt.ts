import type { Dialog } from '@/lib/learn/dialog'

const stadt: Dialog[] = [
  {
    title: 'Bertanya jalan ke museum',
    scene: 'Sari sedang jalan-jalan di kota dan bertanya arah kepada Bu Schneider.',
    a: { name: 'Sari', voice: 'f' },
    b: { name: 'Frau Schneider', voice: 'f' },
    lines: [
      { who: 'a', text: 'Entschuldigung, wie komme ich zum Museum?', id: 'Permisi, bagaimana cara ke museum?' },
      { who: 'b', text: 'Das Museum ist nicht weit. Sie können zu Fuß gehen.', id: 'Museumnya tidak jauh. Anda bisa jalan kaki.' },
      { who: 'a', text: 'Prima! Und wo genau ist es?', id: 'Bagus! Tepatnya di mana?' },
      { who: 'b', text: 'Gehen Sie hier geradeaus bis zur Ampel.', id: 'Dari sini jalan lurus sampai lampu lalu lintas.' },
      { who: 'a', text: 'Und dann?', id: 'Lalu?' },
      { who: 'b', text: 'An der Kreuzung gehen Sie links. Dann kommt eine Brücke.', id: 'Di perempatan Anda belok kiri. Lalu ada jembatan.' },
      { who: 'a', text: 'Ist das Museum direkt nach der Brücke?', id: 'Apakah museumnya langsung setelah jembatan?' },
      { who: 'b', text: 'Ja, rechts an der Ecke, neben der Kirche.', id: 'Ya, di sebelah kanan di sudut jalan, di samping gereja.' },
      { who: 'a', text: 'Und wo ist der Eingang?', id: 'Pintu masuknya di mana?' },
      { who: 'b', text: 'Der Eingang ist am Platz vor dem Museum. Viel Spaß!', id: 'Pintu masuknya di alun-alun depan museum. Selamat bersenang-senang!' },
    ],
  },
  {
    title: 'Naik kendaraan umum',
    scene: 'Dewi ingin ke stasiun dan bertanya kepada temannya, Lukas.',
    a: { name: 'Dewi', voice: 'f' },
    b: { name: 'Lukas', voice: 'm' },
    lines: [
      { who: 'a', text: 'Lukas, fährt der Bus zum Bahnhof?', id: 'Lukas, busnya ke stasiun nggak?' },
      { who: 'b', text: 'Nein, du musst die Straßenbahn nehmen. Die Haltestelle ist dort.', id: 'Nggak, kamu harus naik trem. Haltenya di sana.' },
      { who: 'a', text: 'Und wo kaufe ich eine Fahrkarte?', id: 'Terus aku beli tiketnya di mana?' },
      { who: 'b', text: 'Am Automaten an der Haltestelle. Ein Ticket kostet drei Euro.', id: 'Di mesin tiket di halte. Satu tiket harganya tiga euro.' },
      { who: 'a', text: 'Muss ich umsteigen?', id: 'Apa aku harus pindah kendaraan?' },
      { who: 'b', text: 'Ja, am Rathaus steigst du in die U-Bahn um.', id: 'Iya, di balai kota kamu pindah ke kereta bawah tanah.' },
      { who: 'a', text: 'Und wo muss ich aussteigen?', id: 'Terus aku harus turun di mana?' },
      { who: 'b', text: 'Am Hauptbahnhof. Dein Zug fährt von Gleis vier ab.', id: 'Di stasiun pusat. Keretamu berangkat dari jalur empat.' },
      { who: 'a', text: 'Danke! Hoffentlich ist der Weg nicht so weit.', id: 'Makasih! Semoga perjalanannya tidak terlalu jauh.' },
      { who: 'b', text: 'Nein, es dauert nur zwanzig Minuten. Gute Fahrt!', id: 'Nggak, cuma dua puluh menit. Selamat jalan!' },
    ],
  },
]

export default stadt
