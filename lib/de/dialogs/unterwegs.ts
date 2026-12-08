import type { Dialog } from '@/lib/learn/dialog'

const unterwegs: Dialog[] = [
  {
    title: 'Ketinggalan kereta sambungan',
    scene: 'Kereta Rizky terlambat. Ia bertanya kepada Bu Schneider di loket informasi stasiun.',
    a: { name: 'Rizky', voice: 'm' },
    b: { name: 'Frau Schneider', voice: 'f' },
    lines: [
      { who: 'a', text: 'Guten Tag! Ist hier die Auskunft?', id: 'Selamat siang! Apakah di sini bagian informasi?' },
      { who: 'b', text: 'Ja, an diesem Schalter bekommen Sie Auskunft. Was kann ich für Sie tun?', id: 'Ya, di loket ini Anda bisa mendapat informasi. Ada yang bisa saya bantu?' },
      { who: 'a', text: 'Mein Zug hat Verspätung. Bekomme ich meinen Anschluss nach Köln?', id: 'Kereta saya terlambat. Apakah saya masih dapat kereta sambungan ke Köln?' },
      { who: 'b', text: 'Moment. Nein, leider nicht. Die Abfahrt ist schon um zehn Uhr.', id: 'Sebentar. Sayangnya tidak. Keberangkatannya sudah jam sepuluh.' },
      { who: 'a', text: 'Oh nein! Gibt es eine andere Bahn?', id: 'Aduh! Apakah ada kereta lain?' },
      { who: 'b', text: 'Ja, um elf Uhr. Die Ankunft in Köln ist um vierzehn Uhr.', id: 'Ya, jam sebelas. Tiba di Köln jam dua siang.' },
      { who: 'a', text: 'Ist mein Ticket dann noch gültig?', id: 'Apakah tiket saya masih berlaku?' },
      { who: 'b', text: 'Ja, es ist gültig. Gehen Sie zu Bahnsteig drei.', id: 'Ya, masih berlaku. Silakan ke peron tiga.' },
      { who: 'a', text: 'Danke! Kann ich dort noch etwas zu essen kaufen?', id: 'Terima kasih! Apakah saya bisa membeli makanan di sana?' },
      { who: 'b', text: 'Ja, in der Halle gibt es einen Kiosk und einen Automaten.', id: 'Ya, di aula ada kios dan mesin penjual otomatis.' },
    ],
  },
  {
    title: 'Merencanakan perjalanan',
    scene: 'Sari baru pulang dari agen perjalanan dan bercerita kepada Lukas.',
    a: { name: 'Sari', voice: 'f' },
    b: { name: 'Lukas', voice: 'm' },
    lines: [
      { who: 'a', text: 'Lukas, ich war heute im Reisebüro.', id: 'Lukas, tadi aku ke agen perjalanan.' },
      { who: 'b', text: 'Und? Wo übernachten wir in Salzburg?', id: 'Terus? Kita menginap di mana di Salzburg?' },
      { who: 'a', text: 'In einem kleinen Hotel mit Halbpension. Frühstück und Abendessen sind dabei.', id: 'Di hotel kecil dengan paket half board. Sarapan dan makan malam sudah termasuk.' },
      { who: 'b', text: 'Super! Wie weit ist Salzburg von München entfernt?', id: 'Keren! Seberapa jauh Salzburg dari München?' },
      { who: 'a', text: 'Etwa hundertfünfzig Kilometer. Wir nehmen die Autobahn.', id: 'Sekitar seratus lima puluh kilometer. Kita lewat jalan tol.' },
      { who: 'b', text: 'Gut. Ich kaufe einen Reiseführer. Ist das Museum am Sonntag geöffnet?', id: 'Oke. Aku beli buku panduan wisata. Apa museumnya buka hari Minggu?' },
      { who: 'a', text: 'Ja, und der Eintritt kostet nur fünf Euro.', id: 'Iya, dan tiket masuknya cuma lima euro.' },
      { who: 'b', text: 'Prima. Ich rufe das Hotel an. Wie ist die Vorwahl von Österreich?', id: 'Mantap. Aku telepon hotelnya. Kode telepon Austria berapa?' },
      { who: 'a', text: 'Null null vier drei. Aber es ist schon spät, da kommt nur der Anrufbeantworter.', id: 'Nol nol empat tiga. Tapi sudah malam, nanti cuma masuk mesin penjawab.' },
      { who: 'b', text: 'Stimmt. Dann rufe ich morgen an. Kannst du bitte das Licht ausmachen?', id: 'Benar juga. Besok saja aku telepon. Tolong matikan lampunya, ya?' },
    ],
  },
]

export default unterwegs
