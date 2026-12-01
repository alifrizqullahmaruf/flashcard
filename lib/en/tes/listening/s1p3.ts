/**
 * Set 1, Part 3 (questions 21–30): two trainee healthcare assistants and their tutor
 * discuss a presentation on patient handover. Written for Klar English.
 */
import type { Part } from './types'

export const PART: Part = {
  n: 3,
  context:
    'Dua peserta kursus care certificate (calon asisten perawat), Nadia dan Tom, berdiskusi dengan tutor mereka tentang presentasi singkat mengenai serah terima pasien antar-shift (handover).',
  speakers: {
    tutor: { name: 'Tutor', voice: 'm1' },
    nadia: { name: 'Nadia', voice: 'f1' },
    tom: { name: 'Tom', voice: 'm2' },
  },
  groups: [
    {
      kind: 'mcq',
      instruction: 'Choose the correct letter, A, B or C.',
      items: [
        {
          n: 21,
          text: 'Why did the students choose patient handover as their topic?',
          options: [
            'It was recommended by their tutor.',
            'It is likely to be tested in their final assessment.',
            'It was connected to an incident during a work placement.',
          ],
          answer: 'C',
          explain:
            'Nadia bilang alasan sebenarnya adalah kejadian di tempat praktiknya (pasien yang hampir diberi sarapan padahal harus puasa). Tom bilang topik itu memang ada di daftar tutor tapi bukan itu alasannya; kemungkinan keluar di ujian akhir juga hanya alasan tambahan ("couldn’t hurt").',
        },
        {
          n: 22,
          text: 'What does the tutor say about the time limit for the presentation?',
          options: [
            'It is longer than it was for last year’s group.',
            'It includes time for questions from the audience.',
            'It can be extended if necessary.',
          ],
          answer: 'B',
          explain:
            'Tutor bilang sepuluh menit itu sudah termasuk pertanyaan dari teman sekelas. Waktunya sama dengan tahun lalu (bukan A) dan ia akan menghentikan presentasi tepat sepuluh menit (bukan C).',
        },
        {
          n: 23,
          text: 'Tom thinks the main difficulty with handover is that',
          options: [
            'staff are usually short of time.',
            'written records are hard to read.',
            'there is no consistent way of doing it.',
          ],
          answer: 'C',
          explain:
            'Menurut Tom, masalah terbesarnya adalah setiap perawat melakukannya dengan caranya sendiri. Ia mengakui staf selalu terburu-buru dan dulu catatan sulit dibaca, tapi menurutnya itu bukan masalah utama.',
        },
      ],
    },
    {
      kind: 'multi',
      instruction: 'Choose TWO letters, A–E.',
      n: [24, 25],
      text: 'Which TWO things do the students decide to include in their presentation?',
      options: [
        'a demonstration by the two students',
        'a recorded clip',
        'printed material for the audience',
        'figures about mistakes in hospitals',
        'a description of one patient’s experience',
      ],
      answer: ['A', 'E'],
      explain:
        'Mereka setuju memerankan handover yang buruk dan yang baik (A) dan menceritakan pengalaman pasien di tempat praktik Nadia (E). Video ditolak karena terlalu lama dan sound system tidak bisa diandalkan, handout dianggap tidak dibaca, dan statistik butuh waktu untuk dicek sumbernya.',
    },
    {
      kind: 'match',
      instruction:
        'What do the students decide to do with each section of their presentation? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 26–30.',
      prompt: 'Decisions',
      options: [
        'make it shorter',
        'move it to a different point in the talk',
        'give it to one speaker only',
        'add a real example',
        'show the information as a diagram',
        'leave it out',
        'involve the audience',
      ],
      items: [
        {
          n: 26,
          text: 'Introduction',
          answer: 'G',
          explain:
            'Mereka akan membuka dengan pertanyaan angkat tangan untuk penonton. Cerita pasien sempat dipertimbangkan untuk pembukaan, tapi disimpan untuk bagian lain.',
        },
        {
          n: 27,
          text: 'What handover means',
          answer: 'F',
          explain:
            'Tom awalnya mau memendekkannya, tapi tutor bilang semua peserta sudah tahu apa itu handover, jadi bagian ini dihapus seluruhnya ("drop it completely").',
        },
        {
          n: 28,
          text: 'Common mistakes',
          answer: 'D',
          explain:
            'Ide diagram ditolak karena daftar kesalahan tidak cocok jadi diagram. Mereka memutuskan menghubungkan satu kesalahan dengan kejadian nyata, yaitu cerita pasien yang harus puasa.',
        },
        {
          n: 29,
          text: 'Role play',
          answer: 'B',
          explain:
            'Role play dipindah dari akhir ke tepat setelah pembukaan. Tom bertanya apakah perlu dipendekkan, tapi tutor bilang biarkan seperti semula.',
        },
        {
          n: 30,
          text: 'Summary',
          answer: 'E',
          explain:
            'Tutor menyarankan langkah-langkah handover yang baik dirangkum dalam flow chart sederhana, dan Nadia setuju. Rencana Tom membawakannya sendirian dibatalkan; mereka akan berbagi bagian bicara.',
        },
      ],
    },
  ],
  script: [
    {
      who: 'narrator',
      text: 'Part 3. You will hear two trainee healthcare assistants, Nadia and Tom, talking to their tutor about a presentation they are preparing on patient handover. First, you have some time to look at questions 21 to 25.',
    },
    { pause: 30 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 21 to 25.' },
    { who: 'tutor', text: 'So, your presentation. You’ve gone for patient handover. Was that from the list of suggestions I handed out?' },
    { who: 'tom', text: 'It was on the list, yes, but that’s not really why we picked it.' },
    {
      who: 'nadia',
      text: 'Someone said handover might come up in the final assessment, so we thought it couldn’t hurt. But the real reason was something that happened while I was on placement.',
      q: [21],
    },
    {
      who: 'nadia',
      text: 'A lady on my ward was meant to be fasting before a blood test, and nobody mentioned it at handover. She very nearly got her breakfast.',
    },
    {
      who: 'tutor',
      text: 'That’s exactly the kind of thing people remember. Now, timing. You’ve got ten minutes, the same as last year’s group.',
    },
    { who: 'tom', text: 'And is there any flexibility if we run over a bit?' },
    {
      who: 'tutor',
      text: 'I’m afraid not. I stop everyone at ten minutes. And bear in mind that the ten minutes covers questions from the rest of the class as well, so you really want to finish speaking after about seven.',
      q: [22],
    },
    { who: 'tutor', text: 'Tom, in your plan you wrote that handover is harder than it looks. What did you mean?' },
    {
      who: 'tom',
      text: 'Well, everyone’s in a rush at the end of a long shift, that’s true. And people used to complain they couldn’t read each other’s notes, but most of that’s on the computer now.',
    },
    {
      who: 'tom',
      text: 'The biggest problem, though, I think, is that every nurse I watched did it their own way. One went through every patient bed by bed, another only mentioned the ones she was worried about. If you’re new, you never know what you’re going to get.',
      q: [23],
    },
    { who: 'tutor', text: 'So, how will you keep the audience interested? Ten minutes of slides can feel very long.' },
    { who: 'nadia', text: 'I found a video on the training website that shows a handover going wrong. It’s about two minutes.' },
    {
      who: 'tutor',
      text: 'Hmm. Two minutes is a big chunk of your time, and the sound system in that room isn’t very reliable. I’d leave it out.',
    },
    {
      who: 'tom',
      text: 'The other idea was that the two of us act out a handover. First a bad one, then a good one.',
      q: [24, 25],
    },
    { who: 'tutor', text: 'Now that I like. People remember something they’ve seen acted out far better than a slide.' },
    { who: 'nadia', text: 'I’m a bit nervous about acting, but it’s only our own group. OK, let’s do it.' },
    { who: 'tom', text: 'We also thought about a handout, with a checklist on it.' },
    {
      who: 'tutor',
      text: 'In my experience, people put handouts straight into their bags and never look at them again.',
    },
    { who: 'tom', text: 'True. We’ll forget the handout, then.' },
    { who: 'nadia', text: 'What about figures? I read that a lot of hospital mistakes happen at handover.' },
    {
      who: 'tutor',
      text: 'Only if you can say exactly where they come from, and that takes time to check. For a ten-minute talk, I wouldn’t bother.',
    },
    {
      who: 'nadia',
      text: 'OK. And the lady I told you about said she was happy for me to describe what happened, as long as we don’t use her name.',
      q: [24, 25],
    },
    { who: 'tutor', text: 'Then definitely put that in, told from her side. That’s far more powerful than any statistics.' },
    { who: 'narrator', text: 'Before the conversation continues, you have some time to look at questions 26 to 30.' },
    { pause: 30 },
    { who: 'narrator', text: 'Now listen and answer questions 26 to 30.' },
    { who: 'tutor', text: 'Right, let’s go through your plan. First, the introduction.' },
    {
      who: 'tom',
      text: 'We say who we are and what we’ll cover. We thought about opening with Nadia’s story, but we’d rather save it for later.',
    },
    { who: 'tutor', text: 'Sensible. Introductions can be a bit flat, though.' },
    {
      who: 'nadia',
      text: 'We could start by asking everyone to put their hand up if they’ve ever been at a handover where something was missed.',
      q: [26],
    },
    { who: 'tutor', text: 'Do that. It gets people thinking straight away. Then you’ve got a section on what handover actually means.' },
    { who: 'tom', text: 'I’d written quite a lot for that. I was going to cut it down to a couple of sentences.' },
    {
      who: 'tutor',
      text: 'Honestly, everyone in that room has seen handovers on placement. I’m not sure it needs to be there at all.',
    },
    { who: 'nadia', text: 'You’re right. We can drop it completely and use the time elsewhere.', q: [27] },
    { who: 'tutor', text: 'Next, common mistakes. That’s the heart of it.' },
    { who: 'nadia', text: 'At the moment it’s just a list of five things. Tom wanted to turn them into a diagram.' },
    { who: 'tom', text: 'I did, but a list of mistakes doesn’t really work as a diagram, does it?' },
    {
      who: 'tutor',
      text: 'I agree. What would help is linking at least one mistake to something you’ve actually seen happen.',
    },
    { who: 'nadia', text: 'Well, that’s where my patient’s story fits, the fasting one. We’ll tell it right there.', q: [28] },
    { who: 'tutor', text: 'Now, the role play. You’ve put it right at the end.' },
    { who: 'tom', text: 'We thought it would finish things off nicely. Should we cut it down, to save time?' },
    {
      who: 'tutor',
      text: 'No, keep it as it is. But by the end, people have heard all your points. If you do it straight after the introduction, the bad handover sets up everything you say afterwards.',
    },
    {
      who: 'nadia',
      text: 'Oh, that’s clever. Then they’ve already seen the mistakes before we explain them. Let’s swap it round.',
      q: [29],
    },
    { who: 'tutor', text: 'And finally, your summary. Who’s doing that?' },
    { who: 'tom', text: 'We’d said I would do it on my own, but we haven’t really decided.' },
    {
      who: 'tutor',
      text: 'That’s up to you. But rather than repeating your points in sentences, why not pull the main steps of a good handover together into a simple flow chart? One picture they can carry away in their heads.',
      q: [30],
    },
    { who: 'nadia', text: 'We could do that on the last slide.', q: [30] },
    { who: 'tom', text: 'And I think we’ll share the talking.' },
    { who: 'tutor', text: 'Great. Send me your slides by Friday and I’ll have a look.' },
    { who: 'narrator', text: 'That is the end of Part 3. You now have some time to check your answers.' },
    { pause: 10 },
  ],
}
