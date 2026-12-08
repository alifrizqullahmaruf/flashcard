import type { Dialog } from '@/lib/learn/dialog'

const technology: Dialog[] = [
  {
    title: 'Menelepon bagian IT',
    scene: 'Hari pertama Putri di kantor baru, dan ia menelepon bagian IT karena laptopnya bermasalah.',
    a: { name: 'Jake', voice: 'm' },
    b: { name: 'Putri', voice: 'f' },
    lines: [
      { who: 'a', text: 'IT support, this is Jake. How can I help?', id: 'Bagian IT, dengan Jake. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hi, I’m new in marketing. I can’t log in to my laptop. It says my password is wrong.', id: 'Halo, saya karyawan baru di bagian pemasaran. Saya tidak bisa masuk ke laptop saya. Katanya kata sandi saya salah.' },
      { who: 'a', text: 'No problem. What’s your username?', id: 'Tidak masalah. Apa nama pengguna Anda?' },
      { who: 'b', text: 'It’s putri dot santoso.', id: 'Putri titik santoso.' },
      { who: 'a', text: 'OK, I’ve reset your password. I’ll send a new one to your mobile phone by text.', id: 'Oke, kata sandi Anda sudah saya atur ulang. Saya kirim yang baru ke ponsel Anda lewat SMS.' },
      { who: 'b', text: 'Got it, thanks. Now I’m in. But the Wi-Fi connection keeps dropping.', id: 'Sudah, terima kasih. Sekarang saya sudah masuk. Tapi koneksi Wi-Fi-nya terus putus.' },
      { who: 'a', text: 'Try to connect to the staff network, not the guest one. The signal is much stronger.', id: 'Coba sambungkan ke jaringan staf, bukan jaringan tamu. Sinyalnya jauh lebih kuat.' },
      { who: 'b', text: 'Done. One more thing. A notification says I need to update the software.', id: 'Sudah. Satu hal lagi. Ada notifikasi bahwa saya perlu memperbarui perangkat lunaknya.' },
      { who: 'a', text: 'Yes, please click install and restart the computer when it finishes. Save your files first.', id: 'Ya, silakan klik pasang dan nyalakan ulang komputernya setelah selesai. Simpan file Anda dulu.' },
      { who: 'b', text: 'Will I lose anything if it crashes?', id: 'Apakah ada yang hilang kalau komputernya macet?' },
      { who: 'a', text: 'No, everything is backed up every night. Ring me again if there’s a problem.', id: 'Tidak, semuanya dicadangkan setiap malam. Telepon saya lagi kalau ada masalah.' },
    ],
  },
  {
    title: 'Mengajari Ibu memakai ponsel',
    scene: 'Rizky membantu ibu kosnya, Mrs Hughes, memakai aplikasi di ponsel barunya.',
    a: { name: 'Mrs Hughes', voice: 'f' },
    b: { name: 'Rizky', voice: 'm' },
    lines: [
      { who: 'a', text: 'Rizky, could you help me with this new phone? The screen is so small.', id: 'Rizky, bisa bantu saya dengan ponsel baru ini? Layarnya kecil sekali.' },
      { who: 'b', text: 'Of course. First, let’s go to settings and make the text bigger.', id: 'Tentu. Pertama, kita buka pengaturan dan perbesar tulisannya.' },
      { who: 'a', text: 'Oh, that’s much better. Now, my daughter sent me an email with some photos.', id: 'Oh, jauh lebih baik. Nah, anak perempuan saya mengirimi saya email berisi beberapa foto.' },
      { who: 'b', text: 'Let’s open your inbox. Here it is. Just tap the attachment to download the photos.', id: 'Kita buka kotak masuknya. Ini dia. Ketuk saja lampirannya untuk mengunduh foto-fotonya.' },
      { who: 'a', text: 'Lovely! How do I reply to her?', id: 'Indah sekali! Bagaimana cara saya membalasnya?' },
      { who: 'b', text: 'Press this icon, then type your message with the keyboard and press send.', id: 'Tekan ikon ini, lalu ketik pesan Ibu dengan papan ketik dan tekan kirim.' },
      { who: 'a', text: 'And what are all these other messages? I don’t know these people.', id: 'Lalu pesan-pesan lain ini apa? Saya tidak kenal orang-orang ini.' },
      { who: 'b', text: 'That’s spam. Just delete it, and never click a link from someone you don’t know.', id: 'Itu spam. Hapus saja, dan jangan pernah klik tautan dari orang yang tidak Ibu kenal.' },
      { who: 'a', text: 'I’ll be careful. The battery is low, by the way. Where’s the charger?', id: 'Saya akan hati-hati. Omong-omong, baterainya lemah. Di mana pengisi dayanya?' },
      { who: 'b', text: 'Here. Plug in the cable, and it should charge in about an hour.', id: 'Ini. Colokkan kabelnya, dan seharusnya penuh dalam sekitar satu jam.' },
    ],
  },
]

export default technology
