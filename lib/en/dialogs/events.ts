import type { Dialog } from '@/lib/learn/dialog'

const events: Dialog[] = [
  {
    title: 'Undangan pernikahan',
    scene: 'Laura memberi tahu rekan kerjanya, Reza, tentang undangan pernikahan sahabatnya.',
    a: { name: 'Laura', voice: 'f' },
    b: { name: 'Reza', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guess what? I’ve got an invitation to my best friend’s wedding in June.', id: 'Coba tebak! Aku dapat undangan ke pernikahan sahabatku bulan Juni.' },
      { who: 'b', text: 'Congratulations to her! Where will it take place?', id: 'Selamat untuknya! Di mana acaranya?' },
      { who: 'a', text: 'The ceremony is in a small church, and the reception is at a hotel nearby.', id: 'Upacaranya di gereja kecil, dan resepsinya di hotel di dekat situ.' },
      { who: 'b', text: 'Sounds lovely. Is there a dress code?', id: 'Kedengarannya indah. Ada aturan berpakaiannya?' },
      { who: 'a', text: 'It’s formal, but not black tie. I’ll need a new dress.', id: 'Formal, tapi tidak harus jas resmi. Aku perlu gaun baru.' },
      { who: 'b', text: 'Can you bring a plus-one?', id: 'Kamu boleh membawa pasangan?' },
      { who: 'a', text: 'Yes, so I’ll ask my boyfriend. I have to RSVP by Friday.', id: 'Boleh, jadi aku akan mengajak pacarku. Aku harus konfirmasi kehadiran sebelum Jumat.' },
      { who: 'b', text: 'Are you giving a speech? You’re one of the bridesmaids, aren’t you?', id: 'Kamu akan memberi pidato? Kamu salah satu pengiring pengantin, kan?' },
      { who: 'a', text: 'Yes, but the best man gives the main speech. I just have to make a toast.', id: 'Ya, tapi pendamping pengantin pria yang memberi pidato utama. Aku cuma perlu bersulang.' },
      { who: 'b', text: 'And what present will you buy for the bride and groom?', id: 'Dan hadiah apa yang akan kamu beli untuk pengantin wanita dan pria?' },
      { who: 'a', text: 'They’ve asked for money for their honeymoon, so I’ll put some in a card.', id: 'Mereka minta uang untuk bulan madu, jadi aku akan menaruh uang di dalam kartu.' },
    ],
  },
  {
    title: 'Menyiapkan acara sekolah',
    scene: 'Tom dan Nina adalah panitia acara amal di sekolah anak-anak mereka.',
    a: { name: 'Tom', voice: 'm' },
    b: { name: 'Nina', voice: 'f' },
    lines: [
      { who: 'a', text: 'So, is the summer fair still going ahead on Saturday?', id: 'Jadi, bazar musim panas tetap diadakan hari Sabtu?' },
      { who: 'b', text: 'Yes, unless it rains. Then we’ll hold it in the school hall.', id: 'Ya, kecuali hujan. Kalau hujan, kita adakan di aula sekolah.' },
      { who: 'a', text: 'What’s the capacity of the hall? We expect a big crowd.', id: 'Berapa kapasitas aulanya? Kita perkirakan banyak pengunjung.' },
      { who: 'b', text: 'About three hundred guests. The organisers think that’s enough.', id: 'Sekitar tiga ratus tamu. Panitia menganggap itu cukup.' },
      { who: 'a', text: 'Good. Who’s doing the catering?', id: 'Bagus. Siapa yang mengurus konsumsinya?' },
      { who: 'b', text: 'Parents are bringing cakes, and there’ll be a barbecue and other refreshments.', id: 'Para orang tua membawa kue, dan akan ada barbeque serta hidangan ringan lainnya.' },
      { who: 'a', text: 'And we’ve got a local band for the live music, haven’t we?', id: 'Dan kita sudah punya band lokal untuk musik live, kan?' },
      { who: 'b', text: 'Yes. They’ll play on the stage after the raffle.', id: 'Ya. Mereka akan tampil di panggung setelah undian.' },
      { who: 'a', text: 'What’s the first prize this year?', id: 'Apa hadiah pertama tahun ini?' },
      { who: 'b', text: 'A weekend in Brighton. We hope to raise money for new books.', id: 'Akhir pekan di Brighton. Kami berharap bisa mengumpulkan uang untuk buku baru.' },
      { who: 'a', text: 'Great. I’ll come early to help decorate the entrance with balloons.', id: 'Bagus. Aku akan datang lebih awal untuk membantu menghias pintu masuk dengan balon.' },
    ],
  },
]

export default events
