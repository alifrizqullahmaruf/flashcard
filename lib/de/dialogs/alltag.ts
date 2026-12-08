import type { Dialog } from '@/lib/learn/dialog'

const alltag: Dialog[] = [
  {
    title: 'Pagi hari di flat',
    scene: 'Pagi hari di flat bersama. Lukas dan Sari bersiap-siap sebelum keluar rumah.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Guten Morgen, Sari! Kann ich jetzt duschen?', id: 'Selamat pagi, Sari! Boleh aku mandi sekarang?' },
      { who: 'b', text: 'Ja, die Dusche ist frei. Ich muss mich noch anziehen.', id: 'Ya, kamar mandinya kosong. Aku masih harus berpakaian.' },
      { who: 'a', text: 'Danke! Möchtest du dann mit mir frühstücken?', id: 'Makasih! Nanti kamu mau sarapan bareng aku?' },
      { who: 'b', text: 'Gern. Aber hier riecht es komisch. Rauchst du?', id: 'Boleh. Tapi di sini baunya aneh. Kamu merokok?' },
      { who: 'a', text: 'Nein, ich rauche keine Zigaretten mehr. Das ist der Toaster.', id: 'Nggak, aku sudah tidak merokok lagi. Itu pemanggang rotinya.' },
      { who: 'b', text: 'Oh nein, der Toaster ist kaputt! Kannst du ihn reparieren?', id: 'Aduh, pemanggang rotinya rusak! Kamu bisa memperbaikinya?' },
      { who: 'a', text: 'Ich versuche es. Leg das Brot bitte auf den Tisch.', id: 'Aku coba. Tolong taruh rotinya di atas meja.' },
      { who: 'b', text: 'Okay. Ich muss um acht Uhr ein Paket abholen.', id: 'Oke. Jam delapan aku harus mengambil paket.' },
      { who: 'a', text: 'Kannst du dann auch meine Briefe mitnehmen?', id: 'Sekalian kamu bisa bawa surat-suratku juga?' },
      { who: 'b', text: 'Klar, kein Problem!', id: 'Tentu, nggak masalah!' },
    ],
  },
  {
    title: 'Laptop rusak di toko servis',
    scene: 'Dewi membawa laptopnya ke toko servis. Pak Weber melayaninya.',
    a: { name: 'Dewi', voice: 'f' },
    b: { name: 'Herr Weber', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Tag! Entschuldigen Sie, können Sie meinen Laptop reparieren?', id: 'Selamat siang! Permisi, apakah Anda bisa memperbaiki laptop saya?' },
      { who: 'b', text: 'Guten Tag. Was ist das Problem?', id: 'Selamat siang. Apa masalahnya?' },
      { who: 'a', text: 'Eine Taste fehlt. Und ich kann nichts mehr drucken.', id: 'Ada satu tombol yang hilang. Dan saya tidak bisa mencetak apa-apa lagi.' },
      { who: 'b', text: 'Ich erkläre es Ihnen. Sie müssen dieses Symbol anklicken.', id: 'Saya jelaskan kepada Anda. Anda harus mengeklik simbol ini.' },
      { who: 'a', text: 'Ah, jetzt verstehe ich. Und die Taste?', id: 'Oh, sekarang saya mengerti. Lalu tombolnya?' },
      { who: 'b', text: 'Die Reparatur dauert zwei Tage. Ich empfehle eine neue Tastatur.', id: 'Perbaikannya butuh dua hari. Saya sarankan keyboard baru.' },
      { who: 'a', text: 'Gut. Kann ich den Laptop heute hier abgeben?', id: 'Baik. Bisakah saya menitipkan laptopnya di sini hari ini?' },
      { who: 'b', text: 'Ja, natürlich. Sie können ihn am Freitag abholen.', id: 'Ya, tentu. Anda bisa mengambilnya hari Jumat.' },
      { who: 'a', text: 'Vielen Dank für Ihre Hilfe!', id: 'Terima kasih banyak atas bantuan Anda!' },
      { who: 'b', text: 'Gern geschehen. Auf Wiedersehen!', id: 'Sama-sama. Sampai jumpa!' },
    ],
  },
]

export default alltag
