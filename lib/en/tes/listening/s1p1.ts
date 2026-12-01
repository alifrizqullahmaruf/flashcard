/** Set 1, Part 1: a woman phones a letting agency in Manchester about a flat. Written for Klar English. */
import type { Part } from './types'

export const PART: Part = {
  n: 1,
  context:
    'Seorang perempuan dari Leeds (Dewi) menelepon agen sewa properti di Manchester untuk menanyakan flat satu kamar yang ia lihat di situs web agen itu.',
  speakers: {
    agent: { name: 'Agent', voice: 'm1' },
    caller: { name: 'Dewi', voice: 'f1' },
  },
  groups: [
    {
      kind: 'gap',
      instruction: 'Complete the form below.',
      limit: { words: 1, number: true },
      title: 'Brightwell Lettings – flat enquiry',
      lines: [
        'Property: one-bedroom flat, 14 Ashby Road, Levenshulme',
        "Caller's name: Dewi {{1}}",
        'Current postcode: LS6 {{2}}',
        'Mobile: 07700 {{3}}',
        'Move-in date: {{4}}',
        'Rent: £{{5}} per month',
        'Deposit: £{{6}}',
      ],
      items: [
        {
          n: 1,
          answer: ['Setiawan'],
          explain: 'Dewi mengeja nama belakangnya: S, E, T, I, A, W, A, N. Agen sempat ragu di bagian "I, A, W", lalu Dewi mengulanginya.',
        },
        {
          n: 2,
          answer: ['4RT', '4 RT'],
          explain: 'Kode posnya "four, R, T". Agen salah dengar "four, B, T", lalu Dewi mengoreksi: "No, R. R for Robert."',
        },
        {
          n: 3,
          answer: ['900318'],
          explain: 'Nomornya "nine double oh, three one eight". Agen membaca ulang "three eight one", tapi Dewi mengoreksi: tiga, satu, delapan.',
        },
        {
          n: 4,
          answer: ['5 March', 'March 5', '5th March', 'March 5th', '5/3', '05/03'],
          explain: 'Iklan menulis 1 Maret, tapi agen bilang penyewa lama minta tinggal lebih lama sehingga paling cepat 5 Maret, dan Dewi setuju.',
        },
        {
          n: 5,
          answer: ['810'],
          explain: 'Angka di situs web (£775) sudah tidak berlaku; pemilik menaikkannya menjadi £810 per bulan.',
        },
        {
          n: 6,
          answer: ['934'],
          explain: 'Deposit utama = sewa lima minggu, yaitu £934. Angka £186 adalah holding deposit (sewa satu minggu), bukan deposit utama.',
        },
      ],
    },
    {
      kind: 'mcq',
      instruction: 'Choose the correct letter, A, B or C.',
      items: [
        {
          n: 7,
          text: 'Why is Dewi moving to Manchester?',
          options: ['to take up a job', 'to study at a university', 'to live near a relative'],
          answer: 'A',
          explain:
            'Ia mendapat posisi perawat di rumah sakit ("I\'ve been offered a post as a nurse"). Saudara perempuannya memang tinggal di Stockport dan ia pernah melihat kursus, tapi ia bilang itu bukan alasannya.',
        },
        {
          n: 8,
          text: 'What does the agent say about the flat?',
          options: ['It has its own parking space.', 'The kitchen was replaced recently.', 'It is close to public transport.'],
          answer: 'C',
          explain:
            'Ada halte bus tepat di depan dan stasiun kereta lima menit jalan kaki. Parkir hanya di pinggir jalan, dan dapurnya kuno; penggantian dapur baru sekadar dibicarakan.',
        },
      ],
    },
    {
      kind: 'gap',
      instruction: 'Complete the notes below.',
      limit: { words: 1, number: true },
      lines: ['- Bills included in the rent: water and {{9}}', '- Viewing: Thursday at {{10}}', '- Bring: photo ID'],
      items: [
        {
          n: 9,
          answer: ['internet'],
          explain: 'Gas, listrik, dan council tax dibayar sendiri; yang sudah termasuk sewa hanya air dan internet.',
        },
        {
          n: 10,
          answer: ['6.30', '6:30', '6.30pm', '6:30pm', '6.30 pm', '6:30 pm', '6.30 p.m.', '6:30 p.m.', '6.30p.m.', '6:30p.m.', '18.30', '18:30'],
          explain:
            'Agen menawarkan pukul 17.15, tapi Dewi baru bisa sampai sekitar "half six". Agen memastikan "Six thirty?" dan setuju. Sabtu ditolak karena Dewi bekerja.',
        },
      ],
    },
  ],
  script: [
    { who: 'narrator', text: 'Part 1. You will hear a woman phoning a letting agency about a flat. First, you have some time to look at questions 1 to 6.' },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 1 to 6.' },
    { who: 'agent', text: 'Good morning, Brightwell Lettings, Tom speaking. How can I help?' },
    { who: 'caller', text: "Oh, hello. I'm calling about a flat I saw on your website. It's a one-bedroom flat on Ashby Road, in Levenshulme." },
    { who: 'agent', text: "Ashby Road… yes, that's number fourteen, the first-floor flat. It's still available. Can I just take a few details first?" },
    { who: 'caller', text: 'Of course.' },
    { who: 'agent', text: "What's your name, please?" },
    { who: 'caller', text: "It's Dewi Setiawan." },
    { who: 'agent', text: 'Could you spell your surname for me?' },
    { who: 'caller', text: "Sure. It's S, E, T, I, A, W, A, N.", q: [1] },
    { who: 'agent', text: 'S, E, T… sorry, was the next bit I, A, W?' },
    { who: 'caller', text: "That's right. I, A, W, A, N.", q: [1] },
    { who: 'agent', text: 'Lovely. And where are you living at the moment, Dewi?' },
    { who: 'caller', text: "In Leeds. I'm renting a room in a shared house, not far from the university." },
    { who: 'agent', text: 'And what is the postcode there?' },
    { who: 'caller', text: "It's L, S, six, and then four, R, T.", q: [2] },
    { who: 'agent', text: 'Four, B, T?' },
    { who: 'caller', text: 'No, R. R for Robert. Four, R, T.', q: [2] },
    { who: 'agent', text: "Got it. And what's the best number to reach you on?" },
    { who: 'caller', text: 'My mobile, really. It\'s oh seven seven double oh, nine double oh, three one eight.', q: [3] },
    { who: 'agent', text: "So that's oh seven seven double oh, nine double oh, three eight one." },
    { who: 'caller', text: 'No, sorry, it ends three, one, eight. The one comes before the eight.', q: [3] },
    { who: 'agent', text: 'Three one eight. Thanks. So, when are you hoping to move in?' },
    {
      who: 'caller',
      text: 'Well, the advert said the flat was free from the first of March. My room in Leeds is only mine until the end of February, so the first would be perfect.',
    },
    {
      who: 'agent',
      text: "Ah. I'm afraid that's changed slightly. The current tenant has asked to stay on for a few more days, so the earliest you could move in is now the fifth of March.",
    },
    { who: 'caller', text: "The fifth? Hmm. Well, I suppose I could stay with a friend for a few nights. OK, let's say the fifth, then.", q: [4] },
    { who: 'caller', text: 'And the rent. The website said seven hundred and seventy-five pounds a month. Is that right?' },
    {
      who: 'agent',
      text: "Ah, that figure's a bit out of date, I'm sorry. The landlord reviewed it last month, and it's now eight hundred and ten pounds a month.",
      q: [5],
    },
    { who: 'caller', text: "Oh. That's a bit more than I'd planned, but I can still manage it." },
    {
      who: 'agent',
      text: "Then there's the deposit. To take the flat off the market, we ask for a holding deposit first. That's one week's rent, so a hundred and eighty-six pounds.",
    },
    { who: 'caller', text: 'And is that the whole deposit?' },
    {
      who: 'agent',
      text: "No, the main deposit is five weeks' rent, which comes to nine hundred and thirty-four pounds. The holding deposit is taken off that when you sign the contract.",
      q: [6],
    },
    { who: 'caller', text: "OK, that's clear." },
    { who: 'narrator', text: 'Before the conversation continues, you have some time to look at questions 7 to 10.' },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen and answer questions 7 to 10.' },
    { who: 'agent', text: "Can I ask what's bringing you to Manchester?" },
    {
      who: 'caller',
      text: "Sure. Well, my sister lives in Stockport, so it'll be lovely to be closer to her, but that's not really why I'm moving. And I did look at a part-time course at one of the universities, but I've decided to leave that for now.",
    },
    { who: 'agent', text: 'So is it for work?' },
    { who: 'caller', text: "Yes. I've been offered a post as a nurse at one of the hospitals there, starting in March.", q: [7] },
    {
      who: 'agent',
      text: "Congratulations. I should mention, though, the flat doesn't come with a parking space. It's on-street parking only.",
    },
    { who: 'caller', text: "That's fine. I don't drive, actually." },
    {
      who: 'agent',
      text: "Well, in that case you're in luck, because there's a bus stop right outside the building, and the train station is only about five minutes' walk away.",
      q: [8],
    },
    { who: 'caller', text: 'Oh, great. What about the kitchen? In the photos it looked a bit old.' },
    {
      who: 'agent',
      text: "Yes, it is rather old-fashioned. The landlord has talked about putting in a new one, but nothing's been decided yet, so I wouldn't count on it.",
    },
    { who: 'caller', text: 'Right. And are any of the bills included in the rent?' },
    {
      who: 'agent',
      text: "Some of them. Not the gas or the electricity, you'd set those up yourself, and council tax is separate too.",
    },
    { who: 'caller', text: 'OK.' },
    { who: 'agent', text: 'But the water is included, and so is the internet.', q: [9] },
    { who: 'caller', text: "That's helpful. So, could I come and see the flat?" },
    { who: 'agent', text: "Of course. I'm free on Saturday morning, or Thursday evening." },
    { who: 'caller', text: "Saturday's difficult, I'm working all weekend. Thursday would be better." },
    { who: 'agent', text: 'I could do a quarter past five on Thursday.' },
    { who: 'caller', text: "Hmm, I'll be coming over from Leeds after work. I couldn't really get there before half six.", q: [10] },
    { who: 'agent', text: "Six thirty? Let me just check… yes, that's fine. I'll meet you outside the front door.", q: [10] },
    { who: 'caller', text: 'Perfect. Is there anything I should bring?' },
    {
      who: 'agent',
      text: "Just some photo ID, like your passport. And if you decide to go ahead, we'll need a reference from your new employer.",
    },
    { who: 'caller', text: 'No problem. Thanks very much, Tom.' },
    { who: 'agent', text: "You're welcome, Dewi. See you on Thursday." },
    { who: 'narrator', text: 'That is the end of Part 1. You now have some time to check your answers.' },
    { pause: 10 },
  ],
}
