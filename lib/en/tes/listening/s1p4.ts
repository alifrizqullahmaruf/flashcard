/**
 * Set 1, Part 4 (questions 31–40): a lecture on sleep and shift work.
 * Written for Klar English.
 */
import type { Part } from './types'

export const PART: Part = {
  n: 4,
  context:
    'Kuliah singkat tentang tidur dan kerja shift: cara kerja jam biologis tubuh, dampak shift malam, dan strategi yang dipakai pemberi kerja maupun pekerja.',
  speakers: {
    lecturer: { name: 'Lecturer', voice: 'f2' },
  },
  groups: [
    {
      kind: 'gap',
      instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
      limit: { words: 1, number: false },
      title: 'Sleep and shift work',
      lines: [
        '# The body clock',
        '- Runs on a cycle of about 24 hours; controlled by a small group of cells in the brain',
        '- Reset each day mainly by {{31}}',
        '- Body temperature and alertness are at their lowest just before {{32}}',
        '- In night workers, the body clock rarely fully {{33}}',
        '# Effects of night shifts',
        '- Daytime sleep is shorter and lighter; the most common reason for waking is {{34}}',
        '- A health complaint that surprises many new night workers: problems with {{35}}',
        '- Evidence about long-term health risks is still mixed',
        '- Risk of accidents is especially high on the {{36}} home',
        '# What employers can do',
        '- Make shifts rotate {{37}} (mornings → afternoons → nights)',
        '- Provide bright lighting',
        '- Allow short {{38}} during breaks',
        '# What workers can do',
        '- Wear {{39}} when travelling back after a night shift',
        '- Keep the bedroom dark and quiet',
        '- Tell family and {{40}} when they will be asleep',
      ],
      items: [
        {
          n: 31,
          answer: ['light'],
          explain:
            'Waktu makan dan olahraga disebut berpengaruh kecil, tapi "by far the most important signal is light".',
        },
        {
          n: 32,
          answer: ['dawn'],
          explain: 'Suhu tubuh mencapai titik terendah "in the early hours, just before dawn", saat orang paling tidak waspada.',
        },
        {
          n: 33,
          answer: ['adjusts'],
          explain:
            'Dosen bilang jam biologis pekerja malam "rarely, if ever, fully adjusts". Subjeknya tunggal (the body clock), jadi bentuknya "adjusts".',
        },
        {
          n: 34,
          answer: ['noise'],
          explain:
            'Cahaya dari sela tirai memang berpengaruh, tapi ketika ditanya apa yang membangunkan mereka, jawaban paling umum adalah "noise".',
        },
        {
          n: 35,
          answer: ['digestion'],
          explain:
            'Rasa lelah sudah diduga semua orang; yang mengejutkan pekerja baru adalah seringnya masalah "digestion" (pencernaan).',
        },
        {
          n: 36,
          answer: ['journey'],
          explain:
            'Banyak yang mengira kecelakaan paling sering terjadi di tempat kerja, tapi salah satu saat paling berbahaya justru "the journey home".',
        },
        {
          n: 37,
          answer: ['forwards', 'forward'],
          explain:
            'Rotasi shift sebaiknya "go forwards" (pagi → siang → malam), bukan sebaliknya, karena tubuh lebih mudah tidur lebih larut daripada tidur lebih awal.',
        },
        {
          n: 38,
          answer: ['naps'],
          explain:
            'Selain pencahayaan terang, beberapa tempat kerja mengizinkan "short naps during breaks" (tidur singkat sekitar dua puluh menit). Harus bentuk jamak karena tidak ada "a" sebelum "short".',
        },
        {
          n: 39,
          answer: ['sunglasses'],
          explain:
            'Karena cahaya mengatur ulang jam biologis, memakai "sunglasses" saat pulang membantu otak tidak mengira hari sudah pagi. Blackout blinds dan earplugs disebut untuk kamar tidur, bukan untuk perjalanan.',
        },
        {
          n: 40,
          answer: ['neighbours'],
          explain:
            'Pekerja shift sebaiknya memberi tahu "their family and their neighbours" kapan mereka tidur. Ejaan Amerika "neighbors" juga diterima.',
        },
      ],
    },
  ],
  script: [
    {
      who: 'narrator',
      text: 'Part 4. You will hear part of a lecture about sleep and shift work. First, you have some time to look at questions 31 to 40.',
    },
    { pause: 30 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 31 to 40.' },
    {
      who: 'lecturer',
      text: 'Good morning, everyone. Today I want to look at something that affects a very large number of workers across Europe, including many of you in the jobs you’re training for, and that’s shift work. In particular, I want to look at what working at night does to our sleep. I’ll start with a little biology, then move on to the effects of night shifts, and I’ll finish with what employers, and workers themselves, can do about it.',
    },
    {
      who: 'lecturer',
      text: 'So, first of all, the body clock. We all have an internal clock that runs on a cycle of roughly twenty-four hours. It’s controlled by a tiny group of cells deep inside the brain, and it tells the body when to feel alert, when to feel tired, and even when to feel hungry.',
    },
    {
      who: 'lecturer',
      text: 'Now, this clock doesn’t keep perfect time on its own, so it needs to be reset every day. Things like mealtimes and exercise play a small part in that, but by far the most important signal is light. When light enters the eyes in the morning, the clock is reset, which is partly why a dark winter morning can make it so hard to get going.',
      q: [31],
    },
    {
      who: 'lecturer',
      text: 'The clock also controls body temperature, which rises during the day and falls at night. It reaches its lowest point in the early hours, just before dawn, and that’s also when most of us are at our least alert. Anyone who has worked a night shift will recognise that feeling. The hours around four in the morning are often described as the hardest part of the whole shift.',
      q: [32],
    },
    {
      who: 'lecturer',
      text: 'A question people often ask is whether the body gets used to nights if you do them for long enough. You’d think it would. But night workers usually see daylight as they travel home, and most of them go back to a normal pattern on their days off. As a result, the body clock of a night worker rarely, if ever, fully adjusts. Even after several weeks of nights, most people are still fighting their own biology.',
      q: [33],
    },
    {
      who: 'lecturer',
      text: 'So what are the effects? The most obvious one is on sleep itself. Sleep during the day tends to be shorter and lighter than sleep at night. Some people blame the light coming in round the edges of the curtains, and that does matter. But when shift workers are asked what actually wakes them up, the most common answer is noise: traffic, deliveries, children coming home from school, someone mowing the lawn next door.',
      q: [34],
    },
    {
      who: 'lecturer',
      text: 'Then there are the effects on health. Tiredness is the one everybody expects. What surprises a lot of new night workers, though, is how often they have problems with digestion. Eating a full meal at three in the morning, when the body isn’t expecting food, can leave people feeling quite unwell, and complaints of this kind come up again and again when shift workers are surveyed.',
      q: [35],
    },
    {
      who: 'lecturer',
      text: 'There’s also research linking many years of night work to more serious long-term conditions. However, the evidence there is still mixed, so I’d treat those claims with some caution for now.',
    },
    {
      who: 'lecturer',
      text: 'And then there’s safety. You might expect accidents to be most common at work, towards the end of the shift, when people are exhausted, and mistakes certainly do increase then. But in fact, one of the most dangerous moments is the journey home, especially for anyone who’s behind the wheel. A tired driver can fall asleep for a few seconds without even realising it.',
      q: [36],
    },
    {
      who: 'lecturer',
      text: 'Let’s turn now to what can be done, starting with employers. One thing they can control is the way shifts are arranged. Where staff rotate between different shifts, the advice is that the rotation should go forwards, so mornings, then afternoons, then nights, rather than the other way round. That’s because the body finds it much easier to stay up later than to go to bed earlier.',
      q: [37],
    },
    {
      who: 'lecturer',
      text: 'Employers can also look at the working environment. Bright lighting helps people to stay alert, and some workplaces now go further and allow short naps during breaks. Twenty minutes or so seems to be enough to improve alertness without leaving people feeling heavy and confused. Not long ago this would have been seen as sleeping on the job, but attitudes are slowly changing.',
      q: [38],
    },
    {
      who: 'lecturer',
      text: 'Finally, what can workers do for themselves? Interestingly, some of the most useful advice is about the time before you even get into bed. Remember that light resets the body clock. So wearing sunglasses while you travel back after a night shift can stop the brain from deciding that it’s morning and time to be awake.',
      q: [39],
    },
    {
      who: 'lecturer',
      text: 'Once you’re home, the bedroom should be as dark and as quiet as possible, so blackout blinds, earplugs, and the phone switched to silent.',
    },
    {
      who: 'lecturer',
      text: 'And remember what I said earlier about noise. Many shift workers find it helps to tell their family and their neighbours when they’re going to be asleep, so that people know not to ring the doorbell or start drilling at eleven in the morning. It sounds simple, but it can make a real difference.',
      q: [40],
    },
    {
      who: 'lecturer',
      text: 'OK, that’s all we have time for today. Next week, we’ll look at how some of these ideas are being written into workplace health policies.',
    },
    { who: 'narrator', text: 'That is the end of Part 4. You now have some time to check your answers.' },
    { pause: 10 },
  ],
}
