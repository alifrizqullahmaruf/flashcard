import type { Dialog } from '@/lib/learn/dialog'

const timeNumbers: Dialog[] = [
  {
    title: 'Daftar kelas berenang',
    scene: 'Sari menelepon pusat olahraga di Leeds untuk mendaftar kelas berenang.',
    a: { name: 'Mark', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Good morning, Riverside Sports Centre. How can I help?', id: 'Selamat pagi, Riverside Sports Centre. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hi, I’d like to join the adult swimming course that starts in September.', id: 'Halo, saya ingin ikut kursus renang dewasa yang mulai bulan September.' },
      { who: 'a', text: 'Of course. The first lesson is on Tuesday the fifth, at half past six in the evening.', id: 'Tentu. Pelajaran pertama hari Selasa tanggal lima, pukul setengah tujuh malam.' },
      { who: 'b', text: 'Great. How long is the course, and what’s the duration of each lesson?', id: 'Bagus. Kursusnya berapa lama, dan berapa durasi setiap pelajaran?' },
      { who: 'a', text: 'It runs weekly for ten weeks, and each lesson lasts forty-five minutes.', id: 'Kursusnya seminggu sekali selama sepuluh minggu, dan setiap pelajaran berlangsung empat puluh lima menit.' },
      { who: 'b', text: 'Could I come twice a week instead? I’m free on Thursday as well.', id: 'Bisakah saya datang dua kali seminggu? Saya juga kosong hari Kamis.' },
      { who: 'a', text: 'Yes, there’s a second group on Thursday at a quarter past seven.', id: 'Bisa, ada kelompok kedua hari Kamis pukul tujuh lewat seperempat.' },
      { who: 'b', text: 'Perfect. What’s the price?', id: 'Pas sekali. Berapa biayanya?' },
      { who: 'a', text: 'Fifty pounds for one group, or a hundred for both. Members get fifteen per cent off.', id: 'Lima puluh pound untuk satu kelompok, atau seratus untuk keduanya. Anggota dapat potongan lima belas persen.' },
      { who: 'b', text: 'And what’s my reference number for the booking?', id: 'Lalu berapa nomor referensi untuk pemesanan saya?' },
      { who: 'a', text: 'It’s S W, double seven, oh four. The S and the W are capital letters.', id: 'S W, dobel tujuh, nol empat. S dan W huruf kapital.' },
    ],
  },
  {
    title: 'Mengukur kamar baru',
    scene: 'Daniel dan temannya, Putri, mengukur kamar sebelum membeli lemari.',
    a: { name: 'Putri', voice: 'f' },
    b: { name: 'Daniel', voice: 'm' },
    lines: [
      { who: 'a', text: 'Have you got the tape measure? We need to measure this wall before we order the wardrobe.', id: 'Kamu bawa meteran? Kita perlu mengukur dinding ini sebelum memesan lemari.' },
      { who: 'b', text: 'Here it is. The length of the wall is three metres and twenty centimetres.', id: 'Ini dia. Panjang dindingnya tiga meter dua puluh sentimeter.' },
      { who: 'a', text: 'And the height of the ceiling?', id: 'Lalu tinggi langit-langitnya?' },
      { who: 'b', text: 'Two point four metres. The wardrobe in the shop was two metres high, so it fits.', id: 'Dua koma empat meter. Lemari di toko tingginya dua meter, jadi muat.' },
      { who: 'a', text: 'What about the width? The website says a minimum of ninety centimetres.', id: 'Bagaimana dengan lebarnya? Di situs tertulis minimal sembilan puluh sentimeter.' },
      { who: 'b', text: 'No problem. The total area of the room is about twelve square metres.', id: 'Tidak masalah. Luas total kamarnya sekitar dua belas meter persegi.' },
      { who: 'a', text: 'My dad still talks in feet and inches. He won’t understand any of this.', id: 'Ayahku masih memakai satuan kaki dan inci. Dia tidak akan paham semua ini.' },
      { who: 'b', text: 'Mine measures his weight in stone and drinks his milk by the pint.', id: 'Ayahku mengukur berat badannya dalam stone dan minum susu per pint.' },
      { who: 'a', text: 'When can they deliver it?', id: 'Kapan mereka bisa mengirimnya?' },
      { who: 'b', text: 'Not this weekend. The day after tomorrow, between midday and four in the afternoon.', id: 'Tidak akhir pekan ini. Lusa, antara tengah hari dan pukul empat sore.' },
      { who: 'a', text: 'Good. That gives us time to paint the walls first.', id: 'Bagus. Jadi kita sempat mengecat dindingnya dulu.' },
    ],
  },
]

export default timeNumbers
