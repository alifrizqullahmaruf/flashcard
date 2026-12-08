import type { Dialog } from '@/lib/learn/dialog'

const einkaufen: Dialog[] = [
  {
    title: 'Belanja baju',
    scene: 'Rizky dan Lena berbelanja baju musim dingin di sebuah toko.',
    a: { name: 'Rizky', voice: 'm' },
    b: { name: 'Lena', voice: 'f' },
    lines: [
      { who: 'a', text: 'Lena, ich brauche eine Jacke für den Winter.', id: 'Lena, aku butuh jaket untuk musim dingin.' },
      { who: 'b', text: 'Hier im Geschäft gibt es heute ein Angebot.', id: 'Di toko ini hari ini ada promo.' },
      { who: 'a', text: 'Die blaue Jacke gefällt mir. Ich möchte sie anprobieren.', id: 'Aku suka jaket biru itu. Aku mau mencobanya.' },
      { who: 'b', text: 'Welche Größe brauchst du?', id: 'Kamu butuh ukuran berapa?' },
      { who: 'a', text: 'Ich glaube, Größe fünfzig.', id: 'Kayaknya ukuran lima puluh.' },
      { who: 'b', text: 'Und wie findest du die Hose hier? Sie ist sehr billig.', id: 'Lalu menurutmu celana ini bagaimana? Murah sekali.' },
      { who: 'a', text: 'Nicht schlecht. Aber ich suche auch ein Hemd.', id: 'Lumayan. Tapi aku juga cari kemeja.' },
      { who: 'b', text: 'Die Hemden sind dort, neben den T-Shirts.', id: 'Kemejanya di sana, di sebelah kaos.' },
      { who: 'a', text: 'Super. Ist die Jacke teuer?', id: 'Oke. Jaketnya mahal?' },
      { who: 'b', text: 'Nein, nur fünfzig Euro. Nimm sie!', id: 'Tidak, cuma lima puluh euro. Ambil saja!' },
    ],
  },
  {
    title: 'Di toko bahan makanan',
    scene: 'Pak Santoso berbelanja di toko kecil. Bu Schulz adalah penjualnya.',
    a: { name: 'Frau Schulz', voice: 'f' },
    b: { name: 'Herr Santoso', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Morgen! Was darf es sein?', id: 'Selamat pagi! Mau beli apa?' },
      { who: 'b', text: 'Guten Morgen. Ein Kilo Tomaten und ein Pfund Käse, bitte.', id: 'Selamat pagi. Satu kilo tomat dan setengah kilo keju.' },
      { who: 'a', text: 'Gern. Brauchen Sie noch etwas?', id: 'Baik. Ada lagi yang Anda perlukan?' },
      { who: 'b', text: 'Ja, ein Stück Butter und eine Packung Reis.', id: 'Ya, satu batang mentega dan satu bungkus beras.' },
      { who: 'a', text: 'Hier, bitte. Möchten Sie eine Tasche?', id: 'Ini, silakan. Anda mau tas?' },
      { who: 'b', text: 'Nein, danke. Was kostet das zusammen?', id: 'Tidak, terima kasih. Semuanya berapa?' },
      { who: 'a', text: 'Das macht zwölf Euro dreißig.', id: 'Totalnya dua belas euro tiga puluh.' },
      { who: 'b', text: 'Kann ich mit Karte zahlen? Ich habe nicht genug Geld dabei.', id: 'Bisa bayar pakai kartu? Uang tunai saya tidak cukup.' },
      { who: 'a', text: 'Ja, natürlich. Das Geschäft ist auch am Samstag offen.', id: 'Ya, tentu. Toko ini juga buka hari Sabtu.' },
      { who: 'b', text: 'Sehr gut. Dann komme ich am Samstag wieder.', id: 'Bagus sekali. Kalau begitu hari Sabtu saya datang lagi.' },
    ],
  },
]

export default einkaufen
