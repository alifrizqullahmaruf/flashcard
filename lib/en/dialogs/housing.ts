import type { Dialog } from '@/lib/learn/dialog'

const housing: Dialog[] = [
  {
    title: 'Menanyakan kamar sewaan',
    scene: 'Dewi menelepon agen properti tentang sebuah flat yang diiklankan di internet.',
    a: { name: 'James', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hello, Northgate Lettings. How can I help?', id: 'Halo, Northgate Lettings. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hi, I’m calling about the studio flat on Park Road. Is it still available?', id: 'Halo, saya menelepon soal studio flat di Park Road. Apakah masih tersedia?' },
      { who: 'a', text: 'Yes, it is. It’s on the first floor of a small block of flats, and it’s fully furnished.', id: 'Ya, masih. Letaknya di lantai satu sebuah gedung flat kecil, dan sudah lengkap dengan perabot.' },
      { who: 'b', text: 'Great. The advert says the rent is seven hundred pounds per calendar month. Are bills included?', id: 'Bagus. Di iklan tertulis sewanya tujuh ratus pound per bulan. Apakah sudah termasuk tagihan?' },
      { who: 'a', text: 'Water and internet are, but you pay for electricity yourself.', id: 'Air dan internet sudah, tapi listrik Anda bayar sendiri.' },
      { who: 'b', text: 'And how much is the deposit?', id: 'Lalu berapa uang jaminannya?' },
      { who: 'a', text: 'Five weeks’ rent, plus the first month in advance. We also do a credit check.', id: 'Lima minggu sewa, ditambah bulan pertama di muka. Kami juga melakukan pengecekan kredit.' },
      { who: 'b', text: 'I’m a student, so I don’t have a credit history here. Do I need a guarantor?', id: 'Saya mahasiswa, jadi saya belum punya riwayat kredit di sini. Apakah saya perlu penjamin?' },
      { who: 'a', text: 'Yes, or you can pay six months upfront. Would you like to book a viewing?', id: 'Ya, atau Anda bisa bayar enam bulan di muka. Mau memesan jadwal melihat flat?' },
      { who: 'b', text: 'Yes, please. Is it within walking distance of the university?', id: 'Ya, tolong. Apakah bisa jalan kaki ke universitas?' },
      { who: 'a', text: 'About ten minutes on foot. And the move-in date can be the first of October.', id: 'Sekitar sepuluh menit jalan kaki. Dan tanggal pindahnya bisa satu Oktober.' },
    ],
  },
  {
    title: 'Masalah dengan pemilik rumah',
    scene: 'Rizky bercerita kepada teman serumahnya, Sophie, tentang uang jaminan yang dipotong.',
    a: { name: 'Sophie', voice: 'f' },
    b: { name: 'Rizky', voice: 'm' },
    lines: [
      { who: 'a', text: 'Did you get your deposit back from your old landlord?', id: 'Uang jaminanmu sudah dikembalikan pemilik rumah lamamu?' },
      { who: 'b', text: 'Only half. He wants to deduct two hundred pounds for the carpet.', id: 'Cuma setengah. Dia mau memotong dua ratus pound untuk karpet.' },
      { who: 'a', text: 'Was it damaged?', id: 'Memangnya rusak?' },
      { who: 'b', text: 'Not really. It was just old. That’s normal wear and tear after three years.', id: 'Tidak juga. Cuma sudah tua. Itu keausan wajar setelah tiga tahun.' },
      { who: 'a', text: 'Did you do an inventory when you moved in?', id: 'Waktu pindah masuk, kamu membuat daftar inventaris?' },
      { who: 'b', text: 'Yes, and I took photos of every room, the sofa and the mattress too.', id: 'Ya, dan aku memotret setiap ruangan, sofa, dan kasurnya juga.' },
      { who: 'a', text: 'Then check your tenancy agreement and start a dispute with the deposit scheme.', id: 'Kalau begitu cek perjanjian sewamu dan ajukan sengketa ke lembaga penjamin deposit.' },
      { who: 'b', text: 'Good idea. He also wanted a rent increase before I gave notice.', id: 'Ide bagus. Dia juga sempat minta kenaikan sewa sebelum aku memberi pemberitahuan pindah.' },
      { who: 'a', text: 'Typical. Anyway, I’m glad you moved here. The house is so much more spacious than your old flat.', id: 'Khas sekali. Pokoknya aku senang kamu pindah ke sini. Rumah ini jauh lebih luas daripada flat lamamu.' },
      { who: 'b', text: 'Definitely. My old room was so cramped, and it didn’t even have a wardrobe.', id: 'Betul. Kamar lamaku sempit sekali, bahkan tidak ada lemarinya.' },
    ],
  },
]

export default housing
