import type { Dialog } from '@/lib/learn/dialog'

const wohnen: Dialog[] = [
  {
    title: 'Apartemen baru',
    scene: 'Anna mengunjungi apartemen baru Budi untuk pertama kali.',
    a: { name: 'Anna', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Budi, deine neue Wohnung ist wirklich schön!', id: 'Budi, apartemen barumu bagus banget!' },
      { who: 'b', text: 'Danke! Komm rein. Hier ist das Wohnzimmer mit Balkon.', id: 'Makasih! Ayo masuk. Ini ruang tamu dengan balkon.' },
      { who: 'a', text: 'Es ist so hell! Wie viele Zimmer hast du?', id: 'Terang sekali! Kamarmu ada berapa?' },
      { who: 'b', text: 'Zwei Zimmer, eine Küche und ein Bad.', id: 'Dua kamar, satu dapur, dan satu kamar mandi.' },
      { who: 'a', text: 'Und das Schlafzimmer? Hast du schon ein Bett?', id: 'Lalu kamar tidurnya? Kamu sudah punya tempat tidur?' },
      { who: 'b', text: 'Ja, aber noch keinen Schrank. Meine Möbel kommen am Freitag.', id: 'Sudah, tapi belum ada lemari. Perabotku datang hari Jumat.' },
      { who: 'a', text: 'Ist die Wohnung ruhig?', id: 'Apartemennya tenang?' },
      { who: 'b', text: 'Ja, sehr. Nur der Hund von der Nachbarin ist manchmal laut.', id: 'Iya, tenang sekali. Cuma anjing tetanggaku kadang-kadang berisik.' },
      { who: 'a', text: 'Und die Miete? Ist sie teuer?', id: 'Lalu sewanya? Mahal?' },
      { who: 'b', text: 'Es geht. Siebenhundert Euro für sechzig Quadratmeter.', id: 'Lumayan. Tujuh ratus euro untuk enam puluh meter persegi.' },
    ],
  },
  {
    title: 'Menelepon pemilik apartemen',
    scene: 'Bu Santoso menelepon pemilik apartemennya, Pak Fischer, karena ada masalah.',
    a: { name: 'Frau Santoso', voice: 'f' },
    b: { name: 'Herr Fischer', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Tag, Herr Fischer. Hier ist Dewi Santoso aus Wohnung drei.', id: 'Selamat siang, Pak Fischer. Ini Dewi Santoso dari apartemen nomor tiga.' },
      { who: 'b', text: 'Guten Tag, Frau Santoso. Was kann ich für Sie tun?', id: 'Selamat siang, Bu Santoso. Ada yang bisa saya bantu?' },
      { who: 'a', text: 'Die Heizung ist kaputt. Es ist sehr kalt im Zimmer.', id: 'Pemanasnya rusak. Di kamar dingin sekali.' },
      { who: 'b', text: 'Oh, das tut mir leid. Morgen kommt ein Techniker.', id: 'Oh, maaf sekali. Besok teknisi akan datang.' },
      { who: 'a', text: 'Danke. Der Kühlschrank in der Küche ist auch sehr laut.', id: 'Terima kasih. Kulkas di dapur juga berisik sekali.' },
      { who: 'b', text: 'Gut, der Techniker kontrolliert auch den Kühlschrank.', id: 'Baik, teknisinya juga akan memeriksa kulkasnya.' },
      { who: 'a', text: 'Ich bin morgen nicht zu Hause. Meine Nachbarin hat einen Schlüssel.', id: 'Besok saya tidak di rumah. Tetangga saya punya kunci.' },
      { who: 'b', text: 'Kein Problem. Dann holt er den Schlüssel bei ihr.', id: 'Tidak masalah. Nanti dia ambil kuncinya dari tetangga Anda.' },
      { who: 'a', text: 'Und der Aufzug ist auch kaputt. Ich nehme immer die Treppe.', id: 'Lalu liftnya juga rusak. Saya selalu naik tangga.' },
      { who: 'b', text: 'Danke für die Information. Ich rufe heute noch den Service an.', id: 'Terima kasih informasinya. Hari ini juga saya telepon layanan perbaikan.' },
    ],
  },
]

export default wohnen
