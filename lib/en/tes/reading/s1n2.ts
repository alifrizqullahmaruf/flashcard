import type { Section } from './types'

export const SECTION: Section = {
  n: 2,
  context: 'Dua teks kerja: panduan untuk karyawan baru di sebuah gudang distribusi, lalu kebijakan cuti tahunan dan cuti sakit perusahaan yang sama.',
  blocks: [
    {
      passage: {
        title: 'Starting work at Harbour Distribution',
        subtitle: 'A guide for new warehouse staff',
        paragraphs: [
          {
            label: 'A',
            text: 'Welcome to Harbour Distribution. On your first morning, please report to the main reception at 8 am, not to the warehouse itself. A member of the HR team will collect you, check your identity documents and take a photograph for your staff pass. Your pass opens the staff entrance and must be worn where it can be seen at all times.',
          },
          {
            label: 'B',
            text: 'Your first week is spent with an experienced colleague, known as a buddy, rather than working alone. Your buddy will show you how orders are picked, packed and loaded, and will answer any questions you have. At the end of the week, your supervisor will meet you both to decide whether you are ready to work independently.',
          },
          {
            label: 'C',
            text: 'Before you can enter the loading area, you must complete a half-day health and safety course. This covers safe lifting, the use of hand trucks and what to do if the fire alarm sounds. Steel-toe boots and a high-visibility vest are compulsory in the warehouse. The company provides the vest, but staff are expected to buy their own boots and can claim back up to £40 of the cost.',
          },
          {
            label: 'D',
            text: 'The warehouse operates around the clock, so most staff work shifts. Early shifts run from 6 am to 2 pm and late shifts from 2 pm to 10 pm. A small team also works nights, which are paid at a higher rate. Shift patterns are published on the staff noticeboard two weeks in advance, and swaps with colleagues must be approved by a supervisor.',
          },
          {
            label: 'E',
            text: 'Many staff travel to work by bicycle, and secure bike storage is available beside the staff entrance. There is also a free car park, although spaces fill up quickly before the early shift. A minibus runs between the town centre and the warehouse at the start and end of each shift, and there is no charge for using it.',
          },
          {
            label: 'F',
            text: 'Every new employee has a three-month probation period. During this time, you will have two short reviews with your supervisor to discuss your progress. If there are any concerns about your timekeeping or performance, they will be raised at these meetings, so that you have a fair chance to improve before your contract is confirmed.',
          },
        ],
      },
      groups: [
        {
          kind: 'headings',
          instruction: 'The text has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.',
          headings: [
            'Learning the job alongside someone else',
            'Getting to and from the site',
            'Protective clothing and safety training',
            'Arrangements for your first day',
            'How your early performance is assessed',
            'Working hours and changing them',
            'Rates of pay for different jobs',
            'Opportunities for promotion',
          ],
          items: [
            {
              n: 15,
              text: 'Paragraph A',
              answer: 'iv',
              explain: 'Paragraf A menjelaskan apa yang terjadi di pagi pertama: lapor ke resepsionis, cek dokumen, foto untuk kartu staf.',
              quote: 'On your first morning, please report to the main reception at 8 am',
            },
            {
              n: 16,
              text: 'Paragraph B',
              answer: 'i',
              explain: 'Minggu pertama bekerja bersama rekan berpengalaman (buddy) yang mengajarkan pekerjaan.',
              quote: 'Your first week is spent with an experienced colleague, known as a buddy, rather than working alone',
            },
            {
              n: 17,
              text: 'Paragraph C',
              answer: 'iii',
              explain: 'Paragraf C tentang kursus keselamatan dan pakaian pelindung wajib (sepatu bersteel-toe, rompi). Uang £40 hanya detail, bukan ide utama, jadi bukan judul vii.',
              quote: 'Steel-toe boots and a high-visibility vest are compulsory in the warehouse',
            },
            {
              n: 18,
              text: 'Paragraph D',
              answer: 'vi',
              explain: 'Paragraf D tentang jam shift dan cara menukar shift. Bayaran malam lebih tinggi hanya satu detail, jadi judul vii (tarif gaji) adalah pengecoh.',
              quote: 'Shift patterns are published on the staff noticeboard two weeks in advance, and swaps with colleagues must be approved by a supervisor',
            },
            {
              n: 19,
              text: 'Paragraph E',
              answer: 'ii',
              explain: 'Paragraf E membahas cara datang ke tempat kerja: sepeda, parkir mobil, dan minibus gratis.',
              quote: 'A minibus runs between the town centre and the warehouse at the start and end of each shift',
            },
            {
              n: 20,
              text: 'Paragraph F',
              answer: 'v',
              explain: 'Paragraf F tentang masa percobaan tiga bulan dan review kinerja dengan supervisor. Tidak ada yang tentang naik jabatan (viii).',
              quote: 'you will have two short reviews with your supervisor to discuss your progress',
            },
          ],
        },
      ],
    },
    {
      passage: {
        title: 'Holidays and sickness absence',
        subtitle: 'Harbour Distribution staff policy',
        paragraphs: [
          {
            text: 'Full-time staff are entitled to 28 days of paid holiday a year, including bank holidays. Part-time staff receive the same entitlement in proportion to the hours they work. The holiday year runs from 1 January to 31 December, and up to five unused days may be carried over into the following year. Any other unused days are lost.',
          },
          {
            text: 'Holiday requests should be made through the staff app at least four weeks before the start of the leave. Requests are approved in the order in which they are received. Because the warehouse is especially busy in the run-up to Christmas, no holiday can be taken between 1 November and 24 December, except in an emergency.',
          },
          {
            text: 'If you are too ill to come to work, you must phone your supervisor at least one hour before your shift is due to start. Sending a text message or an email is not acceptable. You should then call again each day that you are absent, unless you have agreed something different with your supervisor.',
          },
          {
            text: 'For absences of up to seven days, you can complete a self-certification form on the staff app when you return. If you are off sick for more than seven days, you will need a fit note from your doctor. On your first day back, your supervisor will hold a short return-to-work meeting with you to check that you are well enough to do your job.',
          },
          {
            text: 'Staff who have worked for the company for at least six months receive full pay for up to ten days of sickness in any year. After that, or for newer staff, Statutory Sick Pay is paid instead.',
          },
        ],
      },
      groups: [
        {
          kind: 'multi',
          instruction: 'Choose TWO letters, A–E.',
          n: [21, 22],
          text: 'Which TWO of the following are true about holidays at Harbour Distribution?',
          options: [
            'Part-time staff have the same number of days as full-time staff.',
            'Some holiday that is not used can be taken the next year.',
            'Holidays are approved according to how long staff have worked there.',
            'Staff cannot normally take holiday in the weeks before Christmas.',
            'Bank holidays are given in addition to the 28 days.',
          ],
          answer: ['B', 'D'],
          explain: 'B benar: maksimal lima hari yang tidak terpakai boleh dibawa ke tahun berikutnya. D benar: tidak boleh cuti antara 1 November dan 24 Desember kecuali darurat. A salah (dihitung sebanding jam kerja), C salah (disetujui menurut urutan masuk), E salah (28 hari sudah termasuk hari libur nasional).',
          quotes: [
            'up to five unused days may be carried over into the following year',
            'no holiday can be taken between 1 November and 24 December, except in an emergency',
          ],
        },
        {
          kind: 'gap',
          instruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the text for each answer.',
          limit: { words: 3, number: true },
          lines: [
            'What should staff use to send a holiday request? {{23}}',
            'What is the minimum notice needed for a holiday request? {{24}}',
            'What must staff do if they are too ill to come to work? {{25}}',
            'What document is needed for sickness of more than a week? {{26}}',
            'What does the supervisor hold when a sick employee comes back? {{27}}',
          ],
          items: [
            {
              n: 23,
              answer: ['staff app', 'the staff app'],
              explain: 'Permintaan cuti dibuat lewat aplikasi staf (staff app).',
              quote: 'Holiday requests should be made through the staff app',
            },
            {
              n: 24,
              answer: ['four weeks', '4 weeks', 'at least 4 weeks'],
              explain: 'Permintaan cuti diajukan paling lambat empat minggu sebelum cuti dimulai.',
              quote: 'at least four weeks before the start of the leave',
            },
            {
              n: 25,
              answer: ['phone your supervisor', 'phone supervisor', 'phone'],
              explain: 'Karyawan wajib menelepon supervisor (phone your supervisor) paling lambat satu jam sebelum shift; SMS atau email tidak diterima.',
              quote: 'you must phone your supervisor at least one hour before your shift is due to start',
            },
            {
              n: 26,
              answer: ['fit note', 'a fit note'],
              explain: 'Untuk sakit lebih dari tujuh hari diperlukan surat keterangan dokter (fit note). Formulir self-certification hanya untuk sampai tujuh hari.',
              quote: 'If you are off sick for more than seven days, you will need a fit note from your doctor',
            },
            {
              n: 27,
              answer: ['return-to-work meeting', 'short return-to-work meeting', 'a return-to-work meeting'],
              explain: 'Di hari pertama kembali, supervisor mengadakan rapat singkat kembali bekerja (return-to-work meeting). Kata dengan tanda hubung dihitung satu kata.',
              quote: 'your supervisor will hold a short return-to-work meeting with you',
            },
          ],
        },
      ],
    },
  ],
}
