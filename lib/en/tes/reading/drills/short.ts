import type { Drill } from '../types'

export const DRILL: Drill = {
  id: 'short',
  title: 'Jawaban singkat',
  tips: [
    'Lihat kata tanya dulu: "how many" mencari angka, "what" mencari benda, "which" mencari pilihan tertentu.',
    'Jawaban diambil persis dari teks dan harus muat batas kata. Angka boleh ditulis sebagai angka (28).',
    'Tidak perlu menulis kalimat lengkap. Tulis hanya kata kuncinya, mis. "voucher", bukan "they can get a voucher".',
    'Jawaban muncul berurutan di teks, jadi lanjutkan membaca dari tempat jawaban sebelumnya.',
  ],
  block: {
    passage: {
      title: 'Delay Repay',
      subtitle: 'Getting money back when your Northline train is late',
      paragraphs: [
        {
          text: 'If your Northline train arrives at your station late, you may be able to get some of your money back. This scheme is called Delay Repay. It covers all our trains, including the ones that are replaced by buses during engineering work.',
        },
        {
          text: 'You can claim when a train is at least 15 minutes late. The amount depends on how late you were. For a delay of 15 to 29 minutes, we will pay back 25 per cent of the price of a single ticket. For 30 to 59 minutes, you will get half of the price, and for an hour or more you will receive the full amount.',
        },
        {
          text: 'You must make your claim within 28 days of the journey. The easiest way is to use the form on our website. You will need a photo of your ticket and the time of the train you planned to take. If you have a season ticket, you should also give your card number.',
        },
        {
          text: 'Most claims are checked within 10 working days. You can choose to receive the money by bank transfer, as a voucher for future travel or as a donation to a children’s charity that we support. Please note that we cannot pay you in cash at the station.',
        },
      ],
    },
    groups: [
      {
        kind: 'gap',
        instruction: 'Answer the questions below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.',
        limit: { words: 2, number: true },
        lines: [
          'What vehicles are also covered by the scheme during engineering work? {{1}}',
          'How late must a train be before passengers can claim any money? {{2}}',
          'How much of the ticket price is paid back for a delay of 45 minutes? {{3}}',
          'How many days do passengers have to make a claim? {{4}}',
          'What do passengers need to send a photo of? {{5}}',
          'What must season ticket holders also include in their claim? {{6}}',
          'Apart from a bank transfer or a donation, in what form can passengers receive their money? {{7}}',
        ],
        items: [
          {
            n: 1,
            answer: ['buses'],
            quote: 'including the ones that are replaced by buses during engineering work',
            explain: 'Skema ini juga berlaku untuk bus pengganti saat ada perbaikan jalur.',
          },
          {
            n: 2,
            answer: ['15 minutes', 'fifteen minutes', '15 mins', '15'],
            quote: 'You can claim when a train is at least 15 minutes late.',
            explain: 'Klaim bisa dibuat jika kereta terlambat paling sedikit 15 menit.',
          },
          {
            n: 3,
            answer: ['half', '50 per cent', '50%'],
            quote: 'For 30 to 59 minutes, you will get half of the price',
            explain: '45 menit ada di antara 30 dan 59 menit, jadi uang kembali setengah harga. 25 persen adalah untuk keterlambatan 15–29 menit (jebakan).',
          },
          {
            n: 4,
            answer: ['28', '28 days', 'twenty-eight', 'twenty-eight days'],
            quote: 'You must make your claim within 28 days of the journey.',
            explain: 'Klaim harus dibuat dalam 28 hari setelah perjalanan. Angka 10 adalah lama pemeriksaan klaim, bukan batas waktu klaim.',
          },
          {
            n: 5,
            answer: ['ticket', 'their ticket', 'the ticket', 'your ticket'],
            quote: 'You will need a photo of your ticket',
            explain: 'Penumpang perlu foto tiketnya.',
          },
          {
            n: 6,
            answer: ['card number'],
            quote: 'If you have a season ticket, you should also give your card number.',
            explain: 'Pemegang tiket langganan juga harus memberikan nomor kartunya.',
          },
          {
            n: 7,
            answer: ['voucher', 'a voucher', 'travel voucher'],
            quote: 'as a voucher for future travel',
            explain: 'Selain transfer bank dan donasi, uang bisa diterima sebagai voucher perjalanan. Uang tunai tidak bisa.',
          },
        ],
      },
    ],
  },
}
