import type { Drill } from '../types'

export const DRILL: Drill = {
  id: 'para',
  title: 'Mencari informasi di paragraf',
  tips: [
    'Soal tidak memakai kata yang sama dengan teks. Cari makna yang sama, mis. "punishment" bisa berarti "will not be able to book".',
    'Garis bawahi kata kunci di soal (siapa, berapa, di mana, apa yang terjadi), lalu pindai paragraf untuk ide itu.',
    'Jawaban tidak berurutan, dan satu paragraf boleh dipakai lebih dari sekali.',
    'Informasi yang dicari sering hanya satu kalimat kecil, bukan ide utama paragraf.',
  ],
  block: {
    passage: {
      title: 'Hillside Library Study Rooms',
      subtitle: 'How to book and use our rooms',
      paragraphs: [
        {
          label: 'A',
          text: 'Hillside Library has four study rooms on the second floor. They are quiet spaces for people who need to concentrate, for example students preparing for exams or people working from home. Each room has a large table, six chairs, free wifi and a screen that you can connect to a laptop.',
        },
        {
          label: 'B',
          text: 'Rooms can be booked for a maximum of three hours a day. You can book at the information desk or by phone, but not by email. Library members do not pay anything. Non-members pay £5 per hour, and the room must be paid for when you book it.',
        },
        {
          label: 'C',
          text: 'Please do not bring hot food into the study rooms. Drinks are allowed only in bottles or cups with a lid. Phone calls should be made outside in the corridor, and the volume of any videos must be kept low because the walls are thin.',
        },
        {
          label: 'D',
          text: 'If you are more than twenty minutes late, the room may be given to someone else. If you cannot come, please cancel at least one day before. People who miss three bookings without cancelling will not be able to book a room for a month.',
        },
        {
          label: 'E',
          text: 'Headphones, extension cables and whiteboard pens can be borrowed from the information desk. You will need to leave a library card or another form of ID while you use them. Printers are on the ground floor, next to the children’s section.',
        },
      ],
    },
    groups: [
      {
        kind: 'para',
        instruction: 'The text has five paragraphs, A–E. Which paragraph contains the following information? Write the correct letter, A–E. You may use any letter more than once.',
        items: [
          {
            n: 1,
            text: 'a list of what you will find in each room',
            answer: 'A',
            quote: 'Each room has a large table, six chairs, free wifi and a screen',
            explain: 'Paragraf A menyebut isi setiap ruangan: meja, kursi, wifi dan layar.',
          },
          {
            n: 2,
            text: 'what may happen if you arrive late',
            answer: 'D',
            quote: 'If you are more than twenty minutes late, the room may be given to someone else.',
            explain: 'Paragraf D bilang jika terlambat lebih dari dua puluh menit, ruangan bisa diberikan ke orang lain.',
          },
          {
            n: 3,
            text: 'the cost for people who do not belong to the library',
            answer: 'B',
            quote: 'Non-members pay £5 per hour',
            explain: '"People who do not belong to the library" = non-members. Harganya ada di paragraf B.',
          },
          {
            n: 4,
            text: 'where you should go to speak on the phone',
            answer: 'C',
            quote: 'Phone calls should be made outside in the corridor',
            explain: 'Paragraf C bilang telepon harus dilakukan di luar, di koridor.',
          },
          {
            n: 5,
            text: 'something you must give staff while you borrow equipment',
            answer: 'E',
            quote: 'You will need to leave a library card or another form of ID while you use them.',
            explain: 'Paragraf E: saat meminjam headphone atau kabel, kamu harus meninggalkan kartu perpustakaan atau identitas lain.',
          },
          {
            n: 6,
            text: 'a punishment for people who do not turn up',
            answer: 'D',
            quote: 'People who miss three bookings without cancelling will not be able to book a room for a month.',
            explain: 'Hukumannya: tidak boleh memesan ruangan selama sebulan. Ini juga di paragraf D, jadi huruf D dipakai dua kali.',
          },
          {
            n: 7,
            text: 'a way of booking that is not possible',
            answer: 'B',
            quote: 'You can book at the information desk or by phone, but not by email.',
            explain: 'Paragraf B bilang pemesanan tidak bisa lewat email. Paragraf C membahas telepon juga, tapi untuk menelepon, bukan memesan.',
          },
        ],
      },
    ],
  },
}
