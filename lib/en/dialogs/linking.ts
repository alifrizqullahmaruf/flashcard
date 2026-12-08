import type { Dialog } from '@/lib/learn/dialog'

const linking: Dialog[] = [
  {
    title: 'Kuliah di luar negeri atau di dalam negeri',
    scene: 'Rani dan kakak kelasnya, Ben, membahas apakah Rani sebaiknya kuliah S2 di Inggris.',
    a: { name: 'Ben', voice: 'm' },
    b: { name: 'Rani', voice: 'f' },
    lines: [
      { who: 'b', text: 'I can’t decide whether to do my master’s in the UK or at home.', id: 'Aku tidak bisa memutuskan apakah ambil S2 di Inggris atau di dalam negeri.' },
      { who: 'a', text: 'Well, on the one hand, a British degree is well known. On the other hand, it’s very expensive.', id: 'Begini, di satu sisi, gelar dari Inggris terkenal. Di sisi lain, biayanya sangat mahal.' },
      { who: 'b', text: 'Exactly. Although I’ve saved some money, it won’t be enough unless I get a scholarship.', id: 'Betul. Walaupun aku sudah menabung, uangnya tidak akan cukup kecuali aku dapat beasiswa.' },
      { who: 'a', text: 'In that case, apply for several scholarships so that you have more chances.', id: 'Kalau begitu, daftar beberapa beasiswa supaya peluangmu lebih besar.' },
      { who: 'b', text: 'I’m planning to. Besides, a course in the UK only takes one year, whereas here it takes two.', id: 'Aku berencana begitu. Selain itu, kuliah di Inggris hanya satu tahun, sedangkan di sini dua tahun.' },
      { who: 'a', text: 'That’s a big advantage. In fact, you’d start working a year earlier.', id: 'Itu keuntungan besar. Bahkan, kamu bisa mulai bekerja setahun lebih awal.' },
      { who: 'b', text: 'However, I’m worried about being far from my family.', id: 'Namun, aku khawatir jauh dari keluargaku.' },
      { who: 'a', text: 'That’s natural. Even so, you can call them every day. Moreover, living abroad will improve your English.', id: 'Itu wajar. Meski begitu, kamu bisa menelepon mereka setiap hari. Selain itu, tinggal di luar negeri akan meningkatkan bahasa Inggrismu.' },
      { who: 'b', text: 'True. Thanks to you, I feel a bit more confident.', id: 'Benar. Berkat kamu, aku merasa sedikit lebih yakin.' },
      { who: 'a', text: 'Overall, I think you should go, as long as the money works out.', id: 'Secara keseluruhan, menurutku kamu sebaiknya pergi, asalkan urusan uangnya beres.' },
    ],
  },
  {
    title: 'Merencanakan esai bersama',
    scene: 'Tika dan teman sekelasnya, Jack, menyusun kerangka esai tentang belajar daring.',
    a: { name: 'Tika', voice: 'f' },
    b: { name: 'Jack', voice: 'm' },
    lines: [
      { who: 'a', text: 'The topic is online learning. Firstly, let’s list the advantages.', id: 'Topiknya belajar daring. Pertama, mari kita daftar keuntungannya.' },
      { who: 'b', text: 'It’s flexible, for instance, students can watch lectures whenever they want.', id: 'Belajar daring itu fleksibel, misalnya, mahasiswa bisa menonton kuliah kapan pun mereka mau.' },
      { who: 'a', text: 'Good. In addition, it’s cheaper, because students don’t have to travel.', id: 'Bagus. Selain itu, lebih murah, karena mahasiswa tidak perlu bepergian.' },
      { who: 'b', text: 'Secondly, we need the disadvantages. Students may feel isolated due to the lack of contact.', id: 'Kedua, kita perlu kerugiannya. Mahasiswa mungkin merasa terisolasi karena kurangnya interaksi.' },
      { who: 'a', text: 'And unlike a classroom, nobody checks that you’re paying attention.', id: 'Dan tidak seperti di kelas, tidak ada yang memastikan kamu memperhatikan.' },
      { who: 'b', text: 'As a result, some students fall behind. According to one study, many don’t finish their courses.', id: 'Akibatnya, sebagian mahasiswa tertinggal. Menurut sebuah penelitian, banyak yang tidak menyelesaikan kursusnya.' },
      { who: 'a', text: 'Nevertheless, it works well for adults with jobs, such as my sister.', id: 'Meskipun demikian, cara ini cocok untuk orang dewasa yang bekerja, seperti kakakku.' },
      { who: 'b', text: 'Right. To some extent, it depends on how motivated the student is.', id: 'Benar. Sampai batas tertentu, itu tergantung seberapa termotivasi mahasiswanya.' },
      { who: 'a', text: 'Finally, the conclusion. On the whole, online learning is useful, provided that students get some support.', id: 'Terakhir, kesimpulannya. Secara umum, belajar daring itu berguna, asalkan mahasiswa mendapat dukungan.' },
      { who: 'b', text: 'Perfect. In other words, it should add to classroom learning rather than replace it.', id: 'Sempurna. Dengan kata lain, belajar daring sebaiknya melengkapi belajar di kelas, bukan menggantikannya.' },
    ],
  },
]

export default linking
