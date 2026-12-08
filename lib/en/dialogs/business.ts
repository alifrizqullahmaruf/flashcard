import type { Dialog } from '@/lib/learn/dialog'

const business: Dialog[] = [
  {
    title: 'Cerita sebuah usaha kecil',
    scene: 'Dewi mewawancarai James, pendiri usaha kopi, untuk tugas kuliahnya tentang bisnis.',
    a: { name: 'Dewi', voice: 'f' },
    b: { name: 'James', voice: 'm' },
    lines: [
      { who: 'a', text: 'Thanks for meeting me. Could you tell me how the company started?', id: 'Terima kasih sudah mau bertemu. Bisa ceritakan bagaimana perusahaan ini dimulai?' },
      { who: 'b', text: 'Of course. I founded it eight years ago as a small business with one coffee van.', id: 'Tentu. Saya mendirikannya delapan tahun lalu sebagai usaha kecil dengan satu mobil kopi.' },
      { who: 'a', text: 'And now you run a chain of six cafés. Was it profitable from the start?', id: 'Dan sekarang Anda menjalankan jaringan enam kafe. Apakah sudah untung sejak awal?' },
      { who: 'b', text: 'Not at all. We made a loss in the first year and only managed to break even in the second.', id: 'Sama sekali tidak. Kami rugi di tahun pertama dan baru bisa balik modal di tahun kedua.' },
      { who: 'a', text: 'What changed?', id: 'Apa yang berubah?' },
      { who: 'b', text: 'We found a better supplier and started buying beans in bulk, which cut our overheads.', id: 'Kami menemukan pemasok yang lebih baik dan mulai membeli biji kopi dalam jumlah besar, sehingga biaya operasional kami turun.' },
      { who: 'a', text: 'You also have some big competitors on the high street. How do you compete?', id: 'Anda juga punya pesaing besar di pusat belanja. Bagaimana Anda bersaing?' },
      { who: 'b', text: 'Quality. Our customer base is loyal because the product is consistent, and our marketing is mostly online.', id: 'Kualitas. Basis pelanggan kami setia karena produknya konsisten, dan pemasaran kami kebanyakan daring.' },
      { who: 'a', text: 'Would you ever sell a franchise?', id: 'Apakah Anda pernah berpikir menjual waralaba?' },
      { who: 'b', text: 'Maybe. An investor has offered capital so we can expand, but I want it to stay a family business.', id: 'Mungkin. Seorang investor menawarkan modal supaya kami bisa berkembang, tapi saya ingin usaha ini tetap jadi bisnis keluarga.' },
      { who: 'a', text: 'That’s really useful for my project. Thank you so much.', id: 'Itu sangat berguna untuk proyek saya. Terima kasih banyak.' },
    ],
  },
  {
    title: 'Laporan kuartal',
    scene: 'Hendra dan atasannya, Laura, membahas angka penjualan sebelum rapat direksi.',
    a: { name: 'Laura', voice: 'f' },
    b: { name: 'Hendra', voice: 'm' },
    lines: [
      { who: 'a', text: 'Have you seen the figures for the last quarter?', id: 'Kamu sudah lihat angka kuartal terakhir?' },
      { who: 'b', text: 'Yes. Sales are up eight per cent, but our margin is lower because of higher shipping costs.', id: 'Sudah. Penjualan naik delapan persen, tapi margin kita lebih rendah karena biaya pengiriman naik.' },
      { who: 'a', text: 'The board will ask about that. What’s our strategy?', id: 'Dewan direksi pasti menanyakan itu. Apa strategi kita?' },
      { who: 'b', text: 'I’d suggest we outsource the logistics. A distribution company could handle the warehouse more cheaply.', id: 'Saya sarankan kita menyerahkan logistik ke pihak luar. Perusahaan distribusi bisa mengelola gudang dengan lebih murah.' },
      { who: 'a', text: 'Is that really more cost-effective?', id: 'Apakah itu benar-benar lebih hemat biaya?' },
      { who: 'b', text: 'According to the quote we received, yes. We’d save about twenty thousand pounds a year.', id: 'Menurut penawaran harga yang kita terima, ya. Kita bisa hemat sekitar dua puluh ribu pound per tahun.' },
      { who: 'a', text: 'Good. And what about exports? Demand in Asia is growing fast.', id: 'Bagus. Lalu bagaimana dengan ekspor? Permintaan di Asia tumbuh cepat.' },
      { who: 'b', text: 'Our market research shows a gap there. We could launch the new range in Singapore first.', id: 'Riset pasar kita menunjukkan ada peluang di sana. Kita bisa meluncurkan rangkaian produk baru di Singapura dulu.' },
      { who: 'a', text: 'The managing director will like that. Growth abroad is her top priority.', id: 'Direktur pelaksana pasti suka itu. Pertumbuhan di luar negeri adalah prioritas utamanya.' },
      { who: 'b', text: 'I’ll put it all in a short presentation for the shareholders.', id: 'Saya akan merangkum semuanya dalam presentasi singkat untuk para pemegang saham.' },
    ],
  },
]

export default business
