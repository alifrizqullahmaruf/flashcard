import type { Dialog } from '@/lib/learn/dialog'

const jobs: Dialog[] = [
  {
    title: 'Konsultasi di agen rekrutmen',
    scene: 'Arif, insinyur dari Bandung yang baru pindah ke Birmingham, bertemu konsultan agen rekrutmen, Laura.',
    a: { name: 'Laura', voice: 'f' },
    b: { name: 'Arif', voice: 'm' },
    lines: [
      { who: 'a', text: 'Thanks for coming in, Arif. What kind of role are you looking for?', id: 'Terima kasih sudah datang, Arif. Posisi seperti apa yang Anda cari?' },
      { who: 'b', text: 'Ideally a permanent, full-time position as an engineer. I’ve got eight years of experience.', id: 'Idealnya posisi tetap dan penuh waktu sebagai insinyur. Saya punya pengalaman delapan tahun.' },
      { who: 'a', text: 'Engineers are very much in demand at the moment, so the job market is on your side.', id: 'Insinyur sedang sangat dibutuhkan saat ini, jadi pasar kerja berpihak pada Anda.' },
      { who: 'b', text: 'That’s good to hear. Do I need a work permit, or can my employer sponsor me?', id: 'Senang mendengarnya. Apakah saya perlu izin kerja, atau bisakah pemberi kerja mensponsori saya?' },
      { who: 'a', text: 'You already have the right to work through your partner’s visa, so that’s not an issue.', id: 'Anda sudah punya hak bekerja melalui visa pasangan Anda, jadi itu bukan masalah.' },
      { who: 'a', text: 'There’s a vacancy at a firm in Coventry. The salary is competitive and the work is hybrid.', id: 'Ada lowongan di sebuah perusahaan di Coventry. Gajinya kompetitif dan kerjanya hibrida.' },
      { who: 'b', text: 'That sounds ideal. What are the essential requirements?', id: 'Kedengarannya ideal. Apa saja persyaratan wajibnya?' },
      { who: 'a', text: 'A degree, proven experience in project management, and a UK driving licence is desirable.', id: 'Gelar sarjana, pengalaman terbukti di manajemen proyek, dan SIM Inggris diutamakan.' },
      { who: 'b', text: 'I’m fully qualified. When is the closing date?', id: 'Saya memenuhi kualifikasi sepenuhnya. Kapan tanggal penutupannya?' },
      { who: 'a', text: 'Next Friday. Send me your CV and a cover letter, and I’ll submit your application.', id: 'Jumat depan. Kirimkan CV dan surat lamaran Anda, dan saya akan mengajukan lamaran Anda.' },
      { who: 'b', text: 'I’ll do it tonight. Thank you for the opportunity.', id: 'Akan saya kerjakan malam ini. Terima kasih atas kesempatannya.' },
    ],
  },
  {
    title: 'Mencari kerja paruh waktu',
    scene: 'Mahasiswi bernama Tika bertanya kepada temannya, Ben, tentang pekerjaan paruh waktu di gudang.',
    a: { name: 'Ben', voice: 'm' },
    b: { name: 'Tika', voice: 'f' },
    lines: [
      { who: 'a', text: 'Are you still looking for work, Tika?', id: 'Kamu masih cari kerja, Tika?' },
      { who: 'b', text: 'Yes, something part-time. My student visa only allows twenty hours a week during term.', id: 'Ya, yang paruh waktu. Visa pelajarku hanya mengizinkan dua puluh jam seminggu selama masa kuliah.' },
      { who: 'a', text: 'My warehouse is going to recruit seasonal staff for Christmas. They need a warehouse operative.', id: 'Gudang tempatku kerja akan merekrut staf musiman untuk Natal. Mereka butuh operator gudang.' },
      { who: 'b', text: 'Is it a temporary job?', id: 'Itu pekerjaan sementara?' },
      { who: 'a', text: 'Yes, a fixed-term contract until January. The shifts are flexible, so it’s suitable for students.', id: 'Ya, kontrak jangka waktu tertentu sampai Januari. Shift-nya fleksibel, jadi cocok untuk mahasiswa.' },
      { who: 'b', text: 'Perfect. Do I need any prior experience?', id: 'Sempurna. Apakah aku perlu pengalaman sebelumnya?' },
      { who: 'a', text: 'No, it’s entry-level. They train you on the first day.', id: 'Tidak, ini tingkat pemula. Mereka melatihmu di hari pertama.' },
      { who: 'b', text: 'And what’s the pay like?', id: 'Lalu gajinya bagaimana?' },
      { who: 'a', text: 'Twelve pounds an hour, more at weekends. You apply online and fill in an application form.', id: 'Dua belas pound per jam, lebih tinggi di akhir pekan. Kamu melamar secara online dan mengisi formulir lamaran.' },
      { who: 'b', text: 'Will they ask for a reference?', id: 'Apakah mereka akan meminta referensi?' },
      { who: 'a', text: 'Yes, but your tutor can be your referee. I’ll send you the job advert now.', id: 'Ya, tapi dosen pembimbingmu bisa jadi pemberi referensi. Aku kirim iklan lowongannya sekarang.' },
    ],
  },
]

export default jobs
