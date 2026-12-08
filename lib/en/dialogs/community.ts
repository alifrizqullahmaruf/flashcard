import type { Dialog } from '@/lib/learn/dialog'

const community: Dialog[] = [
  {
    title: 'Menelepon kantor dewan kota',
    scene: 'Hendra menelepon kantor dewan setempat tentang izin parkir dan pengangkutan sampah.',
    a: { name: 'Julie', voice: 'f' },
    b: { name: 'Hendra', voice: 'm' },
    lines: [
      { who: 'a', text: 'Good morning, Ashford Borough Council. How can I help?', id: 'Selamat pagi, Dewan Kota Ashford. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hello. I’m a new resident, and I’d like to apply for a parking permit.', id: 'Halo. Saya warga baru, dan saya ingin mengajukan izin parkir.' },
      { who: 'a', text: 'Certainly. You’ll need proof of address, such as a council tax bill.', id: 'Tentu. Anda perlu bukti alamat, seperti tagihan pajak dewan.' },
      { who: 'b', text: 'I haven’t got that yet. Is a tenancy agreement all right?', id: 'Saya belum punya itu. Apakah perjanjian sewa boleh?' },
      { who: 'a', text: 'Yes, that’s fine. What’s your postcode, please?', id: 'Ya, boleh. Berapa kode pos Anda?' },
      { who: 'b', text: 'It’s T N twenty-four, eight J Q.', id: 'T N dua puluh empat, delapan J Q.' },
      { who: 'a', text: 'Thank you. You’re eligible for a resident permit and ten visitor permits a year.', id: 'Terima kasih. Anda berhak atas izin warga dan sepuluh izin tamu per tahun.' },
      { who: 'b', text: 'Great. Also, which day is the bin collection on my street?', id: 'Bagus. Juga, hari apa pengangkutan sampah di jalan saya?' },
      { who: 'a', text: 'Monday. Rubbish one week, recycling the next. Food waste goes every week.', id: 'Hari Senin. Sampah biasa satu minggu, daur ulang minggu berikutnya. Sampah makanan diangkut setiap minggu.' },
      { who: 'b', text: 'And how do I dispose of an old sofa?', id: 'Dan bagaimana cara membuang sofa lama?' },
      { who: 'a', text: 'Book a bulky waste collection online. Please don’t leave it on the street, as fly-tipping is illegal.', id: 'Pesan pengangkutan sampah besar secara online. Jangan tinggalkan di jalan, karena membuang sampah sembarangan itu ilegal.' },
    ],
  },
  {
    title: 'Menjadi relawan',
    scene: 'Maya bertemu tetangganya, Peter, di depan pusat komunitas.',
    a: { name: 'Peter', voice: 'm' },
    b: { name: 'Maya', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hello, Maya! How are you settling in to the neighbourhood?', id: 'Halo, Maya! Bagaimana, sudah betah di lingkungan ini?' },
      { who: 'b', text: 'Very well, thanks. Everyone is so friendly. I get on with all my neighbours.', id: 'Baik sekali, terima kasih. Semua orang ramah. Aku akrab dengan semua tetanggaku.' },
      { who: 'a', text: 'Good. I volunteer at the food bank in the community centre on Saturdays.', id: 'Bagus. Aku jadi relawan di bank makanan di pusat komunitas setiap Sabtu.' },
      { who: 'b', text: 'Really? I saw a leaflet about it on the notice board in the library.', id: 'Oh ya? Aku melihat selebarannya di papan pengumuman perpustakaan.' },
      { who: 'a', text: 'We always need more volunteers. It’s a great way to meet the community.', id: 'Kami selalu butuh lebih banyak relawan. Itu cara yang bagus untuk mengenal warga.' },
      { who: 'b', text: 'I’d love to help. Can people donate food there too?', id: 'Aku mau sekali membantu. Apakah orang juga bisa menyumbang makanan di sana?' },
      { who: 'a', text: 'Yes, and next month we’re having a car boot sale for fundraising.', id: 'Bisa, dan bulan depan kami mengadakan pasar barang bekas untuk penggalangan dana.' },
      { who: 'b', text: 'Which charity is the money for?', id: 'Uangnya untuk badan amal mana?' },
      { who: 'a', text: 'For the playground. It’s in a bad state, and there was some vandalism last year.', id: 'Untuk taman bermain. Kondisinya buruk, dan tahun lalu ada perusakan.' },
      { who: 'b', text: 'That’s a shame. Count me in. Shall I sign up at the reception?', id: 'Sayang sekali. Aku ikut. Apakah aku mendaftar di resepsionis?' },
    ],
  },
]

export default community
