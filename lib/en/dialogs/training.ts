import type { Dialog } from '@/lib/learn/dialog'

const training: Dialog[] = [
  {
    title: 'Penilaian kinerja tahunan',
    scene: 'Dimas bertemu manajernya, Sarah, untuk penilaian kinerja dan rencana pengembangan tahun depan.',
    a: { name: 'Sarah', voice: 'f' },
    b: { name: 'Dimas', voice: 'm' },
    lines: [
      { who: 'a', text: 'Thanks for coming, Dimas. This is your annual appraisal, so let’s look at your progress.', id: 'Terima kasih sudah datang, Dimas. Ini penilaian kinerja tahunan Anda, jadi mari kita lihat perkembangan Anda.' },
      { who: 'b', text: 'Sure. I feel I’ve learnt a lot since my induction.', id: 'Baik. Saya merasa sudah belajar banyak sejak masa orientasi.' },
      { who: 'a', text: 'You have. Your mentor says you got used to the new system very quickly.', id: 'Memang. Mentor Anda bilang Anda cepat sekali terbiasa dengan sistem baru.' },
      { who: 'b', text: 'That’s kind. It was a steep learning curve at first.', id: 'Dia baik sekali. Awalnya prosesnya cukup berat.' },
      { who: 'a', text: 'The feedback from customers is excellent too. What are your goals for next year?', id: 'Masukan dari pelanggan juga sangat bagus. Apa target Anda untuk tahun depan?' },
      { who: 'b', text: 'I’d like to step up and lead a small team one day.', id: 'Saya ingin naik peran dan suatu hari memimpin tim kecil.' },
      { who: 'a', text: 'Great. There’s a skills gap in our planning team, so how about a refresher course on spreadsheets?', id: 'Bagus. Ada kesenjangan keterampilan di tim perencanaan, jadi bagaimana kalau ikut kursus penyegaran tentang spreadsheet?' },
      { who: 'b', text: 'Yes, please. I’d also like to brush up on my presentation skills.', id: 'Ya, mau. Saya juga ingin melatih lagi keterampilan presentasi saya.' },
      { who: 'a', text: 'We have an in-house workshop in March. I’ll add it to your development plan.', id: 'Kami punya lokakarya internal bulan Maret. Akan saya masukkan ke rencana pengembangan Anda.' },
      { who: 'b', text: 'Could I also shadow Ben in planning for a few days?', id: 'Bolehkah saya juga mendampingi Ben di bagian perencanaan selama beberapa hari?' },
      { who: 'a', text: 'Good idea. Hands-on experience is often the best way to learn.', id: 'Ide bagus. Pengalaman langsung sering kali cara belajar terbaik.' },
    ],
  },
  {
    title: 'Curhat sesama peserta magang',
    scene: 'Chloe dan Rahmat, dua peserta program magang kerja, mengobrol saat makan siang.',
    a: { name: 'Chloe', voice: 'f' },
    b: { name: 'Rahmat', voice: 'm' },
    lines: [
      { who: 'a', text: 'How’s your apprenticeship going, Rahmat?', id: 'Bagaimana program magangmu, Rahmat?' },
      { who: 'b', text: 'Really well. My trainer is patient and gives very clear instructions.', id: 'Lancar sekali. Pelatihku sabar dan memberi instruksi yang sangat jelas.' },
      { who: 'a', text: 'Lucky you. I feel a bit overwhelmed at the moment.', id: 'Beruntung sekali. Aku sedang merasa agak kewalahan.' },
      { who: 'b', text: 'Why? Are you falling behind?', id: 'Kenapa? Kamu tertinggal?' },
      { who: 'a', text: 'A little. There’s so much theory, and the e-learning modules take ages.', id: 'Sedikit. Teorinya banyak sekali, dan modul belajar daringnya makan waktu lama.' },
      { who: 'b', text: 'Have you got a buddy? Mine helps me cope when it gets busy.', id: 'Kamu punya teman pendamping? Pendampingku membantuku menghadapi saat sedang sibuk.' },
      { who: 'a', text: 'Not yet. Maybe I should ask my supervisor for more guidance.', id: 'Belum. Mungkin aku harus minta bimbingan lebih ke supervisorku.' },
      { who: 'b', text: 'Definitely. And keep a log of what you learn each day. It helps you reflect.', id: 'Tentu. Dan buat catatan tentang apa yang kamu pelajari setiap hari. Itu membantumu merenungkannya.' },
      { who: 'a', text: 'That’s smart. When’s your next assessment?', id: 'Pintar juga. Kapan penilaianmu berikutnya?' },
      { who: 'b', text: 'Next month. An assessor will observe me at work, so I need to stay on track.', id: 'Bulan depan. Seorang penilai akan mengamatiku saat bekerja, jadi aku harus tetap sesuai jalur.' },
      { who: 'a', text: 'You’ll be fine. You’re clearly eager to learn.', id: 'Kamu pasti bisa. Kelihatan sekali kamu bersemangat belajar.' },
    ],
  },
]

export default training
