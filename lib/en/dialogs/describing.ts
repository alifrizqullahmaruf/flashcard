import type { Dialog } from '@/lib/learn/dialog'

const describing: Dialog[] = [
  {
    title: 'Mencari kamar sewa',
    scene: 'Lina bercerita kepada temannya, Sam, tentang kamar-kamar yang baru saja ia lihat.',
    a: { name: 'Sam', voice: 'm' },
    b: { name: 'Lina', voice: 'f' },
    lines: [
      { who: 'a', text: 'So, how did the viewings go? Did you find anything suitable?', id: 'Jadi, bagaimana hasil melihat kamarnya? Ada yang cocok?' },
      { who: 'b', text: 'Not really. The first room was affordable, but it was extremely small.', id: 'Tidak juga. Kamar pertama harganya terjangkau, tapi sangat kecil.' },
      { who: 'a', text: 'And the second one?', id: 'Lalu yang kedua?' },
      { who: 'b', text: 'It was quite nice and the rent was reasonable. Unfortunately, it’s nearly an hour from campus.', id: 'Cukup bagus dan sewanya wajar. Sayangnya, jaraknya hampir satu jam dari kampus.' },
      { who: 'a', text: 'That’s not very convenient. What about the one near the station?', id: 'Itu kurang praktis. Bagaimana dengan yang dekat stasiun?' },
      { who: 'b', text: 'That was the best. It’s recently been painted and it’s fully furnished.', id: 'Itu yang terbaik. Baru saja dicat dan perabotannya sudah lengkap.' },
      { who: 'a', text: 'Sounds perfect. Is it still available?', id: 'Kedengarannya sempurna. Apakah masih tersedia?' },
      { who: 'b', text: 'Apparently, yes, but the landlord is pretty strict. No guests after ten.', id: 'Katanya masih, tapi pemiliknya lumayan ketat. Tidak boleh ada tamu setelah jam sepuluh.' },
      { who: 'a', text: 'Hmm, that’s a bit unusual, but it’s not a major problem.', id: 'Hmm, itu agak tidak biasa, tapi bukan masalah besar.' },
      { who: 'b', text: 'I agree. I’ll probably call him straight away before someone else takes it.', id: 'Setuju. Aku mungkin akan langsung meneleponnya sebelum diambil orang lain.' },
      { who: 'a', text: 'Definitely. Good rooms go incredibly fast nowadays.', id: 'Pasti. Kamar yang bagus cepat sekali habis zaman sekarang.' },
    ],
  },
  {
    title: 'Menilai layanan dokter',
    scene: 'Seorang petugas survei, Rachel, menelepon Hendra untuk menanyakan pengalamannya di klinik.',
    a: { name: 'Rachel', voice: 'f' },
    b: { name: 'Hendra', voice: 'm' },
    lines: [
      { who: 'a', text: 'Thank you for taking part in our brief survey. Have you visited the clinic recently?', id: 'Terima kasih sudah ikut survei singkat kami. Apakah Anda baru-baru ini berkunjung ke klinik?' },
      { who: 'b', text: 'Yes, about two weeks ago. I had a slight pain in my back.', id: 'Ya, sekitar dua minggu lalu. Punggung saya sedikit sakit.' },
      { who: 'a', text: 'Were you satisfied with the service overall?', id: 'Apakah Anda puas dengan layanannya secara keseluruhan?' },
      { who: 'b', text: 'Mostly, yes. The doctor was very patient and her advice was really useful.', id: 'Sebagian besar, ya. Dokternya sangat sabar dan sarannya sangat berguna.' },
      { who: 'a', text: 'That’s good to hear. Was there anything you were disappointed with?', id: 'Senang mendengarnya. Adakah yang membuat Anda kecewa?' },
      { who: 'b', text: 'The waiting room was very crowded, and I waited approximately forty minutes.', id: 'Ruang tunggunya sangat ramai, dan saya menunggu kira-kira empat puluh menit.' },
      { who: 'a', text: 'I’m sorry about that. Is that typical, or was it a rare experience?', id: 'Maaf soal itu. Apakah itu biasa, atau hanya pengalaman yang jarang?' },
      { who: 'b', text: 'It happens fairly often, especially on Monday mornings.', id: 'Itu cukup sering terjadi, terutama pada Senin pagi.' },
      { who: 'a', text: 'Thank you. Would you be willing to give further comments in an email?', id: 'Terima kasih. Apakah Anda bersedia memberi komentar lebih lanjut lewat email?' },
      { who: 'b', text: 'Certainly. I’m always keen to help if it improves the service.', id: 'Tentu saja. Saya selalu senang membantu kalau itu memperbaiki layanannya.' },
    ],
  },
]

export default describing
