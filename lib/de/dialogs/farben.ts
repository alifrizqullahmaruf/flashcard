import type { Dialog } from '@/lib/learn/dialog'

const farben: Dialog[] = [
  {
    title: 'Belanja jaket',
    scene: 'Sari dan Anna sedang berbelanja di toko baju dan memilih jaket baru.',
    a: { name: 'Sari', voice: 'f' },
    b: { name: 'Anna', voice: 'f' },
    lines: [
      { who: 'a', text: 'Schau mal, die Jacke hier! Wie findest du die Farbe?', id: 'Lihat deh, jaket ini! Menurutmu warnanya bagaimana?' },
      { who: 'b', text: 'Rot? Hm, ich finde Rot nicht so toll.', id: 'Merah? Hmm, menurutku merah tidak terlalu bagus.' },
      { who: 'a', text: 'Und die blaue Jacke? Die ist neu und sehr schön.', id: 'Kalau jaket biru? Itu baru dan cantik sekali.' },
      { who: 'b', text: 'Die ist toll! Aber ist sie nicht zu groß für dich?', id: 'Itu keren! Tapi bukankah terlalu besar untukmu?' },
      { who: 'a', text: 'Ja, ein bisschen. Da ist die kleine Jacke, aber nur in Schwarz.', id: 'Iya, sedikit. Itu ada jaket yang kecil, tapi hanya warna hitam.' },
      { who: 'b', text: 'Schwarz ist gut, aber ein bisschen langweilig.', id: 'Hitam bagus, tapi agak membosankan.' },
      { who: 'a', text: 'Dann nehme ich eine bunte Mütze dazu. Gelb, grün und orange!', id: 'Kalau begitu aku ambil topi kupluk warna-warni juga. Kuning, hijau, dan oranye!' },
      { who: 'b', text: 'Das ist lustig! Ist die Mütze nicht teuer?', id: 'Lucu! Topinya tidak mahal?' },
      { who: 'a', text: 'Nein, sie kostet nicht viel. Nur fünf Euro!', id: 'Tidak, harganya tidak mahal. Cuma lima euro!' },
    ],
  },
  {
    title: 'Koper hilang',
    scene: 'Budi lupa kopernya di kereta dan bertanya kepada Bu Schneider di kantor barang hilang.',
    a: { name: 'Frau Schneider', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Tag. Wie kann ich Ihnen helfen?', id: 'Selamat siang. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Guten Tag. Ich habe meinen Koffer im Zug vergessen.', id: 'Selamat siang. Koper saya tertinggal di kereta.' },
      { who: 'a', text: 'Welche Farbe hat der Koffer?', id: 'Kopernya warna apa?' },
      { who: 'b', text: 'Er ist grau und ziemlich groß.', id: 'Warnanya abu-abu dan cukup besar.' },
      { who: 'a', text: 'Ist er neu oder alt?', id: 'Kopernya baru atau lama?' },
      { who: 'b', text: 'Er ist neu. Und er hat ein kleines rosa Schild mit meinem Namen.', id: 'Baru. Dan ada label kecil warna merah muda dengan nama saya.' },
      { who: 'a', text: 'Moment, bitte. Ist das Ihr Koffer?', id: 'Sebentar, ya. Apakah ini koper Anda?' },
      { who: 'b', text: 'Nein, der ist braun und sehr schmutzig.', id: 'Bukan, yang itu cokelat dan sangat kotor.' },
      { who: 'a', text: 'Und dieser hier? Er ist grau und sauber.', id: 'Kalau yang ini? Abu-abu dan bersih.' },
      { who: 'b', text: 'Ja, das ist er! Vielen Dank, Sie sind sehr freundlich!', id: 'Ya, itu dia! Terima kasih banyak, Anda baik sekali!' },
    ],
  },
]

export default farben
