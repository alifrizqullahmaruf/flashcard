import type { Drill } from '../types'

export const DRILL: Drill = {
  id: 'match',
  title: 'Menjodohkan fitur (orang/tempat)',
  tips: [
    'Cari dulu letak setiap nama di teks dan tandai. Biasanya nama mudah ditemukan karena huruf besar.',
    'Baca bagian di sekitar nama itu, lalu cocokkan dengan pernyataan yang memakai kata lain (parafrase).',
    'Jawaban tidak berurutan. Satu orang bisa dipakai lebih dari sekali jika instruksi mengizinkan.',
    'Hati-hati jika dua orang melakukan hal yang mirip; cek detail kecil seperti waktu atau siapa yang dihubungi.',
  ],
  block: {
    passage: {
      title: 'Elm Park Clean-Up Day',
      subtitle: 'Saturday 12 April, 9.00–13.00',
      paragraphs: [
        {
          text: 'Every spring, residents of Elm Park meet to clean the streets and the park. This year, five volunteers are organising different parts of the day. If you would like to help, please contact the right person below.',
        },
        {
          heading: 'Sarah Okafor',
          text: 'Sarah is in charge of the equipment. She will hand out gloves, rubbish bags and litter pickers at the park gate from 8.45. Please return everything to her before you go home.',
        },
        {
          heading: 'Tom Reid',
          text: 'Tom works for the local council and has arranged for a lorry to collect the full bags at one o’clock. He is also the person to tell if you find anything dangerous, such as broken glass or needles. Do not touch these yourself.',
        },
        {
          heading: 'Priya Shah',
          text: 'Priya organises the children’s activities. Children aged six and over can join her team to paint the old benches by the pond. Parents must stay with children under ten.',
        },
        {
          heading: 'Mark Evans',
          text: 'Mark runs the café tent. Tea, coffee and sandwiches will be free for all volunteers, thanks to a local bakery. If you can bring a cake, please let him know by Thursday.',
        },
        {
          heading: 'Helen Brook',
          text: 'Helen is collecting names. Anyone who wants to take part should send her a message by Wednesday, so that she knows how many groups to plan. On the day, she will also take photos for the community newsletter.',
        },
      ],
    },
    groups: [
      {
        kind: 'match',
        instruction: 'Look at the following statements and the list of people below. Match each statement with the correct person, A–E. You may use any letter more than once.',
        prompt: 'List of people',
        options: ['Sarah Okafor', 'Tom Reid', 'Priya Shah', 'Mark Evans', 'Helen Brook'],
        items: [
          {
            n: 1,
            text: 'will give volunteers the tools they need',
            answer: 'A',
            quote: 'She will hand out gloves, rubbish bags and litter pickers at the park gate from 8.45.',
            explain: 'Sarah membagikan sarung tangan, kantong sampah dan penjepit sampah, yaitu peralatan untuk relawan.',
          },
          {
            n: 2,
            text: 'should be told about objects that are not safe',
            answer: 'B',
            quote: 'He is also the person to tell if you find anything dangerous',
            explain: 'Tom adalah orang yang harus diberi tahu jika menemukan benda berbahaya seperti pecahan kaca.',
          },
          {
            n: 3,
            text: 'wants to know if you are going to bake something',
            answer: 'D',
            quote: 'If you can bring a cake, please let him know by Thursday.',
            explain: 'Mark meminta kabar sebelum Kamis jika kamu bisa membawa kue. Toko roti hanya menyediakan sandwich, bukan orang yang dihubungi.',
          },
          {
            n: 4,
            text: 'will take pictures of the event',
            answer: 'E',
            quote: 'she will also take photos for the community newsletter',
            explain: 'Helen akan memotret untuk buletin warga.',
          },
          {
            n: 5,
            text: 'leads a job that young people can do',
            answer: 'C',
            quote: 'Children aged six and over can join her team to paint the old benches by the pond.',
            explain: 'Priya memimpin tim anak-anak yang mengecat bangku tua.',
          },
          {
            n: 6,
            text: 'has organised a vehicle to take the rubbish away',
            answer: 'B',
            quote: 'has arranged for a lorry to collect the full bags at one o’clock',
            explain: 'Tom mengatur truk (lorry) untuk mengambil kantong sampah yang penuh. Sarah hanya membagikan kantong kosong.',
          },
        ],
      },
    ],
  },
}
