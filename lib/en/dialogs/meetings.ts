import type { Dialog } from '@/lib/learn/dialog'

const meetings: Dialog[] = [
  {
    title: 'Mengatur jadwal rapat',
    scene: 'Tom dan Wulan mencari waktu untuk rapat dengan klien minggu ini.',
    a: { name: 'Tom', voice: 'm' },
    b: { name: 'Wulan', voice: 'f' },
    lines: [
      { who: 'a', text: 'Wulan, could we schedule a meeting with the client this week?', id: 'Wulan, bisakah kita menjadwalkan rapat dengan klien minggu ini?' },
      { who: 'b', text: 'Let me check my calendar. On Thursday morning I’m double-booked, unfortunately.', id: 'Sebentar, aku cek kalenderku. Sayangnya Kamis pagi jadwalku bentrok dua acara.' },
      { who: 'a', text: 'What about Thursday afternoon?', id: 'Bagaimana dengan Kamis sore?' },
      { who: 'b', text: 'That clashes with my one-to-one with Priya. Could we push it back to Friday?', id: 'Itu bentrok dengan pertemuan empat mataku dengan Priya. Bisa kita mundurkan ke Jumat?' },
      { who: 'a', text: 'Friday works. I’ll pencil in ten o’clock and send a video call link.', id: 'Jumat bisa. Aku catat sementara jam sepuluh dan kirim tautan panggilan video.' },
      { who: 'b', text: 'Great. Shall I draft the agenda and circulate it tomorrow?', id: 'Bagus. Perlu aku buat draf agenda dan kubagikan besok?' },
      { who: 'a', text: 'Yes, please. Could you take the minutes as well?', id: 'Ya, tolong. Bisa kamu juga mencatat notulennya?' },
      { who: 'b', text: 'Sure. Who’s going to chair it?', id: 'Boleh. Siapa yang akan memimpin rapat?' },
      { who: 'a', text: 'I will. Let’s stick to one hour, so we don’t run over again.', id: 'Aku. Kita patuhi satu jam saja, supaya tidak molor lagi.' },
      { who: 'b', text: 'Good. At the end we should agree on action points and next steps.', id: 'Setuju. Di akhir kita harus sepakat soal poin tindakan dan langkah selanjutnya.' },
      { who: 'a', text: 'Perfect. I’ll also book a meeting room, so we can dial in together.', id: 'Sempurna. Aku juga akan memesan ruang rapat, supaya kita bisa bergabung ke panggilan bersama.' },
    ],
  },
  {
    title: 'Mengajukan cuti',
    scene: 'Agus menemui manajernya, Fiona, untuk meminta cuti panjang ke Jakarta.',
    a: { name: 'Agus', voice: 'm' },
    b: { name: 'Fiona', voice: 'f' },
    lines: [
      { who: 'a', text: 'Fiona, have you got a minute? I’d like to talk about annual leave.', id: 'Fiona, ada waktu sebentar? Saya ingin membicarakan cuti tahunan.' },
      { who: 'b', text: 'Of course. When do you want time off?', id: 'Tentu. Kapan Anda ingin libur?' },
      { who: 'a', text: 'Three weeks in July. My sister is getting married in Jakarta.', id: 'Tiga minggu di bulan Juli. Adik perempuan saya menikah di Jakarta.' },
      { who: 'b', text: 'Congratulations! Three weeks is quite long, though. Have you sent a leave request?', id: 'Selamat! Tapi tiga minggu cukup lama. Anda sudah mengirim permohonan cuti?' },
      { who: 'a', text: 'Not yet. I wanted to ask you first, because I know it’s short notice.', id: 'Belum. Saya ingin bertanya dulu kepada Anda, karena saya tahu ini mendadak.' },
      { who: 'b', text: 'Thanks. Kate is on leave in July too, so the dates might overlap.', id: 'Terima kasih. Kate juga cuti di bulan Juli, jadi tanggalnya mungkin bertumpuk.' },
      { who: 'a', text: 'Could I take two weeks of annual leave and one week of unpaid leave?', id: 'Bolehkah saya mengambil dua minggu cuti tahunan dan satu minggu cuti tidak dibayar?' },
      { who: 'b', text: 'That’s possible. Who could stand in for you at the Monday briefing?', id: 'Bisa saja. Siapa yang bisa menggantikan Anda di pengarahan hari Senin?' },
      { who: 'a', text: 'Ravi could deputise. I’ll do a full handover before I go.', id: 'Ravi bisa mewakili. Saya akan melakukan serah terima lengkap sebelum berangkat.' },
      { who: 'b', text: 'Then I’m happy to approve it. Remember to set your out of office message.', id: 'Kalau begitu saya setuju. Jangan lupa pasang pesan otomatis sedang tidak di kantor.' },
      { who: 'a', text: 'Will do. Thanks, Fiona. I’ll fill in the form today.', id: 'Baik. Terima kasih, Fiona. Saya isi formulirnya hari ini.' },
    ],
  },
]

export default meetings
