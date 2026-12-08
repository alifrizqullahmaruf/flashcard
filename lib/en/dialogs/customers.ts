import type { Dialog } from '@/lib/learn/dialog'

const customers: Dialog[] = [
  {
    title: 'Pelanggan yang kecewa',
    scene: 'Bu Carter menelepon pusat layanan sebuah toko elektronik karena mesin cucinya belum juga dikirim.',
    a: { name: 'Mrs Carter', voice: 'f' },
    b: { name: 'Dimas', voice: 'm' },
    lines: [
      { who: 'b', text: 'Good morning, customer service, Dimas speaking. How can I assist you today?', id: 'Selamat pagi, layanan pelanggan, dengan Dimas. Ada yang bisa saya bantu hari ini?' },
      { who: 'a', text: 'Finally! I’ve been on hold for twenty minutes, and this is my third call this week.', id: 'Akhirnya! Saya sudah menunggu dua puluh menit, dan ini telepon ketiga saya minggu ini.' },
      { who: 'b', text: 'I’m really sorry about the waiting time. I can understand why you’re frustrated.', id: 'Saya mohon maaf soal lamanya menunggu. Saya bisa mengerti kenapa Anda kesal.' },
      { who: 'a', text: 'My washing machine was supposed to arrive on Monday. Nobody came, and nobody called back.', id: 'Mesin cuci saya seharusnya datang hari Senin. Tidak ada yang datang, dan tidak ada yang menelepon balik.' },
      { who: 'b', text: 'Could you bear with me while I find your case? I just need to ask you a security question.', id: 'Mohon tunggu sebentar sementara saya mencari kasus Anda. Saya hanya perlu menanyakan satu pertanyaan keamanan.' },
      { who: 'a', text: 'Fine. But I’d like to make a formal complaint. The last person I spoke to was quite rude.', id: 'Baik. Tapi saya ingin mengajukan keluhan resmi. Orang terakhir yang saya ajak bicara cukup kasar.' },
      { who: 'b', text: 'I apologise for that. It’s not the standard we expect. I’ll take responsibility for your case from now on.', id: 'Saya mohon maaf atas hal itu. Itu bukan standar yang kami harapkan. Mulai sekarang saya yang bertanggung jawab atas kasus Anda.' },
      { who: 'b', text: 'It looks like there was a misunderstanding with the delivery address. I’ll investigate and get back to you by two o’clock.', id: 'Sepertinya ada salah paham soal alamat pengiriman. Saya akan menyelidikinya dan menghubungi Anda lagi paling lambat pukul dua.' },
      { who: 'a', text: 'I really hope so. I’ve been a loyal customer for years.', id: 'Saya sangat berharap begitu. Saya sudah jadi pelanggan setia bertahun-tahun.' },
      { who: 'b', text: 'And we appreciate that. As a goodwill gesture, we’ll compensate you with free delivery and a voucher.', id: 'Dan kami menghargainya. Sebagai tanda itikad baik, kami akan memberi Anda ongkos kirim gratis dan sebuah voucher.' },
      { who: 'a', text: 'Thank you. That’s the first helpful response I’ve had all week.', id: 'Terima kasih. Itu tanggapan pertama yang membantu yang saya dapat minggu ini.' },
    ],
  },
  {
    title: 'Pelatihan staf baru',
    scene: 'Sarah melatih Bayu, staf baru di meja depan sebuah pusat kebugaran, cara melayani anggota.',
    a: { name: 'Sarah', voice: 'f' },
    b: { name: 'Bayu', voice: 'm' },
    lines: [
      { who: 'a', text: 'Since you’ll be front-line staff, first impressions matter. Always greet people with a smile.', id: 'Karena kamu akan jadi staf garda depan, kesan pertama itu penting. Selalu sapa orang dengan senyum.' },
      { who: 'b', text: 'What if a member is upset when they walk in?', id: 'Bagaimana kalau ada anggota yang sudah marah waktu masuk?' },
      { who: 'a', text: 'Stay calm and listen. Try to empathise, and never tell someone to calm down. It only makes things worse.', id: 'Tetap tenang dan dengarkan. Coba berempati, dan jangan pernah menyuruh orang tenang. Itu malah memperburuk keadaan.' },
      { who: 'b', text: 'Should I apologise even if it isn’t our fault?', id: 'Apakah aku harus minta maaf walaupun itu bukan kesalahan kita?' },
      { who: 'a', text: 'You can say you’re sorry they had a bad experience. A sympathetic manner can defuse most situations.', id: 'Kamu bisa bilang kamu menyesal mereka mengalami hal buruk. Sikap yang penuh pengertian bisa meredakan sebagian besar situasi.' },
      { who: 'b', text: 'And if I can’t resolve the problem myself?', id: 'Lalu kalau aku tidak bisa menyelesaikan masalahnya sendiri?' },
      { who: 'a', text: 'Take a message and pass it to the manager. Don’t promise a resolution you can’t deliver. We need to manage expectations.', id: 'Catat pesannya dan teruskan ke manajer. Jangan menjanjikan penyelesaian yang tidak bisa kamu penuhi. Kita perlu mengelola harapan.' },
      { who: 'b', text: 'What about the feedback forms on the desk?', id: 'Bagaimana dengan formulir masukan di meja?' },
      { who: 'a', text: 'Offer one to every member. We also have a suggestion box, and we read every comment.', id: 'Tawarkan satu ke setiap anggota. Kita juga punya kotak saran, dan kita membaca setiap komentar.' },
      { who: 'b', text: 'It sounds like customer satisfaction is a big deal here.', id: 'Sepertinya kepuasan pelanggan itu hal besar di sini.' },
      { who: 'a', text: 'It is. Most new members join through word of mouth, so we always try to go the extra mile.', id: 'Betul. Sebagian besar anggota baru bergabung karena cerita dari mulut ke mulut, jadi kita selalu berusaha memberi lebih.' },
    ],
  },
]

export default customers
