/**
 * Set 2, Part 1 — a man registers by phone with a recruitment agency for hotel and catering work in Edinburgh.
 * Spec: docs/plans/ielts-roadmap/04-spec-listening.md
 */
import type { Part } from './types'

export const PART: Part = {
  n: 1,
  context:
    'Seorang pria yang baru pindah ke Edinburgh menelepon agen penyalur kerja untuk mendaftar kerja di hotel dan restoran, lalu petugas menjelaskan beberapa lowongan.',
  speakers: {
    agent: { name: 'Agent', voice: 'f2' },
    daniel: { name: 'Daniel', voice: 'm2' },
  },
  groups: [
    {
      kind: 'gap',
      instruction: 'Complete the notes below.',
      limit: { words: 1, number: true },
      title: 'New candidate — hotel and catering',
      lines: [
        '# Personal details',
        '- Name: Daniel {{1}}',
        '- Able to start work on: {{2}}',
        '# Availability',
        '- Days: Monday to Friday and {{3}}',
        '- Preferred shift: {{4}}',
        '# Experience',
        '- Most recent job: kitchen {{5}} at a hostel in Glasgow',
        '- Reference: hostel manager (Daniel will email her details)',
      ],
      items: [
        {
          n: 1,
          answer: ['Rennick'],
          explain:
            'Petugas mengeja R, E, N, I, C, K, tapi Daniel mengoreksi: ada dua huruf N (double N), jadi R, E, N, N, I, C, K.',
        },
        {
          n: 2,
          answer: ['10 April', 'April 10', '10th April', 'April 10th', '10/4', '10/04', '10 Apr', '10th Apr'],
          explain:
            'Daniel baru kembali ke Edinburgh tanggal 7 April dan sempat mengusulkan tanggal 8, lalu setuju itu terlalu cepat dan memilih 10 April.',
        },
        {
          n: 3,
          answer: ['Saturdays', 'Saturday'],
          explain:
            'Ia bisa bekerja Senin–Jumat dan juga hari Sabtu; hari Minggu ingin ia kosongkan karena main sepak bola.',
        },
        {
          n: 4,
          answer: ['evening', 'evenings'],
          explain:
            'Shift pagi tidak bisa karena bus belum jalan, shift siang "fine", tapi yang ia sukai (I\'d prefer) adalah shift malam (evenings).',
        },
        {
          n: 5,
          answer: ['porter'],
          explain:
            'Petugas mengira ia juru masak (cook); Daniel bilang ia hanya sesekali memasak, jabatan resminya kitchen porter.',
        },
      ],
    },
    {
      kind: 'gap',
      instruction: 'Complete the table below.',
      limit: { words: 1, number: true },
      title: 'Vacancies discussed',
      lines: [
        'Workplace | Job | Pay per hour | Other information',
        'Hotel next to the {{6}} | room attendant | £12.20 | must work every Sunday',
        'Italian restaurant, Old Town | {{7}} | £{{8}} | must wear own black {{9}}',
        'Sports centre café | kitchen assistant | £12.20 | free use of the {{10}}',
      ],
      items: [
        {
          n: 6,
          answer: ['canal'],
          explain:
            'Hotelnya tidak di pusat kota, tapi tepat di samping kanal (right beside the canal); stasiun hanya disebut sebagai jarak 20 menit.',
        },
        {
          n: 7,
          answer: ['waiter', 'waiters'],
          explain:
            'Awalnya petugas bilang mereka mencari commis chef, lalu mengoreksi: posisi itu sudah terisi, sekarang yang dicari waiter.',
        },
        {
          n: 8,
          answer: ['11.90', '£11.90', '11.9'],
          explain:
            'Gaji pokok restoran £11.90 per jam; £12.20 adalah gaji hotel, dan "a couple of pounds" adalah tambahan dari tip.',
        },
        {
          n: 9,
          answer: ['shoes'],
          explain:
            'Kemeja, celemek, dan celana hitam disediakan restoran; yang harus dibawa sendiri hanya sepatu hitam (black shoes).',
        },
        {
          n: 10,
          answer: ['gym'],
          explain:
            'Kolam renang hanya untuk anggota, tetapi staf boleh memakai gym secara gratis.',
        },
      ],
    },
  ],
  script: [
    {
      who: 'narrator',
      text: 'Part 1. You will hear a man phoning a recruitment agency about hotel and catering work. First, you have some time to look at questions 1 to 5.',
    },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 1 to 5.' },
    { who: 'agent', text: 'Good morning, Thistle Staffing, Fiona speaking. How can I help?' },
    {
      who: 'daniel',
      text: "Oh, hi. I saw your advert online for hotel and catering work. I've just moved to Edinburgh, and I'd like to register with you, if that's possible.",
    },
    {
      who: 'agent',
      text: "Of course. We can do the first part over the phone now, and then you'll need to pop into the office with your passport and so on. Can I start with your name?",
    },
    { who: 'daniel', text: "Yes, it's Daniel Rennick." },
    { who: 'agent', text: 'Is that R, E, N, I, C, K?' },
    { who: 'daniel', text: "Nearly. There's a double N in the middle. So it's R, E, N, N, I, C, K.", q: [1] },
    { who: 'agent', text: 'Got it, thanks. And when would you be able to start work?' },
    {
      who: 'daniel',
      text: "Well, I'm going home to see my family next month. I fly back on the seventh of April, so I suppose I could start on the eighth.",
    },
    { who: 'agent', text: "The day after you land? That might be a bit tiring. Most people give themselves a couple of days." },
    { who: 'daniel', text: "Yes, you're probably right. Let's say the tenth of April, then.", q: [2] },
    { who: 'agent', text: 'The tenth. Fine. Now, which days of the week are you available?' },
    {
      who: 'daniel',
      text: "Monday to Friday is no problem at all. And I can do Saturdays as well. I'd rather keep Sundays free, though, if I can. I play for a football team on Sunday mornings.",
      q: [3],
    },
    {
      who: 'agent',
      text: "OK, so weekdays plus Saturdays. Most of the hotels we work with have three shifts. There's an early shift, which starts at six, a day shift, and an evening shift that finishes around midnight. Do you have a preference?",
    },
    {
      who: 'daniel',
      text: "Not the early one, if possible. The buses don't run that early from where I'm living. Days would be fine, but honestly, I'd prefer evenings. I've never really been a morning person.",
      q: [4],
    },
    {
      who: 'agent',
      text: "Evenings. That's good news for us, actually, because they're the hardest shifts to fill. And what have you been doing up to now?",
    },
    { who: 'daniel', text: 'For the last two years I worked at a hostel in Glasgow, in the kitchen.' },
    { who: 'agent', text: 'As a cook?' },
    {
      who: 'daniel',
      text: 'I did a bit of cooking when it was busy at breakfast, but officially I was a kitchen porter. So, washing up, keeping the kitchen clean, putting the deliveries away, that kind of thing.',
      q: [5],
    },
    { who: 'agent', text: 'Kitchen porter, lovely. And would someone there be willing to give you a reference?' },
    {
      who: 'daniel',
      text: "Yes, the manager said she'd be happy to. I'll email you her contact details this afternoon.",
    },
    { who: 'agent', text: "Perfect. That's the main details done." },
    {
      who: 'narrator',
      text: 'Before the conversation continues, you have some time to look at questions 6 to 10.',
    },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen and answer questions 6 to 10.' },
    {
      who: 'agent',
      text: "Now, I've got three vacancies on my screen at the moment that might suit you. The first one's at a hotel. It's not in the city centre. It's right beside the canal, about twenty minutes' walk from the station.",
      q: [6],
    },
    { who: 'daniel', text: 'OK. What kind of job is it?' },
    {
      who: 'agent',
      text: "They need a room attendant, so cleaning and getting the bedrooms ready for guests. The pay's twelve pounds twenty an hour. The only thing is, they want someone who can work every Sunday.",
    },
    { who: 'daniel', text: "Ah. That's a problem for me, then." },
    {
      who: 'agent',
      text: "Don't worry, the second one might be better. It's an Italian restaurant in the Old Town. They were looking for a commis chef. Oh, hang on, no, that one's been filled. Sorry. It's for a waiter now.",
      q: [7],
    },
    { who: 'daniel', text: "I've never done that before, but I'd be happy to learn." },
    {
      who: 'agent',
      text: "They'll train you, don't worry. The basic rate is eleven pounds ninety an hour, so a little lower than the hotel. But the tips are shared between all the staff, and they say that usually adds a couple of pounds an hour.",
      q: [8],
    },
    { who: 'daniel', text: 'Right. And what about clothes? Do I need to buy a uniform?' },
    {
      who: 'agent',
      text: "No, they give you a white shirt and a long apron, and the black trousers as well, actually. The only thing you have to provide yourself is black shoes. Proper ones, not trainers.",
      q: [9],
    },
    { who: 'daniel', text: "That's fine. I've already got a pair." },
    {
      who: 'agent',
      text: "Good. And the last one is at a sports centre on the south side of the city. There's a café there, and they need a kitchen assistant for evenings and weekends.",
    },
    { who: 'daniel', text: 'Evenings would really suit me.' },
    {
      who: 'agent',
      text: "The pay's the same as the hotel. And there's a nice extra. You can't use the swimming pool, unfortunately, because that's for members only, but staff can use the gym for free whenever they're not working.",
      q: [10],
    },
    {
      who: 'daniel',
      text: "Oh, that's tempting. Actually, could you put me forward for both the restaurant and the sports centre?",
    },
    {
      who: 'agent',
      text: "Of course. I'll send them your details today, and once you've been in with your documents, we can arrange the interviews.",
    },
    { who: 'daniel', text: 'Brilliant. Thanks very much for your help.' },
    {
      who: 'narrator',
      text: 'That is the end of Part 1. You now have some time to check your answers.',
    },
    { pause: 10 },
  ],
}
