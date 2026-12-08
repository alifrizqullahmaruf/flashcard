import type { Dialog } from '@/lib/learn/dialog'

const shopping: Dialog[] = [
  {
    title: 'Mengembalikan barang rusak',
    scene: 'Tika mengembalikan sebuah jaket ke department store di Manchester.',
    a: { name: 'Tika', voice: 'f' },
    b: { name: 'Ben', voice: 'm' },
    lines: [
      { who: 'a', text: 'Hi, I bought this jacket last week, but the zip is faulty. I’d like a refund, please.', id: 'Halo, saya membeli jaket ini minggu lalu, tapi ritsletingnya rusak. Saya ingin uang saya kembali.' },
      { who: 'b', text: 'I’m sorry about that. Have you got the receipt?', id: 'Mohon maaf soal itu. Anda membawa struknya?' },
      { who: 'a', text: 'Yes, here it is. I paid by card.', id: 'Ya, ini dia. Saya bayar pakai kartu.' },
      { who: 'b', text: 'Thank you. We can give you a refund, or you can exchange it for the same item.', id: 'Terima kasih. Kami bisa mengembalikan uang Anda, atau Anda bisa menukarnya dengan barang yang sama.' },
      { who: 'a', text: 'I’d prefer to exchange it, if you have it in a medium size.', id: 'Saya lebih suka menukarnya, kalau ada ukuran sedang.' },
      { who: 'b', text: 'Let me check. I’m afraid that size is out of stock in this colour.', id: 'Saya cek dulu. Maaf, ukuran itu sedang habis untuk warna ini.' },
      { who: 'a', text: 'Is it in stock online?', id: 'Apakah ada stoknya di toko online?' },
      { who: 'b', text: 'Yes, and delivery is free of charge. Or you could try on the black one in the changing room.', id: 'Ada, dan pengirimannya gratis. Atau Anda bisa mencoba yang hitam di kamar pas.' },
      { who: 'a', text: 'Black is fine, actually. It’s the same brand and the same price.', id: 'Hitam juga tidak apa-apa. Mereknya sama dan harganya sama.' },
      { who: 'b', text: 'Great. And remember, it has a one-year guarantee if anything else goes wrong.', id: 'Bagus. Dan ingat, ada garansi satu tahun kalau ada masalah lain.' },
    ],
  },
  {
    title: 'Paket belum datang',
    scene: 'Bayu menelepon layanan pelanggan toko online karena paketnya belum sampai.',
    a: { name: 'Bayu', voice: 'm' },
    b: { name: 'Claire', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hello, I placed an order ten days ago, but my parcel still hasn’t arrived.', id: 'Halo, saya memesan sepuluh hari lalu, tapi paket saya belum juga sampai.' },
      { who: 'b', text: 'I’m sorry to hear that. Do you have the tracking number?', id: 'Mohon maaf. Anda punya nomor pelacakannya?' },
      { who: 'a', text: 'Yes, it’s T K four five nine eight. The website says it was dispatched last Monday.', id: 'Ya, T K empat lima sembilan delapan. Di situsnya tertulis sudah dikirim Senin lalu.' },
      { who: 'b', text: 'I can see that the courier tried to deliver it on Friday, but somebody had to sign for it.', id: 'Saya lihat kurir mencoba mengantarnya hari Jumat, tapi harus ada yang menandatangani penerimaannya.' },
      { who: 'a', text: 'I was at work. Can I collect it somewhere?', id: 'Saya sedang kerja. Bisakah saya mengambilnya di suatu tempat?' },
      { who: 'b', text: 'Yes, from the post office on the High Street, or we can choose a new delivery slot.', id: 'Bisa, di kantor pos di High Street, atau kita bisa memilih jadwal pengiriman baru.' },
      { who: 'a', text: 'Saturday morning, please. Also, I think you overcharged me for postage.', id: 'Sabtu pagi, ya. Juga, sepertinya saya dikenai ongkos kirim terlalu mahal.' },
      { who: 'b', text: 'Let me look. You’re right, that was our mistake. I’ll give you a voucher for ten pounds.', id: 'Saya lihat dulu. Anda benar, itu kesalahan kami. Saya akan memberi Anda voucher sepuluh pound.' },
      { who: 'a', text: 'Thanks. And if the shoes don’t fit, what’s your returns policy?', id: 'Terima kasih. Kalau sepatunya tidak pas, bagaimana kebijakan pengembalian Anda?' },
      { who: 'b', text: 'You can return unwanted items within thirty days, in the original packaging.', id: 'Anda bisa mengembalikan barang yang tidak diinginkan dalam tiga puluh hari, dalam kemasan aslinya.' },
    ],
  },
]

export default shopping
