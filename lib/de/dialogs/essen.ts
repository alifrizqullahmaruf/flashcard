import type { Dialog } from '@/lib/learn/dialog'

const essen: Dialog[] = [
  {
    title: 'Sarapan bersama',
    scene: 'Dewi menginap di rumah temannya, Jonas. Pagi-pagi Jonas menyiapkan sarapan.',
    a: { name: 'Jonas', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Guten Morgen, Dewi! Möchtest du Frühstück?', id: 'Selamat pagi, Dewi! Mau sarapan?' },
      { who: 'b', text: 'Ja, gern! Ich habe großen Hunger.', id: 'Mau dong! Aku lapar sekali.' },
      { who: 'a', text: 'Es gibt Brötchen, Käse, Butter und Eier.', id: 'Ada roti bundar, keju, mentega, dan telur.' },
      { who: 'b', text: 'Lecker! Hast du auch Kaffee?', id: 'Enak! Kamu punya kopi juga?' },
      { who: 'a', text: 'Nein, leider nicht. Aber ich habe Tee oder Saft.', id: 'Sayangnya tidak. Tapi aku punya teh atau jus.' },
      { who: 'b', text: 'Einen Tee, bitte. Mit Zucker und Milch.', id: 'Teh saja, ya. Pakai gula dan susu.' },
      { who: 'a', text: 'Was isst du in Indonesien zum Frühstück?', id: 'Di Indonesia kamu sarapan apa?' },
      { who: 'b', text: 'Oft Reis mit Ei. Manchmal auch Nudeln.', id: 'Sering nasi dengan telur. Kadang-kadang juga mi.' },
      { who: 'a', text: 'Reis am Morgen? Das möchte ich mal probieren!', id: 'Nasi pagi-pagi? Aku mau coba!' },
      { who: 'b', text: 'Dann koche ich morgen für dich.', id: 'Kalau begitu besok aku masak untukmu.' },
    ],
  },
  {
    title: 'Makan di restoran',
    scene: 'Budi makan malam di restoran. Bu Hoffmann melayaninya.',
    a: { name: 'Frau Hoffmann', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Abend! Hier ist die Speisekarte.', id: 'Selamat malam! Ini daftar menunya.' },
      { who: 'b', text: 'Danke. Ich möchte gern bestellen. Was empfehlen Sie?', id: 'Terima kasih. Saya mau pesan. Apa rekomendasi Anda?' },
      { who: 'a', text: 'Heute haben wir Fisch mit Kartoffeln und Salat.', id: 'Hari ini kami punya ikan dengan kentang dan salad.' },
      { who: 'b', text: 'Gut, das nehme ich. Und eine Suppe, bitte.', id: 'Baik, saya ambil itu. Dan satu sup, ya.' },
      { who: 'a', text: 'Und was möchten Sie trinken?', id: 'Dan Anda mau minum apa?' },
      { who: 'b', text: 'Ein Glas Wasser, bitte. Ich habe Durst.', id: 'Segelas air putih, ya. Saya haus.' },
      { who: 'a', text: 'Hat es Ihnen geschmeckt?', id: 'Apakah makanannya enak?' },
      { who: 'b', text: 'Ja, sehr lecker! Ich möchte bitte bezahlen.', id: 'Ya, enak sekali! Saya mau bayar.' },
      { who: 'a', text: 'Gern. Hier ist die Rechnung. Das macht achtzehn Euro fünfzig.', id: 'Baik. Ini tagihannya. Totalnya delapan belas euro lima puluh.' },
      { who: 'b', text: 'Zwanzig, bitte. Stimmt so.', id: 'Ini dua puluh. Kembaliannya ambil saja.' },
    ],
  },
]

export default essen
