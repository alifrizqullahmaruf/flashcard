import type { Dialog } from '@/lib/learn/dialog'

const health: Dialog[] = [
  {
    title: 'Membuat janji dengan dokter',
    scene: 'Budi menelepon klinik dokter umum karena sudah beberapa hari sakit.',
    a: { name: 'Karen', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Good morning, Riverside Surgery. How can I help you?', id: 'Selamat pagi, Klinik Riverside. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hello. I’d like to make an appointment with a GP, please.', id: 'Halo. Saya ingin membuat janji dengan dokter umum.' },
      { who: 'a', text: 'Are you already a patient here?', id: 'Apakah Anda sudah terdaftar sebagai pasien di sini?' },
      { who: 'b', text: 'Yes, I registered last month. My name’s Budi Santoso.', id: 'Ya, saya mendaftar bulan lalu. Nama saya Budi Santoso.' },
      { who: 'a', text: 'Thank you. And what are your symptoms?', id: 'Terima kasih. Apa saja gejala Anda?' },
      { who: 'b', text: 'I’ve had a sore throat and a bad cough for five days, and last night I had a temperature.', id: 'Saya sakit tenggorokan dan batuk parah selama lima hari, dan tadi malam saya demam.' },
      { who: 'a', text: 'Do you feel dizzy, or is it difficult to breathe?', id: 'Apakah Anda merasa pusing, atau sulit bernapas?' },
      { who: 'b', text: 'No, but I’ve got a headache and I feel really unwell.', id: 'Tidak, tapi saya sakit kepala dan merasa sangat tidak enak badan.' },
      { who: 'a', text: 'The doctor can see you at ten past four today. It might be an infection.', id: 'Dokter bisa menemui Anda pukul empat lewat sepuluh hari ini. Mungkin itu infeksi.' },
      { who: 'b', text: 'Thank you. Should I take a painkiller before I come?', id: 'Terima kasih. Apakah saya sebaiknya minum obat pereda nyeri sebelum datang?' },
      { who: 'a', text: 'You can, but ask the pharmacist first if you take any other medication.', id: 'Boleh, tapi tanyakan dulu ke apoteker jika Anda minum obat lain.' },
    ],
  },
  {
    title: 'Pergelangan kaki terkilir',
    scene: 'Rina jatuh saat bermain netbol, dan temannya James menemaninya ke unit gawat darurat.',
    a: { name: 'James', voice: 'm' },
    b: { name: 'Rina', voice: 'f' },
    lines: [
      { who: 'a', text: 'How’s your ankle now? It looks really swollen.', id: 'Bagaimana pergelangan kakimu sekarang? Kelihatannya bengkak sekali.' },
      { who: 'b', text: 'It hurts a lot. I can’t put any weight on it.', id: 'Sakit sekali. Aku tidak bisa menumpukan berat badan ke kaki itu.' },
      { who: 'a', text: 'The nurse said you need an X-ray. The waiting time in A&E is about two hours.', id: 'Perawat bilang kamu perlu rontgen. Waktu tunggu di UGD sekitar dua jam.' },
      { who: 'b', text: 'Two hours! Maybe I should have gone to the walk-in centre instead.', id: 'Dua jam! Mungkin seharusnya aku ke klinik tanpa janji saja.' },
      { who: 'a', text: 'No, it might be broken. It’s better to see a doctor here.', id: 'Jangan, mungkin kakimu patah. Lebih baik diperiksa dokter di sini.' },
      { who: 'b', text: 'You’re right. Also, my wrist has a bad bruise and a small cut.', id: 'Kamu benar. Pergelangan tanganku juga memar parah dan ada luka kecil.' },
      { who: 'a', text: 'Is it still bleeding? I can ask for a plaster.', id: 'Masih berdarah? Aku bisa minta plester.' },
      { who: 'b', text: 'No, it’s fine. Oh, they’re calling my name.', id: 'Tidak, sudah tidak apa-apa. Oh, mereka memanggil namaku.' },
      { who: 'a', text: 'Good luck. If it’s just a sprain, the treatment is rest and a bandage.', id: 'Semoga lancar. Kalau hanya terkilir, pengobatannya istirahat dan perban.' },
      { who: 'b', text: 'I hope so. I want to recover quickly, because we have a match next month.', id: 'Semoga saja. Aku ingin cepat pulih, karena kami ada pertandingan bulan depan.' },
    ],
  },
]

export default health
