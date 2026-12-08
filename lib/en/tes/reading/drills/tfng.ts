import type { Drill } from '../types'

export const DRILL: Drill = {
  id: 'tfng',
  title: 'True / False / Not Given',
  tips: [
    'TRUE: teks mengatakan hal yang sama, biasanya dengan kata lain (parafrase).',
    'FALSE: teks mengatakan kebalikannya. Kamu bisa menunjuk kalimat yang membantah pernyataan itu.',
    'NOT GIVEN: topiknya mungkin disebut, tapi informasi spesifik di pernyataan itu tidak ada sama sekali di teks.',
    'Jangan memakai pengetahuanmu sendiri. Yang dinilai hanya apa yang tertulis di teks.',
    'Jawaban muncul berurutan di teks, jadi cari jawaban nomor berikutnya setelah jawaban sebelumnya.',
  ],
  block: {
    passage: {
      title: 'Riverside Leisure Centre',
      subtitle: 'New swimming timetable from Monday 3 March',
      paragraphs: [
        {
          text: 'Riverside Leisure Centre will change its swimming timetable from Monday 3 March. The main pool will open at 6.30 in the morning on weekdays, half an hour earlier than now. At weekends, it will still open at 8 o’clock as usual.',
        },
        {
          text: 'Lane swimming, where adults swim lengths in a fast, medium or slow lane, will take place every weekday from 6.30 to 9.00 and again from 12.00 to 14.00. Children under eight are not allowed in the pool during these sessions.',
        },
        {
          text: 'Family swimming moves from Saturday morning to Sunday afternoon, from 1 o’clock until 4 o’clock. Each adult can bring up to three children. Floats and toys are provided free of charge, but swimmers must bring their own goggles.',
        },
        {
          text: 'The small teaching pool will be closed for repairs during March. Swimming lessons for beginners will take place in the main pool instead, and the lessons will be shorter than usual, lasting thirty minutes.',
        },
        {
          text: 'Members can book a place online up to seven days before a session. Visitors who are not members can only pay at reception on the day. If a session is full, a message will appear on the screen at the entrance, so please check it before you queue.',
        },
      ],
    },
    groups: [
      {
        kind: 'tfng',
        instruction:
          'Do the following statements agree with the information given in the text? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
        items: [
          {
            n: 1,
            text: 'On weekdays, the main pool will open earlier than it does at the moment.',
            answer: 'TRUE',
            quote: 'The main pool will open at 6.30 in the morning on weekdays, half an hour earlier than now.',
            explain: 'Teks bilang kolam utama buka setengah jam lebih awal dari sekarang pada hari kerja. Ini sama dengan pernyataan, jadi TRUE.',
          },
          {
            n: 2,
            text: 'Young children may join lane swimming if an adult is with them.',
            answer: 'FALSE',
            quote: 'Children under eight are not allowed in the pool during these sessions.',
            explain: 'Teks bilang anak di bawah delapan tahun tidak boleh masuk kolam saat lane swimming, tanpa pengecualian. Pernyataan bilang boleh, jadi FALSE.',
          },
          {
            n: 3,
            text: 'Family swimming will take place on Saturday mornings.',
            answer: 'FALSE',
            quote: 'Family swimming moves from Saturday morning to Sunday afternoon',
            explain: 'Family swimming pindah dari Sabtu pagi ke Minggu siang. Sabtu pagi adalah jadwal lama, jadi pernyataan ini FALSE.',
          },
          {
            n: 4,
            text: 'Swimmers can buy goggles at the centre.',
            answer: 'NOT GIVEN',
            explain: 'Teks hanya bilang perenang harus membawa kacamata renang sendiri. Tidak ada informasi apakah kacamata dijual di sana, jadi NOT GIVEN.',
          },
          {
            n: 5,
            text: 'Beginners’ lessons will be shorter in March.',
            answer: 'TRUE',
            quote: 'the lessons will be shorter than usual, lasting thirty minutes',
            explain: 'Selama Maret, les untuk pemula lebih pendek dari biasanya (tiga puluh menit). Pernyataan ini sesuai, jadi TRUE.',
          },
          {
            n: 6,
            text: 'People who are not members can reserve a session on the website.',
            answer: 'FALSE',
            quote: 'Visitors who are not members can only pay at reception on the day.',
            explain: 'Hanya anggota yang bisa memesan online; bukan anggota hanya bisa membayar di resepsionis pada hari itu. Jadi FALSE.',
          },
          {
            n: 7,
            text: 'Members pay less for a swimming session than other visitors.',
            answer: 'NOT GIVEN',
            explain: 'Teks membahas cara memesan dan membayar, tapi tidak menyebut harga sama sekali. Kita tidak tahu siapa yang membayar lebih murah, jadi NOT GIVEN.',
          },
        ],
      },
    ],
  },
}
