import type { Drill } from '../types'

export const DRILL: Drill = {
  id: 'headings',
  title: 'Menjodohkan judul paragraf',
  tips: [
    'Judul harus cocok dengan ide utama SELURUH paragraf, bukan hanya satu detail di dalamnya.',
    'Baca kalimat pertama dan terakhir paragraf dulu; ide utama sering ada di sana.',
    'Jebakan umum: judul yang memakai kata yang sama dengan satu kalimat di paragraf, padahal paragraf itu membahas hal lain.',
    'Ada lebih banyak judul daripada paragraf, dan setiap judul hanya dipakai sekali. Coret judul yang sudah kamu pakai.',
  ],
  block: {
    passage: {
      title: 'Welcome to Greenway Supermarket',
      subtitle: 'Information for new staff',
      paragraphs: [
        {
          label: 'A',
          text: 'All staff receive two green shirts and a name badge on their first day. You need to bring your own black trousers and comfortable black shoes. For safety reasons, jewellery such as long earrings or bracelets should not be worn on the shop floor, and long hair must be tied back.',
        },
        {
          label: 'B',
          text: 'If your shift lasts more than six hours, you will have a thirty-minute break, which is unpaid. Shorter shifts include a paid fifteen-minute break. Please agree the time of your break with your team leader so that the tills are never left empty. You can use the staff room upstairs, where there is a fridge and a microwave.',
        },
        {
          label: 'C',
          text: 'During the first week, you will work next to an experienced colleague, who will show you how the tills and the stock system work. On your third day, you will also complete a short online course about food safety. At the end of the week, your manager will meet you to check how things are going.',
        },
        {
          label: 'D',
          text: 'Every full-time employee has 28 days of holiday a year. To take a day off, fill in the form on the staff app at least four weeks before. Requests for December are difficult to accept because it is our busiest month, so please plan early.',
        },
        {
          label: 'E',
          text: 'After your first month, you will get a staff card which gives you ten per cent off most items in the store. The discount rises to fifteen per cent on Fridays. It cannot be used for alcohol, newspapers or gift cards.',
        },
      ],
    },
    groups: [
      {
        kind: 'headings',
        instruction: 'The text has five paragraphs, A–E. Choose the correct heading for each paragraph from the list of headings below.',
        headings: [
          'What to wear at work',
          'How to ask for time off',
          'Getting paid on time',
          'Your first days in the job',
          'Saving money as an employee',
          'When you can rest during a shift',
          'Dealing with difficult customers',
        ],
        items: [
          {
            n: 1,
            text: 'Paragraph A',
            answer: 'i',
            quote: 'All staff receive two green shirts and a name badge on their first day.',
            explain: 'Seluruh paragraf A membahas pakaian kerja: kemeja, celana, sepatu, perhiasan dan rambut. Kata "first day" hanya detail, jadi judulnya i, bukan iv.',
          },
          {
            n: 2,
            text: 'Paragraph B',
            answer: 'vi',
            quote: 'If your shift lasts more than six hours, you will have a thirty-minute break',
            explain: 'Paragraf B membahas waktu istirahat saat shift. Kata "paid" dan "unpaid" muncul, tapi paragraf ini bukan tentang gaji, jadi judul iii adalah jebakan.',
          },
          {
            n: 3,
            text: 'Paragraph C',
            answer: 'iv',
            quote: 'During the first week, you will work next to an experienced colleague',
            explain: 'Paragraf C menjelaskan apa yang terjadi di minggu pertama: belajar bersama rekan, kursus online, dan pertemuan dengan manajer. Jadi judul iv.',
          },
          {
            n: 4,
            text: 'Paragraph D',
            answer: 'ii',
            quote: 'To take a day off, fill in the form on the staff app at least four weeks before.',
            explain: 'Paragraf D menjelaskan jatah libur dan cara mengajukan hari libur lewat aplikasi. "time off" = libur, jadi judul ii.',
          },
          {
            n: 5,
            text: 'Paragraph E',
            answer: 'v',
            quote: 'you will get a staff card which gives you ten per cent off most items in the store',
            explain: 'Paragraf E membahas diskon karyawan, yaitu cara berhemat saat belanja di toko itu. Jadi judul v.',
          },
        ],
      },
    ],
  },
}
