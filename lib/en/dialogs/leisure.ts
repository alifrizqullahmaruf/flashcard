import type { Dialog } from '@/lib/learn/dialog'

const leisure: Dialog[] = [
  {
    title: 'Mendaftar di pusat kebugaran',
    scene: 'Siti menelepon pusat olahraga setempat untuk menanyakan keanggotaan.',
    a: { name: 'Gary', voice: 'm' },
    b: { name: 'Siti', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hello, Northfield Leisure Centre. Gary speaking.', id: 'Halo, Pusat Olahraga Northfield. Dengan Gary.' },
      { who: 'b', text: 'Hi. I’m thinking of joining the gym. How much is a membership?', id: 'Halo. Saya berpikir untuk bergabung dengan gym. Berapa biaya keanggotaannya?' },
      { who: 'a', text: 'It’s thirty pounds a month, and there’s a joining fee of twenty pounds.', id: 'Tiga puluh pound per bulan, dan ada biaya pendaftaran dua puluh pound.' },
      { who: 'b', text: 'Does that include the swimming pool and the sauna?', id: 'Apakah itu sudah termasuk kolam renang dan sauna?' },
      { who: 'a', text: 'Yes, members can use all our facilities. Off-peak membership is cheaper, though.', id: 'Ya, anggota bisa memakai semua fasilitas kami. Tapi keanggotaan di luar jam sibuk lebih murah.' },
      { who: 'b', text: 'I work in the day, so I’d come in the evening. Are there any yoga classes then?', id: 'Saya bekerja di siang hari, jadi saya akan datang malam hari. Apakah ada kelas yoga pada jam itu?' },
      { who: 'a', text: 'Yes, there’s a session every Tuesday at seven with a great instructor.', id: 'Ya, ada sesi setiap Selasa pukul tujuh dengan instruktur yang hebat.' },
      { who: 'b', text: 'Lovely. I haven’t done much exercise lately, so I want to get fit again.', id: 'Bagus. Saya jarang berolahraga akhir-akhir ini, jadi saya ingin bugar lagi.' },
      { who: 'a', text: 'Why not try our free trial first? You get one week and a session with a personal trainer.', id: 'Kenapa tidak coba uji coba gratis kami dulu? Anda mendapat satu minggu dan satu sesi dengan pelatih pribadi.' },
      { who: 'b', text: 'Perfect. Do I need to bring my own towel and a lock for the locker?', id: 'Pas sekali. Apakah saya perlu membawa handuk sendiri dan gembok untuk lokernya?' },
      { who: 'a', text: 'Just a towel. The lockers take a one pound coin, and you get it back.', id: 'Handuk saja. Lokernya memakai koin satu pound, dan koinnya kembali.' },
    ],
  },
  {
    title: 'Hobi di akhir pekan',
    scene: 'Dimas dan rekan kerjanya, Hannah, mengobrol tentang hobi saat istirahat makan siang.',
    a: { name: 'Hannah', voice: 'f' },
    b: { name: 'Dimas', voice: 'm' },
    lines: [
      { who: 'a', text: 'What do you usually do in your spare time, Dimas?', id: 'Biasanya kamu melakukan apa di waktu luang, Dimas?' },
      { who: 'b', text: 'I’m really into cycling. I go out with a club every Sunday morning.', id: 'Aku sangat suka bersepeda. Aku keluar bersama sebuah klub setiap Minggu pagi.' },
      { who: 'a', text: 'That sounds great for your stamina. I’ve just taken up hiking.', id: 'Kedengarannya bagus untuk staminamu. Aku baru mulai mendaki.' },
      { who: 'b', text: 'Nice! Where do you go?', id: 'Asyik! Kamu ke mana?' },
      { who: 'a', text: 'The Peak District, mostly. It’s the best way to relax and unwind after a busy week.', id: 'Kebanyakan ke Peak District. Itu cara terbaik untuk bersantai dan melepas penat setelah minggu yang sibuk.' },
      { who: 'b', text: 'I used to play football in a team, but I gave up when I moved here.', id: 'Dulu aku main sepak bola di sebuah tim, tapi aku berhenti waktu pindah ke sini.' },
      { who: 'a', text: 'There’s an amateur league at the sports hall. My brother plays every Thursday.', id: 'Ada liga amatir di gedung olahraga. Kakakku main setiap Kamis.' },
      { who: 'b', text: 'Really? Did his team win last week?', id: 'Oh ya? Timnya menang minggu lalu?' },
      { who: 'a', text: 'No, it was a draw. But he said it was a really good match.', id: 'Tidak, hasilnya seri. Tapi katanya pertandingannya seru sekali.' },
      { who: 'b', text: 'I’d enjoy that. Could you ask him if they need another player?', id: 'Aku pasti suka. Bisa kamu tanyakan apakah mereka butuh pemain lagi?' },
    ],
  },
]

export default leisure
