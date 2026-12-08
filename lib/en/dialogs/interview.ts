import type { Dialog } from '@/lib/learn/dialog'

const interview: Dialog[] = [
  {
    title: 'Wawancara kerja di hotel',
    scene: 'Arif diwawancarai Bu Clarke untuk posisi kepala resepsionis di sebuah hotel di York.',
    a: { name: 'Mrs Clarke', voice: 'f' },
    b: { name: 'Arif', voice: 'm' },
    lines: [
      { who: 'a', text: 'Good morning, Arif. Thanks for coming in. Let’s start with the classic one: tell me about yourself.', id: 'Selamat pagi, Arif. Terima kasih sudah datang. Kita mulai dengan pertanyaan klasik: ceritakan tentang diri Anda.' },
      { who: 'b', text: 'Of course. I’m from Bandung, and I’ve got five years’ experience in hotel reception, most recently in Leeds.', id: 'Tentu. Saya dari Bandung, dan saya punya pengalaman lima tahun di resepsionis hotel, terakhir di Leeds.' },
      { who: 'a', text: 'Your CV shows a gap of about a year. Could you explain that?', id: 'CV Anda menunjukkan jeda sekitar satu tahun. Bisa Anda jelaskan?' },
      { who: 'b', text: 'Yes, I took a career break to look after my father. I mention it briefly in my personal statement.', id: 'Ya, saya rehat dari karier untuk merawat ayah saya. Saya menyebutkannya singkat di pernyataan pribadi saya.' },
      { who: 'a', text: 'That’s fine. What would you say is your greatest strength?', id: 'Tidak apa-apa. Menurut Anda, apa kelebihan terbesar Anda?' },
      { who: 'b', text: 'I’m very organised, and I stay calm under pressure, even when the lobby is full.', id: 'Saya sangat teratur, dan saya tetap tenang di bawah tekanan, bahkan saat lobi penuh.' },
      { who: 'a', text: 'And a weakness?', id: 'Dan kelemahan Anda?' },
      { who: 'b', text: 'I used to find it hard to prioritise, so now I plan my day with a simple list.', id: 'Dulu saya kesulitan menentukan prioritas, jadi sekarang saya merencanakan hari saya dengan daftar sederhana.' },
      { who: 'a', text: 'Can you give me an example of a challenging situation you dealt with?', id: 'Bisakah Anda memberi contoh situasi sulit yang pernah Anda tangani?' },
      { who: 'b', text: 'A guest was angry about a double booking. I listened, found him another room, and the outcome was a five-star review.', id: 'Seorang tamu marah karena pemesanan ganda. Saya mendengarkan, mencarikan kamar lain, dan hasilnya ulasan bintang lima.' },
      { who: 'a', text: 'Here you’d supervise two junior receptionists. How do you feel about that?', id: 'Di sini Anda akan mengawasi dua resepsionis junior. Bagaimana perasaan Anda tentang itu?' },
      { who: 'b', text: 'I’d enjoy it. I like teamwork, but I can also work independently.', id: 'Saya akan senang. Saya suka kerja tim, tetapi saya juga bisa bekerja mandiri.' },
    ],
  },
  {
    title: 'Cerita sesudah wawancara',
    scene: 'Dewi bertemu temannya, Sam, di kafe setelah wawancara kerja pertamanya di Inggris.',
    a: { name: 'Sam', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'So how did the interview go? Were you nervous?', id: 'Jadi, bagaimana wawancaranya? Kamu gugup?' },
      { who: 'b', text: 'Very! There was a panel of three interviewers, not just one.', id: 'Sangat! Ada panel berisi tiga pewawancara, bukan cuma satu.' },
      { who: 'a', text: 'Did you prepare answers to the usual questions?', id: 'Kamu menyiapkan jawaban untuk pertanyaan yang biasa?' },
      { who: 'b', text: 'Yes, and the preparation really helped. I highlighted my leadership experience at the café.', id: 'Ya, dan persiapannya sangat membantu. Aku menonjolkan pengalaman memimpin di kafe.' },
      { who: 'a', text: 'Nice. And your body language? Did you keep eye contact?', id: 'Bagus. Bagaimana bahasa tubuhmu? Kamu menjaga kontak mata?' },
      { who: 'b', text: 'I think so. I gave a firm handshake and smiled, so I hope I made a good impression.', id: 'Kurasa begitu. Aku berjabat tangan dengan mantap dan tersenyum, jadi semoga kesan pertamaku baik.' },
      { who: 'a', text: 'Did they ask about your qualifications from Indonesia?', id: 'Mereka bertanya soal ijazahmu dari Indonesia?' },
      { who: 'b', text: 'They asked if my degree is equivalent to a British one. Luckily it’s already certified.', id: 'Mereka bertanya apakah gelarku setara dengan gelar Inggris. Untungnya sudah disahkan.' },
      { who: 'a', text: 'When will you hear back?', id: 'Kapan kamu dapat kabar?' },
      { who: 'b', text: 'By Friday. If I’m successful, they want me to do a trial shift next week.', id: 'Paling lambat Jumat. Kalau aku berhasil, mereka mau aku ikut shift percobaan minggu depan.' },
      { who: 'a', text: 'Fingers crossed. Maybe send a short email to follow up and thank them.', id: 'Semoga berhasil. Mungkin kirim email singkat untuk menindaklanjuti dan berterima kasih.' },
      { who: 'b', text: 'Good idea. I’ll proofread it twice this time!', id: 'Ide bagus. Kali ini aku akan memeriksa ejaannya dua kali!' },
    ],
  },
]

export default interview
