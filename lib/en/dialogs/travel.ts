import type { Dialog } from '@/lib/learn/dialog'

const travel: Dialog[] = [
  {
    title: 'Memesan kamar hotel',
    scene: 'Nadia menelepon sebuah hotel di Edinburgh untuk memesan kamar saat liburan.',
    a: { name: 'Oliver', voice: 'm' },
    b: { name: 'Nadia', voice: 'f' },
    lines: [
      { who: 'a', text: 'Good afternoon, Castle View Hotel, reception speaking.', id: 'Selamat siang, Castle View Hotel, bagian resepsionis.' },
      { who: 'b', text: 'Hello, I’d like to make a reservation for three nights from the twelfth of August.', id: 'Halo, saya ingin memesan kamar untuk tiga malam mulai dua belas Agustus.' },
      { who: 'a', text: 'Let me check our availability. It’s high season, so we’re almost fully booked.', id: 'Saya cek ketersediaannya dulu. Sekarang musim ramai, jadi kami hampir penuh.' },
      { who: 'b', text: 'We need a twin room, if possible, for me and my sister.', id: 'Kami butuh kamar dengan dua ranjang, kalau bisa, untuk saya dan adik saya.' },
      { who: 'a', text: 'We have one twin room left. The rate is ninety pounds per night, including breakfast.', id: 'Kami masih punya satu kamar dua ranjang. Tarifnya sembilan puluh pound per malam, sudah termasuk sarapan.' },
      { who: 'b', text: 'That’s fine. Is it en suite?', id: 'Baik. Apakah ada kamar mandi dalam?' },
      { who: 'a', text: 'Yes, and it has a safe for your valuables. Please note the booking is non-refundable.', id: 'Ya, dan ada brankas untuk barang berharga Anda. Mohon dicatat, pemesanan ini tidak bisa dikembalikan uangnya.' },
      { who: 'b', text: 'So if we cancel, we don’t get any money back?', id: 'Jadi kalau kami batal, uangnya tidak kembali sama sekali?' },
      { who: 'a', text: 'That’s right, but you can amend the dates up to a week before.', id: 'Betul, tapi Anda bisa mengubah tanggalnya sampai seminggu sebelumnya.' },
      { who: 'b', text: 'OK. What time can we check in?', id: 'Baik. Jam berapa kami bisa check-in?' },
      { who: 'a', text: 'From three o’clock. I’ll send the confirmation to your email now.', id: 'Mulai pukul tiga. Saya akan mengirim konfirmasinya ke email Anda sekarang.' },
    ],
  },
  {
    title: 'Di bandara',
    scene: 'Hendra mengobrol dengan rekan kerjanya, Grace, sambil menunggu penerbangan ke Jakarta.',
    a: { name: 'Grace', voice: 'f' },
    b: { name: 'Hendra', voice: 'm' },
    lines: [
      { who: 'a', text: 'Have you got your boarding pass and passport?', id: 'Kamu sudah pegang boarding pass dan paspor?' },
      { who: 'b', text: 'Yes. I nearly forgot that my passport expires next year. I need to renew it soon.', id: 'Sudah. Aku hampir lupa pasporku habis masa berlakunya tahun depan. Aku harus segera memperpanjangnya.' },
      { who: 'a', text: 'Is this a direct flight to Jakarta?', id: 'Ini penerbangan langsung ke Jakarta?' },
      { who: 'b', text: 'No, there’s a stopover in Doha. It’s a long-haul flight, so I always get jet lag.', id: 'Tidak, ada transit di Doha. Ini penerbangan jarak jauh, jadi aku selalu kena jet lag.' },
      { who: 'a', text: 'Did you pay for excess baggage? Your suitcase looks really heavy.', id: 'Kamu bayar kelebihan bagasi? Kopermu kelihatan berat sekali.' },
      { who: 'b', text: 'It’s full of souvenirs for my family. I also have a lot of hand luggage.', id: 'Isinya oleh-oleh untuk keluargaku. Aku juga bawa banyak barang kabin.' },
      { who: 'a', text: 'Let’s get through security first. Then we can look at the duty-free shops.', id: 'Kita lewati pemeriksaan keamanan dulu. Setelah itu kita bisa lihat toko bebas bea.' },
      { who: 'b', text: 'Good idea. Which gate is it?', id: 'Ide bagus. Gerbangnya yang mana?' },
      { who: 'a', text: 'Gate twenty-two in Terminal Five. Boarding starts in forty minutes.', id: 'Gerbang dua puluh dua di Terminal Lima. Naik pesawat mulai empat puluh menit lagi.' },
      { who: 'b', text: 'Perfect. I asked for a window seat, so I can see the view when we take off.', id: 'Pas. Aku minta kursi dekat jendela, jadi bisa melihat pemandangan saat lepas landas.' },
    ],
  },
]

export default travel
