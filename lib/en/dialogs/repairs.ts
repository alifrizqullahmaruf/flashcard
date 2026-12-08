import type { Dialog } from '@/lib/learn/dialog'

const repairs: Dialog[] = [
  {
    title: 'Melapor ke pemilik rumah',
    scene: 'Sari menelepon pemilik flatnya, Pak Clarke, karena pemanas dan pipa di dapur bermasalah.',
    a: { name: 'Mr Clarke', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hello, Sari. What can I do for you?', id: 'Halo, Sari. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hi, Mr Clarke. I’m afraid the central heating isn’t working again.', id: 'Halo, Pak Clarke. Maaf, pemanas sentralnya tidak berfungsi lagi.' },
      { who: 'a', text: 'Oh dear. Is the boiler showing a fault light?', id: 'Aduh. Apakah boilernya menunjukkan lampu tanda kerusakan?' },
      { who: 'b', text: 'Yes, a red light. And there’s no hot water either.', id: 'Ya, lampu merah. Dan air panasnya juga tidak ada.' },
      { who: 'a', text: 'Have you checked the pressure? Sometimes it drops too low.', id: 'Sudah dicek tekanannya? Kadang tekanannya turun terlalu rendah.' },
      { who: 'b', text: 'I tried, but I don’t really know how. There’s another problem, too. The pipe under the sink has a leak.', id: 'Sudah saya coba, tapi saya kurang paham caranya. Ada masalah lain juga. Pipa di bawah wastafel bocor.' },
      { who: 'a', text: 'Is it a slow drip, or is the kitchen flooding?', id: 'Apakah hanya menetes pelan, atau dapurnya sampai banjir?' },
      { who: 'b', text: 'Just a drip, but the cupboard is getting damp and there’s some mould on the wall.', id: 'Hanya menetes, tapi lemarinya jadi lembap dan ada jamur di dinding.' },
      { who: 'a', text: 'Right. I’ll send a plumber tomorrow morning to repair the pipe, and a gas engineer for the boiler.', id: 'Baik. Besok pagi saya kirim tukang ledeng untuk memperbaiki pipanya, dan teknisi gas untuk boilernya.' },
      { who: 'b', text: 'Thank you. Will I have to pay a call-out charge?', id: 'Terima kasih. Apakah saya harus membayar biaya panggilan?' },
      { who: 'a', text: 'No, don’t worry. As the landlord, I’m responsible for that kind of maintenance.', id: 'Tidak, jangan khawatir. Sebagai pemilik rumah, saya yang bertanggung jawab atas perawatan seperti itu.' },
    ],
  },
  {
    title: 'Tukang datang ke rumah',
    scene: 'Seorang tukang serba bisa, Gary, datang ke rumah Dewi untuk memperbaiki beberapa barang.',
    a: { name: 'Gary', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Morning! I’m Gary, the handyman from the agency. What needs fixing?', id: 'Pagi! Saya Gary, tukang dari agen. Apa yang perlu diperbaiki?' },
      { who: 'b', text: 'Come in. First, the washing machine has broken down. It just stopped in the middle of a wash.', id: 'Silakan masuk. Pertama, mesin cucinya rusak. Tiba-tiba berhenti di tengah mencuci.' },
      { who: 'a', text: 'Let me have a look. Did you switch it off at the socket?', id: 'Coba saya lihat. Sudah Anda matikan di stopkontaknya?' },
      { who: 'b', text: 'Yes, I did. And the door handle on the bathroom is loose. Sometimes the door gets stuck.', id: 'Ya, sudah. Lalu gagang pintu kamar mandi longgar. Kadang pintunya macet.' },
      { who: 'a', text: 'That’s easy. I just need to tighten a screw with my screwdriver.', id: 'Itu gampang. Saya hanya perlu mengencangkan sekrup dengan obeng.' },
      { who: 'b', text: 'Great. Could you also put up a shelf in the living room?', id: 'Bagus. Bisakah Anda juga memasang rak di ruang tamu?' },
      { who: 'a', text: 'Sure, I’ve got my drill and a ladder in the van.', id: 'Tentu, bor dan tangga saya ada di mobil.' },
      { who: 'a', text: 'Right, the washing machine. I’m afraid the motor is worn out. I’ll need to replace it.', id: 'Nah, mesin cucinya. Sayangnya motornya sudah aus. Saya harus menggantinya.' },
      { who: 'b', text: 'How much will that cost? Can you give me an estimate?', id: 'Berapa biayanya? Bisa beri saya perkiraan?' },
      { who: 'a', text: 'About eighty pounds for the spare part, plus an hour of work.', id: 'Sekitar delapan puluh pound untuk suku cadangnya, ditambah satu jam kerja.' },
      { who: 'b', text: 'That’s fine. It’s cheaper than a new appliance.', id: 'Tidak apa-apa. Itu lebih murah daripada membeli alat baru.' },
    ],
  },
]

export default repairs
