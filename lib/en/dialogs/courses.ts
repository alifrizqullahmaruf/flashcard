import type { Dialog } from '@/lib/learn/dialog'

const courses: Dialog[] = [
  {
    title: 'Mendaftar kursus malam',
    scene: 'Ayu menelepon sebuah college untuk mendaftar kursus fotografi malam hari.',
    a: { name: 'Mr Clarke', voice: 'm' },
    b: { name: 'Ayu', voice: 'f' },
    lines: [
      { who: 'a', text: 'Good afternoon, Westgate College, adult education. How can I help?', id: 'Selamat siang, Westgate College, bagian pendidikan orang dewasa. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hello. I’d like to enrol on the photography evening class.', id: 'Halo. Saya ingin mendaftar kelas malam fotografi.' },
      { who: 'a', text: 'Certainly. Is that the beginner course or the intermediate one?', id: 'Tentu. Kursus untuk pemula atau yang tingkat menengah?' },
      { who: 'b', text: 'Beginner, please. I’ve never studied photography before.', id: 'Pemula. Saya belum pernah belajar fotografi sebelumnya.' },
      { who: 'a', text: 'There are still two places left. The term starts on the fourteenth of January.', id: 'Masih ada dua tempat tersisa. Semesternya dimulai tanggal empat belas Januari.' },
      { who: 'b', text: 'Great. And how much is the tuition fee?', id: 'Bagus. Berapa biaya kursusnya?' },
      { who: 'a', text: 'It’s one hundred and twenty pounds, but there’s a concession for students and people on benefits.', id: 'Seratus dua puluh pound, tapi ada potongan harga untuk pelajar dan penerima tunjangan.' },
      { who: 'b', text: 'Is the lesson in person, or is it distance learning?', id: 'Apakah pelajarannya tatap muka, atau belajar jarak jauh?' },
      { who: 'a', text: 'In person, in classroom twelve on the main campus. The tutor is very experienced.', id: 'Tatap muka, di ruang kelas dua belas di kampus utama. Tutornya sangat berpengalaman.' },
      { who: 'b', text: 'Will I get a certificate at the end?', id: 'Apakah saya akan mendapat sertifikat di akhir?' },
      { who: 'a', text: 'Yes, if your attendance is good and you hand in the final assignment.', id: 'Ya, jika kehadiran Anda baik dan Anda mengumpulkan tugas akhirnya.' },
    ],
  },
  {
    title: 'Persiapan ujian',
    scene: 'Fajar dan teman sekelasnya, Lucy, belajar bersama di perpustakaan kampus.',
    a: { name: 'Lucy', voice: 'f' },
    b: { name: 'Fajar', voice: 'm' },
    lines: [
      { who: 'a', text: 'Have you started your revision for the exam yet?', id: 'Kamu sudah mulai mengulang pelajaran untuk ujian?' },
      { who: 'b', text: 'A bit. I missed two lectures last week, so I need to catch up.', id: 'Sedikit. Aku melewatkan dua kuliah minggu lalu, jadi aku perlu mengejar ketinggalan.' },
      { who: 'a', text: 'You can borrow my notes. The lecturer also put the handouts online.', id: 'Kamu bisa pinjam catatanku. Dosennya juga mengunggah bahan ajarnya secara online.' },
      { who: 'b', text: 'Thanks. I’m also worried about my essay. I can’t submit it by Friday.', id: 'Terima kasih. Aku juga khawatir soal esaiku. Aku tidak bisa mengumpulkannya hari Jumat.' },
      { who: 'a', text: 'Why don’t you ask your tutor for an extension?', id: 'Kenapa tidak minta perpanjangan waktu ke tutormu?' },
      { who: 'b', text: 'Good idea. I haven’t finished the reading list either.', id: 'Ide bagus. Aku juga belum selesai membaca daftar bacaannya.' },
      { who: 'a', text: 'Let’s do a mock test together on Saturday. It really helped me last term.', id: 'Ayo kita kerjakan ujian latihan bersama hari Sabtu. Itu sangat membantuku semester lalu.' },
      { who: 'b', text: 'OK. What grade do we need to pass this module?', id: 'Oke. Nilai berapa yang kita perlukan untuk lulus modul ini?' },
      { who: 'a', text: 'Forty per cent. If you fail, you can resit it in the summer.', id: 'Empat puluh persen. Kalau gagal, kamu bisa mengulang ujiannya di musim panas.' },
      { who: 'b', text: 'I don’t want to resit anything. I’d better practise every day.', id: 'Aku tidak mau mengulang apa pun. Sebaiknya aku berlatih setiap hari.' },
    ],
  },
]

export default courses
