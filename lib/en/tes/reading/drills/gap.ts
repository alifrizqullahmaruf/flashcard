import type { Drill } from '../types'

export const DRILL: Drill = {
  id: 'gap',
  title: 'Melengkapi kalimat & ringkasan',
  tips: [
    'Ambil kata PERSIS dari teks, dengan ejaan yang benar. Jangan mengubah bentuk kata (misalnya menambah -s).',
    'Perhatikan batas kata. "NO MORE THAN TWO WORDS" berarti satu atau dua kata; tiga kata pasti salah.',
    'Tebak dulu jenis kata yang hilang (benda, angka, kata sifat) dari kalimat di sekitarnya.',
    'Jawaban muncul berurutan di teks. Setelah diisi, baca ulang kalimatnya: harus gramatikal dan masuk akal.',
  ],
  block: {
    passage: {
      title: 'The Corner Café',
      subtitle: 'Changes from 1 May',
      paragraphs: [
        {
          text: 'From 1 May, The Corner Café will open at 7.30 instead of 8.00, because many customers have asked for breakfast before work. The café will now close at 6 pm, one hour later than before, on Thursdays and Fridays only. On Saturdays and Sundays the opening times will not change.',
        },
        {
          text: 'We are trying to reduce waste. Customers who bring their own cup will get 20p off any hot drink. Paper straws will only be given if you ask for one, and all takeaway boxes are now made from recycled cardboard. We are also giving our used coffee grounds to the community garden on Mill Lane.',
        },
        {
          text: 'Our popular soup of the day will continue, but sandwiches will now be made fresh when you order them, so please allow up to ten minutes at busy times. We have also added two vegan cakes to the menu. Anyone with a food allergy should speak to a member of staff before ordering.',
        },
        {
          text: 'Finally, the upstairs room is available for small meetings of up to twelve people. It can be booked free of charge on weekday afternoons, as long as each person buys at least one drink. To book it, send a message through our website or ask at the counter.',
        },
      ],
    },
    groups: [
      {
        kind: 'gap',
        instruction: 'Complete the sentences below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
        limit: { words: 2, number: false },
        lines: [
          'The café will open earlier because customers want {{1}} before they start their jobs.',
          'Customers who bring their {{2}} will pay less for tea or coffee.',
          'Takeaway boxes are made of {{3}}.',
          'At busy times, customers may wait {{4}} for a sandwich.',
          'People who have a {{5}} must talk to staff before they order.',
          'Small groups can use the {{6}} without paying for it.',
        ],
        items: [
          {
            n: 1,
            answer: ['breakfast'],
            quote: 'because many customers have asked for breakfast before work',
            explain: 'Kafe buka lebih awal karena pelanggan ingin sarapan sebelum bekerja. "before they start their jobs" = before work.',
          },
          {
            n: 2,
            answer: ['own cup'],
            quote: 'Customers who bring their own cup will get 20p off any hot drink.',
            explain: 'Membawa gelas sendiri memberi potongan 20p. Jawabannya "own cup" (dua kata), bukan "own cup will".',
          },
          {
            n: 3,
            answer: ['recycled cardboard', 'cardboard'],
            quote: 'all takeaway boxes are now made from recycled cardboard',
            explain: 'Kotak bawa pulang dibuat dari kardus daur ulang (recycled cardboard). "cardboard" saja juga diterima karena tetap benar dan gramatikal.',
          },
          {
            n: 4,
            answer: ['ten minutes', '10 minutes'],
            quote: 'please allow up to ten minutes at busy times',
            explain: 'Sandwich dibuat segar saat dipesan, jadi bisa butuh sampai sepuluh menit saat ramai.',
          },
          {
            n: 5,
            answer: ['food allergy'],
            quote: 'Anyone with a food allergy should speak to a member of staff before ordering.',
            explain: 'Orang dengan alergi makanan harus bicara dengan staf sebelum memesan. Kalimat soal sudah ada "a", jadi isi "food allergy".',
          },
          {
            n: 6,
            answer: ['upstairs room'],
            quote: 'the upstairs room is available for small meetings of up to twelve people',
            explain: 'Ruang di lantai atas bisa dipakai gratis untuk rapat kecil, asalkan tiap orang membeli minuman.',
          },
        ],
      },
    ],
  },
}
