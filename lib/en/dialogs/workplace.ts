import type { Dialog } from '@/lib/learn/dialog'

const workplace: Dialog[] = [
  {
    title: 'Hari pertama di toko',
    scene: 'Hendra baru mulai bekerja di sebuah toko di Bristol, dan manajernya, Claire, menjelaskan aturan dasar.',
    a: { name: 'Claire', voice: 'f' },
    b: { name: 'Hendra', voice: 'm' },
    lines: [
      { who: 'a', text: 'Welcome to the team, Hendra. I’m Claire, your line manager, so you’ll report to me.', id: 'Selamat bergabung, Hendra. Saya Claire, atasan langsung Anda, jadi Anda melapor kepada saya.' },
      { who: 'b', text: 'Thanks. Who’s in charge when you’re not here?', id: 'Terima kasih. Siapa yang bertanggung jawab kalau Anda tidak ada?' },
      { who: 'a', text: 'The duty manager. Their name is always on the board by the shop floor.', id: 'Manajer yang bertugas. Namanya selalu tertulis di papan dekat area toko.' },
      { who: 'b', text: 'Got it. How do I record my hours?', id: 'Baik. Bagaimana cara mencatat jam kerja saya?' },
      { who: 'a', text: 'Clock in on the machine in the staff room, and fill in your timesheet every Friday.', id: 'Absen masuk di mesin di ruang staf, dan isi lembar jam kerja setiap Jumat.' },
      { who: 'b', text: 'And what should I wear?', id: 'Dan saya harus memakai apa?' },
      { who: 'a', text: 'Your uniform, and keep your ID badge on this lanyard at all times.', id: 'Seragam Anda, dan selalu pakai kartu identitas di tali ini.' },
      { who: 'b', text: 'What if I need to change a shift?', id: 'Bagaimana kalau saya perlu mengganti shift?' },
      { who: 'a', text: 'Swap with a colleague first, then let me know so I can update the rota.', id: 'Tukar dulu dengan rekan kerja, lalu beri tahu saya supaya saya bisa memperbarui jadwal.' },
      { who: 'b', text: 'Is there a staff handbook I should read?', id: 'Apakah ada buku panduan staf yang perlu saya baca?' },
      { who: 'a', text: 'Yes, it’s on the intranet. Please read the code of conduct and the data protection policy this week. Oh, and the prayer room is next to human resources.', id: 'Ya, ada di intranet. Tolong baca kode etik dan kebijakan perlindungan data minggu ini. Oh, dan ruang salat ada di sebelah bagian SDM.' },
    ],
  },
  {
    title: 'Kebijakan kantor yang baru',
    scene: 'James dan Lina membahas memo dari kantor pusat tentang aturan meja kerja yang baru.',
    a: { name: 'James', voice: 'm' },
    b: { name: 'Lina', voice: 'f' },
    lines: [
      { who: 'a', text: 'Did you see the memo from head office this morning?', id: 'Kamu sudah lihat memo dari kantor pusat tadi pagi?' },
      { who: 'b', text: 'About hot-desking? Yes, it’s on the noticeboard too.', id: 'Tentang meja bergantian? Ya, ada di papan pengumuman juga.' },
      { who: 'a', text: 'Apparently the new policy comes into effect on Monday.', id: 'Katanya kebijakan baru itu berlaku mulai Senin.' },
      { who: 'b', text: 'So we won’t have our own desks in the open-plan area anymore?', id: 'Jadi kita tidak punya meja sendiri lagi di ruang terbuka?' },
      { who: 'a', text: 'No. But we can work from home two days a week, if our manager approves it.', id: 'Tidak. Tapi kita boleh bekerja dari rumah dua hari seminggu, kalau manajer kita menyetujuinya.' },
      { who: 'b', text: 'That’s good news. But where do I keep my belongings?', id: 'Itu kabar baik. Tapi barang-barangku kusimpan di mana?' },
      { who: 'a', text: 'There are lockers by the storeroom. And confidential paperwork has to go in the filing cabinet.', id: 'Ada loker di dekat gudang. Dan dokumen rahasia harus disimpan di lemari arsip.' },
      { who: 'b', text: 'Fair enough. Is there anything else?', id: 'Masuk akal. Ada yang lain?' },
      { who: 'a', text: 'Yes, a new rule about personal use of the printers. Someone printed a whole wedding album!', id: 'Ya, aturan baru soal pemakaian printer untuk keperluan pribadi. Ada yang mencetak satu album pernikahan!' },
      { who: 'b', text: 'No way! Well, it says until further notice, so it might change again.', id: 'Masa! Yah, tertulis sampai ada pemberitahuan lebih lanjut, jadi mungkin berubah lagi.' },
    ],
  },
]

export default workplace
