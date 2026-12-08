import type { Dialog } from '@/lib/learn/dialog'

const safety: Dialog[] = [
  {
    title: 'Pengarahan keselamatan',
    scene: 'Sebelum hari pertamanya di gudang, Putri mendapat pengarahan K3 dari supervisor, Gareth.',
    a: { name: 'Gareth', voice: 'm' },
    b: { name: 'Putri', voice: 'f' },
    lines: [
      { who: 'a', text: 'Before you start, Putri, I need to give you a short health and safety briefing.', id: 'Sebelum mulai, Putri, saya perlu memberi Anda pengarahan singkat tentang kesehatan dan keselamatan kerja.' },
      { who: 'b', text: 'Of course. What protective equipment do I need?', id: 'Tentu. Alat pelindung apa yang saya perlukan?' },
      { who: 'a', text: 'On site you must wear a hard hat, safety boots and a high-visibility jacket at all times.', id: 'Di lokasi Anda wajib selalu memakai helm proyek, sepatu keselamatan, dan rompi berwarna mencolok.' },
      { who: 'b', text: 'What about ear protection near the machinery?', id: 'Bagaimana dengan pelindung telinga di dekat mesin?' },
      { who: 'a', text: 'Use the ear defenders in the blue box. And never stand near a forklift while it’s moving.', id: 'Pakai penutup telinga di kotak biru. Dan jangan pernah berdiri dekat forklift yang sedang bergerak.' },
      { who: 'b', text: 'Understood. Where’s the nearest fire exit?', id: 'Mengerti. Di mana pintu darurat terdekat?' },
      { who: 'a', text: 'Behind the loading bay. If the fire alarm goes off, evacuate at once and go to the assembly point in the car park.', id: 'Di belakang area bongkar muat. Kalau alarm kebakaran berbunyi, segera keluar dan pergi ke titik kumpul di tempat parkir.' },
      { who: 'b', text: 'And if someone gets hurt?', id: 'Dan kalau ada yang terluka?' },
      { who: 'a', text: 'Call the first aider. That’s Joanne, and the first aid kit is in the office.', id: 'Panggil petugas P3K. Namanya Joanne, dan kotak P3K ada di kantor.' },
      { who: 'b', text: 'Do I have to report small accidents too?', id: 'Apakah kecelakaan kecil juga harus saya laporkan?' },
      { who: 'a', text: 'Yes. Every accident, and even a near miss, goes in the accident book.', id: 'Ya. Setiap kecelakaan, bahkan yang nyaris terjadi, dicatat di buku kecelakaan.' },
    ],
  },
  {
    title: 'Memeriksa bahaya di kantor',
    scene: 'Oliver dan Nadia berkeliling kantor baru untuk menyusun penilaian risiko.',
    a: { name: 'Oliver', voice: 'm' },
    b: { name: 'Nadia', voice: 'f' },
    lines: [
      { who: 'a', text: 'Nadia, could you help me with the risk assessment for the new office?', id: 'Nadia, bisa bantu aku menyusun penilaian risiko untuk kantor baru?' },
      { who: 'b', text: 'Sure. Let’s walk round and look for hazards.', id: 'Boleh. Ayo kita berkeliling dan mencari potensi bahaya.' },
      { who: 'a', text: 'Well, this extension lead is overloaded. Four heaters on one plug!', id: 'Nah, kabel sambungan ini kelebihan beban. Empat pemanas di satu colokan!' },
      { who: 'b', text: 'That’s a real fire risk. Unplug two of them now.', id: 'Itu benar-benar berisiko kebakaran. Cabut dua sekarang.' },
      { who: 'a', text: 'Done. And look, these boxes obstruct the walkway.', id: 'Sudah. Dan lihat, kardus-kardus ini menghalangi jalur jalan.' },
      { who: 'b', text: 'They’re a tripping hazard. Someone could easily trip over them.', id: 'Itu bahaya tersandung. Orang bisa dengan mudah tersandung.' },
      { who: 'a', text: 'I’ll move them. What about that coffee spill by the kitchen?', id: 'Aku pindahkan. Bagaimana dengan tumpahan kopi di dekat dapur itu?' },
      { who: 'b', text: 'Put a warning sign out until it’s dry. The floor is very slippery.', id: 'Pasang tanda peringatan sampai kering. Lantainya sangat licin.' },
      { who: 'a', text: 'And the fire door is propped open again.', id: 'Dan pintu tahan api diganjal terbuka lagi.' },
      { who: 'b', text: 'That must stay closed. Let’s add it to our control measures and email the team.', id: 'Itu harus tetap tertutup. Kita tambahkan ke langkah pengendalian dan kirim email ke tim.' },
      { who: 'a', text: 'Good idea. Prevention is better than cure.', id: 'Ide bagus. Mencegah lebih baik daripada mengobati.' },
    ],
  },
]

export default safety
