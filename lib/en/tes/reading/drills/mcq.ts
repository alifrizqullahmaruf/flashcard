import type { Drill } from '../types'

export const DRILL: Drill = {
  id: 'mcq',
  title: 'Pilihan ganda',
  tips: [
    'Baca pertanyaannya dulu dan cari bagian teks yang membahasnya, baru baca keempat pilihan.',
    'Pilihan yang salah sering memakai kata dari teks, tapi tidak menjawab pertanyaan. Jangan memilih hanya karena katanya sama.',
    'Coret pilihan yang jelas salah, lalu bandingkan sisa pilihan dengan kalimat di teks.',
    'Perhatikan kata kecil seperti "not", "only", "must", "would be useful": artinya sangat berbeda.',
  ],
  block: {
    passage: {
      title: 'Part-time Warehouse Assistant',
      subtitle: 'Bright Box Deliveries, Leeds',
      paragraphs: [
        {
          text: 'Bright Box Deliveries is looking for a part-time warehouse assistant to join our team in Leeds. The job is 20 hours a week, mainly in the evenings from 5 pm to 9 pm, Monday to Friday. Some Saturday work may be needed before Christmas.',
        },
        {
          text: 'Your main tasks will be to pick items from the shelves, pack them carefully and put labels on the boxes. You will not need to drive, but you will need to lift boxes of up to 15 kilos, so you should be reasonably fit.',
        },
        {
          text: 'No experience is necessary, because full training will be given. However, you must be able to read English well, as all orders appear in English on a hand-held scanner. A forklift licence would be useful but is not required.',
        },
        {
          text: 'The pay is £12.50 an hour, rising to £13 after six months. Staff also get free parking, a hot drink machine and a discount at our partner gym. There is a bus stop directly outside the warehouse, so it is easy to get here without a car.',
        },
        {
          text: 'To apply, please fill in the form on our website and attach a short CV. We do not accept applications by phone. Interviews will take place in the week starting 10 November.',
        },
      ],
    },
    groups: [
      {
        kind: 'mcq',
        instruction: 'Choose the correct letter, A, B, C or D.',
        items: [
          {
            n: 1,
            text: 'When will most of the work take place?',
            options: ['early in the morning', 'on weekday evenings', 'on Saturdays', 'in the afternoons'],
            answer: 'B',
            quote: 'mainly in the evenings from 5 pm to 9 pm, Monday to Friday',
            explain: 'Kerjanya terutama malam hari, Senin sampai Jumat. Sabtu hanya mungkin sebelum Natal, jadi C salah.',
          },
          {
            n: 2,
            text: 'People who apply for the job must be able to',
            options: ['drive a van.', 'carry heavy items.', 'use a forklift.', 'work full time.'],
            answer: 'B',
            quote: 'you will need to lift boxes of up to 15 kilos',
            explain: 'Pekerja harus bisa mengangkat kotak sampai 15 kilo. Menyetir tidak perlu, dan lisensi forklift hanya "berguna", tidak wajib.',
          },
          {
            n: 3,
            text: 'Why is it important to read English well?',
            options: ['to write daily reports', 'to talk to customers', 'to understand orders on a device', 'to pass a training test'],
            answer: 'C',
            quote: 'as all orders appear in English on a hand-held scanner',
            explain: 'Semua pesanan muncul dalam bahasa Inggris di scanner genggam (sebuah alat). Pelatihan disebut, tapi tidak ada tes.',
          },
          {
            n: 4,
            text: 'After six months, staff will',
            options: ['earn more for each hour.', 'get free gym membership.', 'be offered more hours.', 'become team leaders.'],
            answer: 'A',
            quote: 'The pay is £12.50 an hour, rising to £13 after six months.',
            explain: 'Upah per jam naik dari £12.50 menjadi £13 setelah enam bulan. Gym hanya diskon, bukan gratis.',
          },
          {
            n: 5,
            text: 'How should people apply for the job?',
            options: ['by calling the warehouse', 'by visiting in person', 'by sending a letter', 'by using a website'],
            answer: 'D',
            quote: 'please fill in the form on our website and attach a short CV',
            explain: 'Lamaran dikirim lewat formulir di situs web. Lamaran lewat telepon tidak diterima.',
          },
        ],
      },
    ],
  },
}
