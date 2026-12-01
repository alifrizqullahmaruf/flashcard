/**
 * Set 2, Part 3 — two evening-course students (business administration) plan a survey
 * about how staff at local companies commute; their tutor joins briefly. Written for Klar English.
 */
import type { Part } from './types'

export const PART: Part = {
  n: 3,
  context:
    'Dua peserta kursus malam administrasi bisnis, Hannah dan Tomasz, merencanakan proyek survei tentang cara karyawan perusahaan lokal berangkat kerja; tutor mereka ikut bergabung sebentar.',
  speakers: {
    hannah: { name: 'Hannah', voice: 'f2' },
    tomasz: { name: 'Tomasz', voice: 'm2' },
    tutor: { name: 'Tutor', voice: 'm1' },
  },
  groups: [
    {
      kind: 'mcq',
      instruction: 'Choose the correct letter, A, B or C.',
      items: [
        {
          n: 21,
          text: 'Why did the students choose commuting as the subject of their project?',
          options: [
            'It was suggested by a manager at Hannah’s workplace.',
            'It follows on from a unit they studied earlier on the course.',
            'It appeared on a list of topics from their department.',
          ],
          answer: 'B',
          explain:
            'Hannah bilang alasannya berawal dari unit semester lalu tentang merawat karyawan, dan Tomasz setuju menulis bahwa proyek ini "builds on that unit". Topik itu memang ada di daftar (C) dan manajer Hannah pernah menyinggungnya (A), tetapi keduanya ditolak sebagai alasan.',
        },
        {
          n: 22,
          text: 'Which companies will they include in the survey?',
          options: [
            'only firms on the business park',
            'firms both in and outside the town centre',
            'only firms with over a hundred employees',
          ],
          answer: 'B',
          explain:
            'Tomasz awalnya ingin fokus ke business park saja, tetapi Hannah keberatan karena hampir semua orang di sana menyetir; mereka sepakat "a balance of the two" (pusat kota dan pinggiran). Ukuran perusahaan dianggap tidak penting.',
        },
        {
          n: 23,
          text: 'The tutor advises the students to',
          options: [
            'reduce the number of questions.',
            'get permission from each company first.',
            'try out the questionnaire on their classmates.',
          ],
          answer: 'B',
          explain:
            'Tutor menekankan agar orang senior di tiap perusahaan memberi izin ("given you the go-ahead") sebelum formulir dikirim. Lima belas pertanyaan katanya tidak masalah, dan uji coba ke teman sekelas katanya tidak perlu.',
        },
      ],
    },
    {
      kind: 'match',
      instruction:
        'What do the students agree about each of the following methods of collecting data? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 24–28.',
      prompt: 'Comments',
      options: [
        'It would give the most detailed information.',
        'It would take too long to process the results.',
        'It would not reach some groups of staff.',
        'It might make staff feel uncomfortable.',
        'It should be used with only a few people.',
        'It would produce results quickly.',
        'The companies might not allow it.',
      ],
      items: [
        {
          n: 24,
          text: 'online questionnaire',
          answer: 'C',
          explain:
            'Staf gudang, petugas kebersihan, dan sopir tidak punya email kantor, jadi tautannya "would simply never get to them" — tidak menjangkau sebagian staf.',
        },
        {
          n: 25,
          text: 'paper forms',
          answer: 'B',
          explain:
            'Masalah utamanya setiap jawaban harus diketik manual ke spreadsheet, "weeks of work". Tomasz sempat mengira formulir kertas kembali lebih cepat (F), tetapi Hannah meragukannya.',
        },
        {
          n: 26,
          text: 'face-to-face interviews',
          answer: 'E',
          explain:
            'Wawancara memakan waktu, jadi mereka hanya akan mewawancarai lima atau enam orang: "a handful, no more than that".',
        },
        {
          n: 27,
          text: 'travel diaries',
          answer: 'A',
          explain:
            'Tomasz bilang tidak ada metode lain yang memberi informasi sebanyak itu, dan Hannah setuju ("far more detail"). Kekhawatiran Hannah bahwa staf merasa diawasi (D) ditepis karena catatan itu anonim.',
        },
        {
          n: 28,
          text: 'counting cars in car parks',
          answer: 'G',
          explain:
            'Mereka harus berdiri di tanah milik perusahaan, dan petugas keamanan kemungkinan tidak mengizinkan ("They might well say no").',
        },
      ],
    },
    {
      kind: 'multi',
      instruction: 'Choose TWO letters, A–E.',
      n: [29, 30],
      text: 'Which TWO things do the students agree to ask about in the questionnaire?',
      options: [
        'the cost of travelling to work',
        'how long the journey takes',
        'the reasons for choosing a type of transport',
        'where employees live',
        'help with travel costs from the employer',
      ],
      answer: ['B', 'C'],
      explain:
        'Waktu perjalanan ("how many minutes door to door") dan alasan memilih cara berangkat ("the heart of the whole project") disepakati. Biaya ditolak karena orang tidak tahu pasti, kode pos ditolak karena bisa mengenali orang, dan bantuan perusahaan bisa ditanyakan langsung ke bagian HR.',
    },
  ],
  script: [
    {
      who: 'narrator',
      text: 'Part 3. You will hear two students on an evening course in business administration, Hannah and Tomasz, discussing a survey project. First, you have some time to look at questions 21 to 23.',
    },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 21 to 23.' },
    { who: 'hannah', text: 'Hi, Tomasz. Sorry I’m late. The ring road was terrible again.' },
    { who: 'tomasz', text: 'Quite fitting, given our topic. Shall we start? The plan has to be in by Friday.' },
    {
      who: 'hannah',
      text: 'Right. The introduction needs to say why we chose commuting. We could just say it was on the department’s list of topics.',
    },
    { who: 'tomasz', text: 'It was on the list, but that’s not really why we picked it, is it? We’d discussed it before the list came out.' },
    {
      who: 'hannah',
      text: 'True. For me it goes back to last term’s unit on looking after employees. Sickness absence, stress, that kind of thing.',
    },
    { who: 'tomasz', text: 'Exactly. How people get to work affects how they feel once they’re there. So let’s say the project builds on that unit.', q: [21] },
    { who: 'hannah', text: 'OK. I did wonder about mentioning my manager. She keeps saying someone ought to find out why so many staff are late.' },
    { who: 'tomasz', text: 'Has she actually asked us to do anything?' },
    { who: 'hannah', text: 'No, not officially. So we’d better not say it was her idea.' },
    {
      who: 'tomasz',
      text: 'Fine. Next, which companies. My first thought was the business park out by the motorway. Fifteen firms, all in one place, so we could visit them in an afternoon.',
    },
    {
      who: 'hannah',
      text: 'Convenient, yes, but there’s no station and the bus only comes twice an hour, so nearly everyone drives. Our survey would just say people use cars.',
    },
    { who: 'tomasz', text: 'Fair point. So we’d need some firms in the centre as well, where people have more choice.' },
    { who: 'hannah', text: 'Yes, a balance of the two.', q: [22] },
    { who: 'hannah', text: 'What about size? Only big employers, with over a hundred staff, say?' },
    { who: 'tomasz', text: 'I don’t think it matters. We’ll be lucky if anyone agrees to take part, so we can’t be fussy.' },
    { who: 'tutor', text: 'Hello, you two. Mind if I join you? How’s the plan going?' },
    { who: 'hannah', text: 'Good, thanks. We’ve more or less chosen the companies, and drafted about fifteen questions.' },
    { who: 'tutor', text: 'Fifteen is fine, as long as each one is short.' },
    { who: 'tomasz', text: 'We were planning to try it out on our class first.' },
    {
      who: 'tutor',
      text: 'You could, but your classmates aren’t typical commuters, so I really wouldn’t bother. It won’t tell you much.',
    },
    {
      who: 'tutor',
      text: 'What I would stress is this. Before a single form goes out, make sure someone senior at each company has given you the go-ahead. Otherwise you could lose the company altogether.',
      q: [23],
    },
    { who: 'hannah', text: 'Right. We’ll write to the managers first, then.' },
    { who: 'tutor', text: 'Good. I’ll leave you to it.' },
    { who: 'narrator', text: 'Before the conversation continues, you have some time to look at questions 24 to 30.' },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen and answer questions 24 to 30.' },
    { who: 'tomasz', text: 'Now, methods. Let’s start with an online questionnaire. That’s what most people would do.' },
    {
      who: 'hannah',
      text: 'It’s easy to send out. But at my company, the warehouse staff don’t have work email addresses, and neither do the cleaners or drivers. So a link would simply never get to them.',
      q: [24],
    },
    { who: 'tomasz', text: 'Hmm. We can still use it, but we’ll need something alongside it.' },
    { who: 'hannah', text: 'Well, paper forms would cover the people without email.' },
    { who: 'tomasz', text: 'They would. And if we handed them out in person, we’d probably get them back faster.' },
    {
      who: 'hannah',
      text: 'I’m not sure. People put them in a bag and forget. But the real issue is afterwards. Every answer would have to be typed into the spreadsheet by hand. With two hundred forms, that’s weeks of work.',
      q: [25],
    },
    { who: 'tomasz', text: 'Fair enough. Only as a backup, then.' },
    { who: 'tomasz', text: 'What about interviews, face to face?' },
    { who: 'hannah', text: 'I like the idea, but they take ages to arrange, and each one’s at least twenty minutes.' },
    { who: 'tomasz', text: 'So not for everyone. But we could do five or six, just to get the stories behind the numbers.' },
    { who: 'hannah', text: 'Yes, a handful, no more than that.', q: [26] },
    {
      who: 'tomasz',
      text: 'Then there’s the travel diary. Staff write down every journey for a week: when they left, how they travelled, any delays.',
    },
    { who: 'hannah', text: 'Won’t people feel we’re checking up on them?' },
    {
      who: 'tomasz',
      text: 'I doubt it. It’d be anonymous. And think what we’d learn. Not just how people usually travel, but how it changes when a train’s cancelled, or when it rains. Nothing else would tell us that much.',
      q: [27],
    },
    { who: 'hannah', text: 'OK, you’ve convinced me. It’d give us far more detail than anything else.', q: [27] },
    { who: 'hannah', text: 'And the last one was counting the cars in each car park, early in the morning.' },
    { who: 'tomasz', text: 'Well, at least nobody has to fill anything in.' },
    {
      who: 'hannah',
      text: 'No, but we’d be standing on private land with a clipboard. I can’t imagine security staff letting us do that, even if we asked nicely.',
      q: [28],
    },
    { who: 'tomasz', text: 'You’re probably right. They might well say no.', q: [28] },
    { who: 'tomasz', text: 'Right, last thing: what goes in the questions.' },
    { who: 'hannah', text: 'Well, journey time has to be in there, obviously. How many minutes it takes, door to door.', q: [29, 30] },
    { who: 'tomasz', text: 'Definitely. What about how much people spend? Fares, fuel, parking.' },
    { who: 'hannah', text: 'I’d leave that out. Most people only have a rough idea, and some don’t like questions about money.' },
    { who: 'tomasz', text: 'OK. And postcodes? We could draw a map of where everyone lives.' },
    { who: 'hannah', text: 'In a small firm a postcode could practically identify someone. And we’ve promised it’ll be anonymous.' },
    {
      who: 'tomasz',
      text: 'True. Then I’d really like to ask why people travel the way they do. Because there’s no bus, or they need the car for the school run, or they just enjoy driving?',
    },
    { who: 'hannah', text: 'Yes, that’s the heart of the whole project, really. That’s definitely in.', q: [29, 30] },
    { who: 'tomasz', text: 'And whether the company helps with travel? Loans for season tickets, that kind of thing?' },
    { who: 'hannah', text: 'We can get that straight from each company’s HR department. No point asking every employee.' },
    { who: 'tomasz', text: 'Good. So that’s settled.' },
    { who: 'narrator', text: 'That is the end of Part 3. You now have some time to check your answers.' },
    { pause: 10 },
  ],
}
