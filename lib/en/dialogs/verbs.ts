import type { Dialog } from '@/lib/learn/dialog'

const verbs: Dialog[] = [
  {
    title: 'Merencanakan acara kampus',
    scene: 'Nadia dan teman sekelasnya, Oliver, merencanakan malam budaya Indonesia di kampus mereka.',
    a: { name: 'Oliver', voice: 'm' },
    b: { name: 'Nadia', voice: 'f' },
    lines: [
      { who: 'a', text: 'So, have you decided on a date for the Indonesian culture night?', id: 'Jadi, kamu sudah memutuskan tanggal untuk malam budaya Indonesia?' },
      { who: 'b', text: 'I’d suggest the last Friday of March. Most students will have finished their exams by then.', id: 'Aku usul Jumat terakhir bulan Maret. Kebanyakan mahasiswa sudah selesai ujian saat itu.' },
      { who: 'a', text: 'Good idea. How many people do you expect?', id: 'Ide bagus. Kira-kira berapa orang yang kamu harapkan datang?' },
      { who: 'b', text: 'Around a hundred. The hall can contain about a hundred and fifty, so we’re fine.', id: 'Sekitar seratus. Aulanya bisa menampung sekitar seratus lima puluh orang, jadi aman.' },
      { who: 'a', text: 'Will the university provide the food, or do we need to arrange it ourselves?', id: 'Apakah universitas yang menyediakan makanan, atau kita harus mengaturnya sendiri?' },
      { who: 'b', text: 'We have to organise it. I’d prefer to cook, because it would reduce the cost a lot.', id: 'Kita harus mengurusnya. Aku lebih suka memasak, karena itu akan sangat mengurangi biaya.' },
      { who: 'a', text: 'Fair enough. But remember, the kitchen rules require a food safety certificate.', id: 'Masuk akal. Tapi ingat, aturan dapur mewajibkan sertifikat keamanan pangan.' },
      { who: 'b', text: 'Oh, I didn’t realise that. Can you find out how to obtain one?', id: 'Oh, aku tidak sadar soal itu. Bisa kamu cari tahu cara mendapatkannya?' },
      { who: 'a', text: 'Sure. I’ll also ask the student union to support us with posters.', id: 'Tentu. Aku juga akan minta serikat mahasiswa mendukung kita dengan poster.' },
      { who: 'b', text: 'Perfect. I really hope this will encourage more people to visit Indonesia one day.', id: 'Sempurna. Aku sangat berharap ini akan mendorong lebih banyak orang untuk berkunjung ke Indonesia suatu hari nanti.' },
    ],
  },
  {
    title: 'Menyelesaikan masalah pelanggan',
    scene: 'Manajer toko, Helen, berbicara dengan stafnya, Bayu, tentang keluhan pelanggan.',
    a: { name: 'Helen', voice: 'f' },
    b: { name: 'Bayu', voice: 'm' },
    lines: [
      { who: 'a', text: 'Bayu, a customer complained that she didn’t receive her order. Could you sort it out?', id: 'Bayu, ada pelanggan yang mengeluh pesanannya tidak sampai. Bisa kamu bereskan?' },
      { who: 'b', text: 'Of course. Do you know what happened?', id: 'Tentu. Ibu tahu apa yang terjadi?' },
      { who: 'a', text: 'Not yet. Please identify the problem first, then respond to her by email today.', id: 'Belum. Tolong cari tahu masalahnya dulu, lalu balas dia lewat email hari ini.' },
      { who: 'b', text: 'I’ve checked. It seems the courier failed to deliver it because the address was wrong.', id: 'Sudah saya cek. Sepertinya kurir gagal mengantarnya karena alamatnya salah.' },
      { who: 'a', text: 'I see. Then explain what happened and offer her a refund or a new delivery.', id: 'Begitu. Kalau begitu jelaskan apa yang terjadi dan tawarkan pengembalian uang atau pengiriman ulang.' },
      { who: 'b', text: 'Should I admit that it was partly our fault?', id: 'Apakah saya perlu mengakui bahwa sebagian itu kesalahan kita?' },
      { who: 'a', text: 'Yes. Customers tend to stay loyal if we’re honest with them.', id: 'Ya. Pelanggan cenderung tetap setia kalau kita jujur pada mereka.' },
      { who: 'b', text: 'How can we prevent this from happening again?', id: 'Bagaimana kita bisa mencegah ini terjadi lagi?' },
      { who: 'a', text: 'I’d recommend checking every address before we send anything. That should solve it.', id: 'Saya sarankan memeriksa setiap alamat sebelum mengirim apa pun. Itu seharusnya menyelesaikan masalahnya.' },
      { who: 'b', text: 'I’ll mention it at the team meeting and remind everyone.', id: 'Akan saya sampaikan di rapat tim dan mengingatkan semua orang.' },
      { who: 'a', text: 'Thank you. I can always rely on you.', id: 'Terima kasih. Saya selalu bisa mengandalkanmu.' },
    ],
  },
]

export default verbs
