/** Set 1, Part 2: a shift supervisor's induction talk at a distribution warehouse. Written for Klar English. */
import type { Part } from './types'

export const PART: Part = {
  n: 2,
  context:
    'Seorang supervisor shift memberi pengarahan (induksi) kepada karyawan baru di sebuah gudang distribusi: minggu pertama, istirahat, aturan HP, pakaian keselamatan, lalu denah lokasi.',
  speakers: {
    supervisor: { name: 'Supervisor', voice: 'm2' },
  },
  groups: [
    {
      kind: 'mcq',
      instruction: 'Choose the correct letter, A, B or C.',
      items: [
        {
          n: 11,
          text: 'During their first week, new staff will',
          options: ['work alongside an experienced colleague.', 'have training sessions in a classroom.', 'work only night shifts.'],
          answer: 'A',
          explain:
            'Lima hari pertama mereka dipasangkan dengan rekan yang sudah bekerja minimal setahun ("paired with someone who\'s been here for at least a year"). Pelatihan di kelas tidak ada, dan anggapan bahwa karyawan baru selalu mulai shift malam dibantah.',
        },
        {
          n: 12,
          text: 'What does the speaker say about breaks?',
          options: [
            'Night workers have a longer break.',
            'Staff must spend their break in the canteen.',
            'Team leaders decide when each person has a break.',
          ],
          answer: 'C',
          explain:
            'Team leader membuat jadwal istirahat di awal shift, jadi karyawan tidak memilih sendiri. Lama istirahat sama untuk semua shift, dan istirahat juga boleh di meja piknik di luar.',
        },
        {
          n: 13,
          text: 'What is the rule about mobile phones?',
          options: [
            'They must be kept in a locker during a shift.',
            'They may only be used in certain parts of the site.',
            'They should be used to contact a supervisor.',
          ],
          answer: 'B',
          explain:
            'HP boleh dibawa tapi tidak boleh dipakai di lantai gudang, hanya di kantin atau di luar. Tidak wajib disimpan di loker, dan untuk menghubungi supervisor harus memakai radio, bukan HP.',
        },
      ],
    },
    {
      kind: 'multi',
      instruction: 'Choose TWO letters, A–E.',
      n: [14, 15],
      text: 'Which TWO items must staff wear at all times in the warehouse?',
      options: ['reflective clothing', 'protective footwear', 'gloves', 'a helmet', 'ear protection'],
      answer: ['A', 'B'],
      explain:
        'Yang wajib selalu dipakai: rompi high-visibility (pakaian reflektif) dan sepatu bot berujung baja (alas kaki pelindung). Sarung tangan hanya saat memindah palet, helm tidak perlu di mana pun, pelindung telinga hanya di area kompresor.',
    },
    {
      kind: 'map',
      instruction: 'Label the plan below. Write the correct letter, A–H, next to Questions 16–20.',
      title: 'Site plan',
      map: {
        w: 360,
        h: 270,
        shapes: [
          // main east–west path, and the short path from the reception door up to it
          { x: 10, y: 140, w: 340, h: 24, kind: 'path' },
          { x: 168, y: 164, w: 24, h: 34, kind: 'path' },
          // north side of the main path
          { x: 10, y: 20, w: 70, h: 50, kind: 'building', letter: 'A' },
          { x: 10, y: 80, w: 70, h: 50, kind: 'building', letter: 'B' },
          { x: 95, y: 20, w: 170, h: 110, kind: 'building', label: 'Warehouse' },
          { x: 280, y: 20, w: 70, h: 50, kind: 'building', letter: 'C' },
          { x: 280, y: 80, w: 70, h: 50, kind: 'building', letter: 'D' },
          // south side of the main path
          { x: 10, y: 175, w: 70, h: 75, kind: 'green', letter: 'E' },
          { x: 90, y: 175, w: 60, h: 75, kind: 'building', letter: 'F' },
          { x: 155, y: 198, w: 50, h: 45, kind: 'building', label: 'Reception' },
          { x: 210, y: 175, w: 60, h: 75, kind: 'building', letter: 'G' },
          { x: 280, y: 175, w: 70, h: 75, kind: 'building', letter: 'H' },
        ],
        labels: [
          { x: 340, y: 13, text: 'N ↑', bold: true },
          { x: 50, y: 156, text: 'Main path' },
          { x: 180, y: 192, text: 'You are here', bold: true },
          { x: 180, y: 260, text: 'Main entrance' },
        ],
      },
      items: [
        {
          n: 16,
          text: 'Lockers',
          answer: 'F',
          explain:
            'Keluar dari pintu Reception (menghadap utara), loker ada di bangunan yang langsung di sebelah kiri. Bangunan di sebelah kanan (G) adalah ruang istirahat sopir truk.',
        },
        {
          n: 17,
          text: 'Canteen',
          answer: 'H',
          explain:
            'Di jalan utama belok kanan (ke timur), lewati ruang sopir (G), kantin di ujung jalan, juga di sebelah kanan.',
        },
        {
          n: 18,
          text: 'First-aid room',
          answer: 'D',
          explain:
            'Ruang P3K tepat di seberang kantin, di sisi lain jalan. Bangunan di belakangnya, di pojok atas (C), adalah kantor manajer.',
        },
        {
          n: 19,
          text: 'Loading bay',
          answer: 'B',
          explain:
            'Kembali ke arah barat, gudang di sebelah kanan; di ujung barat, masih di kanan, loading bay adalah bangunan yang menempel ke jalan. Bangunan di pojok belakangnya (A) adalah gudang daur ulang.',
        },
        {
          n: 20,
          text: 'Fire assembly point',
          answer: 'E',
          explain: 'Titik kumpul kebakaran adalah area berumput di seberang jalan dari loading bay, di pojok kiri bawah denah.',
        },
      ],
    },
  ],
  script: [
    {
      who: 'narrator',
      text: 'Part 2. You will hear a supervisor giving an induction talk to new staff at a distribution warehouse. First, you have some time to look at questions 11 to 15.',
    },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 11 to 15.' },
    {
      who: 'supervisor',
      text: "Morning, everyone, and welcome to the Westfield distribution centre. My name's Gareth, and I'm one of the shift supervisors here. I'm going to tell you how your first week will work, go through a few rules, and then we'll look at the site plan so you know where everything is.",
    },
    {
      who: 'supervisor',
      text: "Now, some of you have worked in warehouses before, and you might be expecting a few days of training in a classroom. Well, we don't really do that here. You'll learn on the job.",
    },
    {
      who: 'supervisor',
      text: "For your first five days, each of you will be paired with someone who's been here for at least a year. You'll work right next to them, watch how they do things, and they'll sign you off when they think you're ready to work on your own.",
      q: [11],
    },
    {
      who: 'supervisor',
      text: "You may also have heard that new starters always begin on nights. That's not true, I'm happy to say. Your shifts will simply follow your partner's rota, so you'll probably have a mix.",
    },
    {
      who: 'supervisor',
      text: "Right, breaks. Every shift, whether it's days or nights, includes a forty-five-minute break. Some people think the night shift gets a longer one, but it doesn't. It's the same for everyone.",
    },
    {
      who: 'supervisor',
      text: "You can spend your break in the canteen or, if the weather's nice, at the picnic tables outside. What you can't do is eat or drink on the warehouse floor.",
    },
    {
      who: 'supervisor',
      text: "And one thing that surprises people: it isn't up to you when you go. At the start of each shift, your team leader draws up a break timetable, so that we never have too many people off the floor at the same time.",
      q: [12],
    },
    {
      who: 'supervisor',
      text: "Next, mobile phones. At some sites, you have to lock your phone away for the whole shift. We're not quite that strict here. You can keep it in your pocket.",
    },
    {
      who: 'supervisor',
      text: "But you mustn't use it while you're on the warehouse floor. If you need to make a call or check a message, do it in the canteen, or go outside.",
      q: [13],
    },
    {
      who: 'supervisor',
      text: "And if you need to get hold of me or your team leader, please don't ring us. Use the radio at your workstation.",
    },
    {
      who: 'supervisor',
      text: "OK, safety clothing. In your welcome pack you'll find a few things, and two of them must be worn at all times once you're past Reception. No exceptions.",
    },
    {
      who: 'supervisor',
      text: 'The first is the yellow high-visibility vest, so that the forklift drivers can see you.',
      q: [14],
    },
    {
      who: 'supervisor',
      text: "The second is a pair of boots with steel toe caps. If you turn up without them, I'm afraid you'll be sent home.",
      q: [15],
    },
    {
      who: 'supervisor',
      text: "There's also a pair of gloves in the pack. You'll need those when you're moving pallets or using the wrapping machine, but not the rest of the time.",
    },
    {
      who: 'supervisor',
      text: "You won't need a hard hat anywhere on this site. And the ear defenders are only for the area around the compressors, which most of you won't go near.",
    },
    { who: 'narrator', text: 'Before you hear the rest of the talk, you have some time to look at questions 16 to 20.' },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen and answer questions 16 to 20.' },
    {
      who: 'supervisor',
      text: "Could you all have a look at the site plan in your pack? We're in Reception, at the bottom of the plan, in the middle. When you walk out of the reception door, you're facing north, towards the warehouse, and there's a short path in front of you that leads up to the main path.",
    },
    {
      who: 'supervisor',
      text: "The first place you'll go every day is the lockers. As you come out of Reception, they're in the building straight away on your left. Leave your coat and bag there before you start.",
      q: [16],
    },
    {
      who: 'supervisor',
      text: "The building on your right as you come out is the drivers' rest room. That's only for lorry drivers.",
    },
    {
      who: 'supervisor',
      text: "Now, walk up to the main path and turn right. Keep going past the drivers' rest room, and right at the end of the path, also on your right, is the canteen. It's open twenty-four hours.",
      q: [17],
    },
    {
      who: 'supervisor',
      text: "Directly opposite the canteen, on the other side of the path, is the first-aid room. If you have any kind of accident, however small, report it there.",
      q: [18],
    },
    {
      who: 'supervisor',
      text: "The building behind it, in the top corner, is the site manager's office.",
    },
    {
      who: 'supervisor',
      text: "Now, if you go back the other way along the main path, you'll pass the warehouse on your right, and at the far western end, still on your right, is the loading bay. It's the building right next to the path. The one further back, in the corner, is the recycling store.",
      q: [19],
    },
    {
      who: 'supervisor',
      text: "Finally, if the fire alarm goes, leave by the nearest exit and go straight to the assembly point. That's the grassy area across the path from the loading bay, in the bottom left-hand corner of the site.",
      q: [20],
    },
    {
      who: 'supervisor',
      text: "Don't go back for your things. Wait there until your team leader has checked your name.",
    },
    { who: 'supervisor', text: "OK, that's everything from me. Any questions before we go and meet your partners?" },
    { who: 'narrator', text: 'That is the end of Part 2. You now have some time to check your answers.' },
    { pause: 10 },
  ],
}
