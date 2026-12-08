import type { Section } from './types'

export const SECTION: Section = {
  n: 2,
  context: 'Dua teks kerja: daftar kursus pelatihan untuk staf panti wreda, dan panduan bekerja dengan aman di luar ruangan saat cuaca panas.',
  blocks: [
    {
      passage: {
        title: 'Training courses for care-home staff',
        subtitle: 'Oakfield Care Homes · March to June',
        paragraphs: [
          {
            text: 'All staff are encouraged to take part in training. The following courses will run between March and June. Places are limited, so please speak to your manager before signing up. If you are unsure which course is right for you, the training coordinator will be happy to advise.',
          },
          {
            label: 'A',
            heading: 'Moving and handling',
            text: 'This one-day course teaches safe ways to help residents get out of bed, sit down in a chair or walk short distances. It is compulsory for all new care assistants and must be repeated every year. Sessions take place at our main home in Bristol, and travel costs are paid by the company.',
          },
          {
            label: 'B',
            heading: 'Dementia awareness',
            text: 'Over four evening sessions, participants learn how memory loss affects daily life and how to communicate calmly with residents who are confused or upset. Sessions run from 6 pm to 8 pm at the community centre opposite our main home. The course is open to all staff, including kitchen and cleaning teams, and those who complete it receive a certificate recognised across the care sector.',
          },
          {
            label: 'C',
            heading: 'Basic first aid',
            text: 'Led by a qualified paramedic, this half-day course covers what to do if a resident falls, chokes or becomes unconscious. Numbers are kept small, with a maximum of eight people per group, so that everyone has time to practise on the training dummies.',
          },
          {
            label: 'D',
            heading: 'Food safety',
            text: 'Anyone who prepares or serves meals must hold a food safety certificate. This course is completed online at your own pace and takes around three hours. You can do it at home, and you will be paid for the time it takes.',
          },
          {
            label: 'E',
            heading: 'Leading a team',
            text: 'Designed for senior care assistants who would like to become team leaders, this course runs one day a month for six months. Participants are given a mentor from the management team and complete a small project in their own home, such as improving the way information is passed on between shifts.',
          },
        ],
      },
      groups: [
        {
          kind: 'match',
          instruction:
            'Look at the following statements and the list of courses below. Match each statement with the correct course, A–E. You may use any letter more than once.',
          prompt: 'List of courses',
          options: ['Moving and handling', 'Dementia awareness', 'Basic first aid', 'Food safety', 'Leading a team'],
          items: [
            {
              n: 15,
              text: 'Staff who handle food are required to complete this course.',
              answer: 'D',
              quote: 'Anyone who prepares or serves meals must hold a food safety certificate.',
              explain: '"Handle food" = "prepares or serves meals". Sertifikat keamanan pangan wajib dimiliki, jadi kursusnya Food safety (D).',
            },
            {
              n: 16,
              text: 'Employees who do not provide personal care to residents can also attend.',
              answer: 'B',
              quote: 'The course is open to all staff, including kitchen and cleaning teams',
              explain: 'Tim dapur dan kebersihan tidak merawat penghuni secara langsung, dan kursus Dementia awareness (B) terbuka untuk mereka.',
            },
            {
              n: 17,
              text: 'Staff have to take this course again every twelve months.',
              answer: 'A',
              quote: 'must be repeated every year',
              explain: '"Every twelve months" = "every year". Hanya kursus Moving and handling (A) yang harus diulang tiap tahun.',
            },
            {
              n: 18,
              text: 'Each participant receives individual support from a more senior colleague.',
              answer: 'E',
              quote: 'Participants are given a mentor from the management team',
              explain: 'Peserta Leading a team (E) mendapat mentor dari tim manajemen, yaitu rekan yang lebih senior.',
            },
            {
              n: 19,
              text: 'The number of people in each group is limited.',
              answer: 'C',
              quote: 'with a maximum of eight people per group',
              explain: 'First aid (C) dibatasi maksimal delapan orang per kelompok. Pengecoh: di awal teks disebut "places are limited", tapi itu berlaku untuk semua kursus, bukan ukuran kelompok.',
            },
            {
              n: 20,
              text: 'Staff are paid for the time they spend studying at home.',
              answer: 'D',
              quote: 'You can do it at home, and you will be paid for the time it takes.',
              explain: 'Kursus Food safety (D) dikerjakan online di rumah dan waktunya dibayar. Pengecoh A: perusahaan hanya membayar ongkos perjalanan, bukan waktu belajar di rumah.',
            },
          ],
        },
      ],
    },
    {
      passage: {
        title: 'Working safely in hot weather',
        subtitle: 'Guidance for outdoor workers and their employers',
        paragraphs: [
          {
            label: 'A',
            text: 'Most people enjoy a spell of warm, sunny weather, but for those who work outdoors, high temperatures can be a serious risk. Every summer, builders, gardeners and delivery drivers are taken ill because their bodies cannot cool down quickly enough. Older workers and those with existing health conditions are at even greater risk.',
          },
          {
            label: 'B',
            text: 'The first signs of heat exhaustion are often easy to miss. A worker may feel tired, dizzy or sick, or develop a headache. Heavy sweating and a fast heartbeat are also common. Anyone with these symptoms should stop work immediately, move to a cool place and drink water.',
          },
          {
            label: 'C',
            text: 'Employers should plan the working day around the weather. Where possible, heavy physical tasks should be done early in the morning, when it is cooler, and lighter jobs saved for the afternoon. On very hot days, it may be sensible to shorten shifts or to start and finish earlier than usual. Breaks should also be longer and more frequent during the hottest part of the day.',
          },
          {
            label: 'D',
            text: 'Drinking enough is essential. Workers should not wait until they feel thirsty, as thirst is a late sign that the body is already short of fluid. A good rule is to drink a cup of water every fifteen to twenty minutes. Fizzy drinks and coffee are not good substitutes.',
          },
          {
            label: 'E',
            text: 'Clothing also makes a difference. Light-coloured, loose clothes allow air to move around the body and reflect the sun. However, protective equipment such as helmets and safety boots must still be worn, so employers should look for lighter versions designed for hot conditions.',
          },
          {
            label: 'F',
            text: 'Rest areas are often forgotten. A simple shelter with seating, away from machinery, gives workers somewhere to recover during breaks. Where no building is available, portable covers can provide shade. On large sites, these areas should be close enough that nobody has to walk for more than a few minutes to reach one.',
          },
          {
            label: 'G',
            text: 'Finally, workers should look out for one another. People suffering from heat illness are sometimes confused and may not realise how unwell they are. Teams that agree to check on each other regularly are much more likely to notice problems early and get help in time.',
          },
        ],
      },
      groups: [
        {
          kind: 'headings',
          instruction: 'The text has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below.',
          headings: [
            'Choosing suitable things to wear',
            'Legal penalties for employers who ignore the rules',
            'Recognising early warning signs',
            'Providing places to recover',
            'Why outdoor workers face a particular danger',
            'Keeping the body supplied with liquid',
            'The value of keeping an eye on colleagues',
            'The best drinks to choose in summer',
            'Adjusting the timing of work',
          ],
          items: [
            {
              n: 21,
              text: 'Paragraph A',
              answer: 'v',
              quote: 'for those who work outdoors, high temperatures can be a serious risk',
              explain: 'Paragraf A menjelaskan kenapa suhu tinggi berbahaya khusus bagi pekerja luar ruangan.',
            },
            {
              n: 22,
              text: 'Paragraph B',
              answer: 'iii',
              quote: 'The first signs of heat exhaustion are often easy to miss.',
              explain: 'Paragraf B membahas gejala awal (pusing, mual, sakit kepala), yaitu tanda peringatan dini.',
            },
            {
              n: 23,
              text: 'Paragraph C',
              answer: 'ix',
              quote: 'Employers should plan the working day around the weather.',
              explain: 'Paragraf C tentang mengatur jam dan urutan pekerjaan (pekerjaan berat di pagi hari, shift lebih pendek).',
            },
            {
              n: 24,
              text: 'Paragraph D',
              answer: 'vi',
              quote: 'Drinking enough is essential. Workers should not wait until they feel thirsty',
              explain: 'Ide utama paragraf D adalah cukup minum air. Pengecoh viii: minuman bersoda dan kopi hanya disebut sebagai detail, bukan ide utama.',
            },
            {
              n: 25,
              text: 'Paragraph E',
              answer: 'i',
              quote: 'Light-coloured, loose clothes allow air to move around the body and reflect the sun.',
              explain: 'Paragraf E membahas pakaian dan perlengkapan pelindung yang cocok untuk cuaca panas.',
            },
            {
              n: 26,
              text: 'Paragraph F',
              answer: 'iv',
              quote: 'A simple shelter with seating, away from machinery, gives workers somewhere to recover during breaks.',
              explain: 'Paragraf F tentang menyediakan tempat berteduh dan beristirahat untuk memulihkan diri.',
            },
            {
              n: 27,
              text: 'Paragraph G',
              answer: 'vii',
              quote: 'Teams that agree to check on each other regularly are much more likely to notice problems early',
              explain: 'Paragraf G menekankan pentingnya saling memperhatikan rekan kerja. Tidak ada paragraf tentang sanksi hukum (ii).',
            },
          ],
        },
      ],
    },
  ],
}
