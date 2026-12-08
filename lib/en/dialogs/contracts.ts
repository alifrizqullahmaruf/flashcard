import type { Dialog } from '@/lib/learn/dialog'

const contracts: Dialog[] = [
  {
    title: 'Membahas kontrak dengan HR',
    scene: 'Di minggu pertamanya, Rizky bertemu Helen dari bagian HR untuk membahas kontrak kerjanya.',
    a: { name: 'Helen', voice: 'f' },
    b: { name: 'Rizky', voice: 'm' },
    lines: [
      { who: 'a', text: 'Hi Rizky. Have you had a chance to read your employment contract?', id: 'Halo, Rizky. Sudah sempat membaca kontrak kerja Anda?' },
      { who: 'b', text: 'Yes, most of it. Could you explain the notice period?', id: 'Ya, sebagian besar. Bisa Anda jelaskan masa pemberitahuannya?' },
      { who: 'a', text: 'Sure. During your three-month probation it’s one week. After that, it’s one month.', id: 'Tentu. Selama masa percobaan tiga bulan, satu minggu. Setelah itu, satu bulan.' },
      { who: 'b', text: 'And my salary is paid monthly?', id: 'Dan gaji saya dibayar bulanan?' },
      { who: 'a', text: 'Yes, payday is the last Friday of the month. Your payslip shows your gross and net pay.', id: 'Ya, hari gajian adalah Jumat terakhir setiap bulan. Slip gaji Anda menunjukkan gaji kotor dan bersih.' },
      { who: 'b', text: 'What deductions should I expect?', id: 'Potongan apa saja yang perlu saya perkirakan?' },
      { who: 'a', text: 'Income tax, National Insurance and your pension. You join the pension scheme automatically, but you can opt out.', id: 'Pajak penghasilan, National Insurance, dan pensiun. Anda otomatis ikut program pensiun, tetapi Anda boleh keluar.' },
      { who: 'b', text: 'I’ll stay in. What about overtime?', id: 'Saya tetap ikut. Bagaimana dengan lembur?' },
      { who: 'a', text: 'Weekend overtime is paid at time and a half.', id: 'Lembur akhir pekan dibayar satu setengah kali lipat.' },
      { who: 'b', text: 'Great. And how much holiday entitlement do I get?', id: 'Bagus. Dan berapa hak cuti saya?' },
      { who: 'a', text: 'Twenty-five days plus bank holidays. You can carry over five days into the next year.', id: 'Dua puluh lima hari ditambah hari libur nasional. Anda boleh membawa lima hari ke tahun berikutnya.' },
      { who: 'b', text: 'That sounds like a good package. Thanks, Helen.', id: 'Kedengarannya paket yang bagus. Terima kasih, Helen.' },
    ],
  },
  {
    title: 'Ngobrol soal gaji dan shift',
    scene: 'Ayu dan Mark, rekan kerja di sebuah gudang, mengobrol di ruang istirahat.',
    a: { name: 'Mark', voice: 'm' },
    b: { name: 'Ayu', voice: 'f' },
    lines: [
      { who: 'a', text: 'Have you seen the new rota? I’m on the night shift again next week.', id: 'Sudah lihat jadwal baru? Aku kena shift malam lagi minggu depan.' },
      { who: 'b', text: 'Again? At least the hourly rate is higher for unsocial hours.', id: 'Lagi? Setidaknya tarif per jamnya lebih tinggi untuk jam kerja di luar kebiasaan.' },
      { who: 'a', text: 'True, but I’d rather have a pay rise. My basic pay hasn’t changed in two years.', id: 'Benar, tapi aku lebih suka naik gaji. Gaji pokokku tidak berubah selama dua tahun.' },
      { who: 'b', text: 'Isn’t there a pay review in April?', id: 'Bukankah ada peninjauan gaji di bulan April?' },
      { who: 'a', text: 'There is, but the trade union says the offer is too low.', id: 'Ada, tapi serikat pekerja bilang tawarannya terlalu rendah.' },
      { who: 'b', text: 'Some people are even talking about industrial action.', id: 'Beberapa orang bahkan membicarakan aksi mogok.' },
      { who: 'a', text: 'I hope not. Friends of mine were made redundant last year, and the redundancy pay wasn’t much.', id: 'Semoga tidak. Teman-temanku kena PHK tahun lalu, dan pesangonnya tidak banyak.' },
      { who: 'b', text: 'That’s why I asked about flexible working instead. I’d like to do a job share with Siti.', id: 'Karena itu aku malah bertanya soal kerja fleksibel. Aku mau berbagi pekerjaan dengan Siti.' },
      { who: 'a', text: 'Would you earn less?', id: 'Penghasilanmu jadi lebih kecil?' },
      { who: 'b', text: 'Yes, but my contracted hours would drop to twenty a week, and I could look after my son.', id: 'Ya, tapi jam kerja di kontrakku turun jadi dua puluh jam seminggu, dan aku bisa mengurus anakku.' },
      { who: 'a', text: 'Makes sense. Put your request in writing, then.', id: 'Masuk akal. Kalau begitu, ajukan permintaanmu secara tertulis.' },
      { who: 'b', text: 'I already have. HR will reply within a month.', id: 'Sudah. HR akan menjawab dalam sebulan.' },
    ],
  },
]

export default contracts
