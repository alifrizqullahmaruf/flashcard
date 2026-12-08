import type { Dialog } from '@/lib/learn/dialog'

const wetter: Dialog[] = [
  {
    title: 'Cuaca cerah, ayo ke danau',
    scene: 'Lukas dan Dewi ingin pergi ke danau dan membicarakan cuaca hari ini.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Wie ist das Wetter heute?', id: 'Bagaimana cuaca hari ini?' },
      { who: 'b', text: 'Schön! Die Sonne scheint und der Himmel ist blau.', id: 'Cerah! Mataharinya bersinar dan langitnya biru.' },
      { who: 'a', text: 'Wie viel Grad sind es?', id: 'Berapa derajat suhunya?' },
      { who: 'b', text: 'Es sind fünfundzwanzig Grad. Es ist richtig warm.', id: 'Dua puluh lima derajat. Hangat sekali.' },
      { who: 'a', text: 'Super! Gehen wir an den See?', id: 'Asyik! Kita pergi ke danau, yuk?' },
      { who: 'b', text: 'Ja, aber am Nachmittag kommt vielleicht ein Gewitter.', id: 'Ya, tapi sore nanti mungkin ada badai petir.' },
      { who: 'a', text: 'Wirklich? Ich sehe keine Wolke.', id: 'Serius? Aku tidak melihat satu awan pun.' },
      { who: 'b', text: 'Die App sagt: viel Wind und Regen ab drei Uhr.', id: 'Kata aplikasinya: banyak angin dan hujan mulai jam tiga.' },
      { who: 'a', text: 'Dann gehen wir jetzt sofort los!', id: 'Kalau begitu kita berangkat sekarang juga!' },
    ],
  },
  {
    title: 'Mengobrol di halte bus',
    scene: 'Pagi musim dingin. Bu Weber bertemu tetangganya, Pak Pratama, di halte bus.',
    a: { name: 'Frau Weber', voice: 'f' },
    b: { name: 'Herr Pratama', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Morgen, Herr Pratama! Heute ist es aber kalt.', id: 'Selamat pagi, Pak Pratama! Hari ini dingin sekali, ya.' },
      { who: 'b', text: 'Guten Morgen, Frau Weber. Ja, es sind nur zwei Grad.', id: 'Selamat pagi, Bu Weber. Ya, suhunya cuma dua derajat.' },
      { who: 'a', text: 'Morgen soll es sogar schneien.', id: 'Katanya besok bahkan akan turun salju.' },
      { who: 'b', text: 'Schnee! Den kenne ich nur aus Filmen.', id: 'Salju! Saya hanya mengenalnya dari film.' },
      { who: 'a', text: 'Wirklich? Wie ist das Wetter in Indonesien?', id: 'Sungguh? Bagaimana cuaca di Indonesia?' },
      { who: 'b', text: 'Es ist immer heiß und meistens sonnig. Die Temperatur ist oft über dreißig Grad.', id: 'Selalu panas dan biasanya cerah. Suhunya sering di atas tiga puluh derajat.' },
      { who: 'a', text: 'Und regnet es auch viel?', id: 'Dan apakah sering hujan juga?' },
      { who: 'b', text: 'Ja, in der Regenzeit regnet es fast jeden Tag.', id: 'Ya, pada musim hujan hampir setiap hari hujan.' },
      { who: 'a', text: 'Hier ist es im Herbst oft kühl und windig.', id: 'Di sini pada musim gugur sering sejuk dan berangin.' },
      { who: 'b', text: 'Ich finde den Herbst trotzdem schön.', id: 'Meskipun begitu, menurut saya musim gugur itu indah.' },
    ],
  },
]

export default wetter
