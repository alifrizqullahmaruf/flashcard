import type { Dialog } from '@/lib/learn/dialog'

const society: Dialog[] = [
  {
    title: 'Penduduk yang menua',
    scene: 'Kirana dan rekan belajarnya, Daniel, berlatih Speaking Part 3 tentang penduduk lanjut usia.',
    a: { name: 'Daniel', voice: 'm' },
    b: { name: 'Kirana', voice: 'f' },
    lines: [
      { who: 'a', text: 'Here’s the question. Many countries have an ageing population. What problems does this cause?', id: 'Ini pertanyaannya. Banyak negara punya penduduk yang menua. Masalah apa yang ditimbulkannya?' },
      { who: 'b', text: 'Well, life expectancy keeps rising, but the birth rate is falling in many places.', id: 'Begini, angka harapan hidup terus naik, tapi angka kelahiran turun di banyak tempat.' },
      { who: 'a', text: 'And what does that mean for the economy?', id: 'Lalu apa artinya bagi perekonomian?' },
      { who: 'b', text: 'There are fewer young people in the workforce, so some industries face a labour shortage.', id: 'Jumlah anak muda di angkatan kerja lebih sedikit, jadi beberapa industri kekurangan tenaga kerja.' },
      { who: 'a', text: 'Good. What about healthcare and pensions?', id: 'Bagus. Bagaimana dengan layanan kesehatan dan pensiun?' },
      { who: 'b', text: 'They put a huge burden on public spending, because the state has to pay for more care.', id: 'Itu jadi beban besar bagi belanja publik, karena negara harus membiayai lebih banyak perawatan.' },
      { who: 'a', text: 'So how should governments tackle the problem?', id: 'Jadi bagaimana pemerintah seharusnya mengatasi masalah ini?' },
      { who: 'b', text: 'Some have raised the retirement age. Others welcome more immigrants to fill jobs.', id: 'Ada yang menaikkan usia pensiun. Yang lain menerima lebih banyak imigran untuk mengisi lowongan kerja.' },
      { who: 'a', text: 'Is migration a good solution, in your view?', id: 'Menurutmu, apakah migrasi solusi yang baik?' },
      { who: 'b', text: 'Partly. It brings diversity and new skills, but there needs to be enough housing and public services.', id: 'Sebagian. Itu membawa keberagaman dan keterampilan baru, tapi harus ada cukup perumahan dan layanan publik.' },
      { who: 'a', text: 'That’s a well-balanced answer. You used the vocabulary really naturally.', id: 'Itu jawaban yang seimbang. Kamu memakai kosakatanya dengan sangat alami.' },
    ],
  },
  {
    title: 'Kejahatan dan hukuman',
    scene: 'Fajar dan Charlotte mengobrol setelah menonton berita tentang penjara yang penuh sesak.',
    a: { name: 'Charlotte', voice: 'f' },
    b: { name: 'Fajar', voice: 'm' },
    lines: [
      { who: 'a', text: 'Did you see the news? The prisons are so full that the government might release some prisoners early.', id: 'Kamu lihat beritanya? Penjara sangat penuh sampai pemerintah mungkin membebaskan sebagian narapidana lebih awal.' },
      { who: 'b', text: 'I saw it. I think longer sentences aren’t really working.', id: 'Aku lihat. Menurutku hukuman yang lebih lama sebenarnya tidak efektif.' },
      { who: 'a', text: 'But surely prison is a deterrent? People are afraid of being punished.', id: 'Tapi bukankah penjara itu efek jera? Orang takut dihukum.' },
      { who: 'b', text: 'Not always. Many people who commit a crime do it again after they leave. Rehabilitation might work better.', id: 'Tidak selalu. Banyak orang yang melakukan kejahatan mengulanginya setelah keluar. Rehabilitasi mungkin lebih berhasil.' },
      { who: 'a', text: 'I agree for a minor offence. But what about violence? The victims deserve justice.', id: 'Aku setuju untuk pelanggaran ringan. Tapi bagaimana dengan kekerasan? Para korban berhak mendapat keadilan.' },
      { who: 'b', text: 'Of course, serious criminals should go to prison. That’s what courts are for.', id: 'Tentu, penjahat berat harus masuk penjara. Itulah gunanya pengadilan.' },
      { who: 'a', text: 'What would you do about anti-social behaviour in town centres, then?', id: 'Lalu apa yang akan kamu lakukan soal perilaku antisosial di pusat kota?' },
      { who: 'b', text: 'More police on the streets and better youth centres. Poverty and unemployment are often part of the cause.', id: 'Lebih banyak polisi di jalan dan pusat kegiatan remaja yang lebih baik. Kemiskinan dan pengangguran sering jadi bagian dari penyebabnya.' },
      { who: 'a', text: 'Some cities are also using more surveillance cameras.', id: 'Beberapa kota juga memakai lebih banyak kamera pengawas.' },
      { who: 'b', text: 'True, but too much surveillance worries me. It raises questions about human rights.', id: 'Benar, tapi terlalu banyak pengawasan membuatku khawatir. Itu menimbulkan pertanyaan soal hak asasi manusia.' },
    ],
  },
]

export default society
