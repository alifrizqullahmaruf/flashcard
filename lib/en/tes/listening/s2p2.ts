/**
 * Set 2, Part 2 — a volunteer coordinator welcomes new volunteers at a community hospital.
 * Spec: docs/plans/ielts-roadmap/04-spec-listening.md
 *
 * Map: the listener stands at the main entrance (bottom), facing north up the entrance corridor
 * towards the lifts. Left = west (smaller x), right = east (larger x).
 */
import type { Part } from './types'

export const PART: Part = {
  n: 2,
  context:
    'Koordinator relawan sebuah rumah sakit komunitas menyambut relawan baru: menjelaskan denah lantai dasar, lalu tugas setiap peran relawan.',
  speakers: {
    coordinator: { name: 'Coordinator', voice: 'm1' },
  },
  groups: [
    {
      kind: 'map',
      instruction: 'Label the plan below. Write the correct letter, A–H, next to Questions 11–15.',
      title: 'Westbrook Community Hospital — ground floor',
      map: {
        w: 360,
        h: 260,
        shapes: [
          // corridors (drawn underneath)
          { x: 10, y: 100, w: 340, h: 30, kind: 'path' },
          { x: 155, y: 130, w: 50, h: 110, kind: 'path' },
          // north side of the main corridor
          { x: 10, y: 10, w: 105, h: 85, kind: 'room', letter: 'A' },
          { x: 125, y: 10, w: 110, h: 85, kind: 'room', label: 'Lifts' },
          { x: 245, y: 10, w: 50, h: 85, kind: 'room', letter: 'B' },
          { x: 300, y: 10, w: 50, h: 85, kind: 'room', letter: 'C' },
          // south side, west of the entrance corridor
          { x: 10, y: 135, w: 65, h: 105, kind: 'room', letter: 'D' },
          { x: 80, y: 135, w: 70, h: 50, kind: 'room', letter: 'E' },
          { x: 80, y: 190, w: 70, h: 50, kind: 'room', label: 'Reception' },
          // south side, east of the entrance corridor
          { x: 210, y: 135, w: 70, h: 50, kind: 'room', letter: 'F' },
          { x: 210, y: 190, w: 70, h: 50, kind: 'room', letter: 'G' },
          { x: 285, y: 135, w: 65, h: 105, kind: 'room', letter: 'H' },
        ],
        labels: [
          { x: 180, y: 232, text: 'You are here' },
          { x: 180, y: 254, text: 'Main entrance', bold: true },
          { x: 340, y: 254, text: 'N ↑', bold: true },
        ],
      },
      items: [
        {
          n: 11,
          text: 'Café',
          answer: 'G',
          explain:
            'Masuk dari pintu utama, ruang pertama di kiri adalah resepsionis, dan tepat di seberangnya (di kanan) adalah kafe.',
        },
        {
          n: 12,
          text: 'Pharmacy',
          answer: 'F',
          explain:
            'Setelah kafe, pintu berikutnya di kanan adalah apotek. Ruang di kiri tepat setelah resepsionis (E) adalah lokasi lama apotek, sudah pindah.',
        },
        {
          n: 13,
          text: 'Volunteer office',
          answer: 'D',
          explain:
            'Di depan lift belok kiri, jalan sampai ujung; pintu terakhir di sebelah kiri adalah kantor relawan.',
        },
        {
          n: 14,
          text: 'Quiet room',
          answer: 'A',
          explain:
            'Quiet room ada tepat di seberang koridor dari kantor relawan, yaitu ruang di sisi utara ujung barat.',
        },
        {
          n: 15,
          text: 'X-ray',
          answer: 'C',
          explain:
            'Dari lift belok kanan; ada dua pintu di kiri. Pintu pertama ruang tunggu rawat jalan, pintu kedua di pojok adalah X-ray.',
        },
      ],
    },
    {
      kind: 'match',
      instruction:
        'What does the coordinator say about each volunteer role? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 16–20.',
      prompt: 'Volunteer roles',
      options: [
        'needs people who can speak another language',
        'involves working with children',
        'requires a medical check',
        'involves handling money',
        'takes place only in the mornings',
        'is suitable for people who cannot stand for long',
        'will not begin until the spring',
      ],
      items: [
        {
          n: 16,
          text: 'Welcome desk',
          answer: 'A',
          explain:
            'Meja penyambutan butuh orang yang bisa lebih dari satu bahasa (more than one language). Uang tidak dipegang, jadi bukan D.',
        },
        {
          n: 17,
          text: 'Ward companion',
          answer: 'C',
          explain:
            'Pendamping bangsal harus ke occupational health dulu untuk cek kesehatan dan vaksin. Bukan E (jam kunjungan siang–sore) dan bukan B (hanya bangsal dewasa).',
        },
        {
          n: 18,
          text: 'Café',
          answer: 'D',
          explain:
            'Relawan kafe memegang mesin kasir dan menerima uang tunai maupun kartu. Bukan F karena mereka berdiri hampir sepanjang shift.',
        },
        {
          n: 19,
          text: 'Garden team',
          answer: 'G',
          explain:
            'Tim kebun libur selama musim dingin dan baru mulai lagi bulan Maret (musim semi). Cek kesehatan tidak diperlukan, jadi bukan C.',
        },
        {
          n: 20,
          text: 'Hospital radio',
          answer: 'F',
          explain:
            'Radio dikerjakan sambil duduk di studio, cocok bagi yang sulit berdiri lama. Relawannya baru tiga orang, dan tidak perlu pengalaman.',
        },
      ],
    },
  ],
  script: [
    {
      who: 'narrator',
      text: 'Part 2. You will hear a volunteer coordinator welcoming a group of new volunteers to a community hospital. First, you have some time to look at questions 11 to 15.',
    },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 11 to 15.' },
    {
      who: 'coordinator',
      text: "Good morning, everyone, and welcome to Westbrook Community Hospital. My name's Graham, and I coordinate the volunteer programme here. First of all, thank you. You've given up a Saturday morning to be here, and we really do appreciate it.",
    },
    {
      who: 'coordinator',
      text: "I'll start with a quick look at the ground floor, because that's where most of you will be working, and then I'll say a bit about the different roles. You should all have a plan of the ground floor in your welcome pack.",
    },
    {
      who: 'coordinator',
      text: "So, you've just come in through the main entrance, and you're standing at the bottom of the entrance corridor, facing the lifts at the far end. The first room on your left is the main reception. And directly opposite reception, on your right, is the café. Your volunteer badge gets you ten per cent off there, so that's worth remembering.",
      q: [11],
    },
    {
      who: 'coordinator',
      text: "If you carry on up the corridor past the café, the next door on the right is the pharmacy. Now, some of the older signs still point to the room on the left, just past reception. That's where the pharmacy used to be, but it moved last spring. So if a patient asks you, please send them to the right-hand side.",
      q: [12],
    },
    {
      who: 'coordinator',
      text: "At the top of the entrance corridor you'll reach the lifts, and the main corridor, which runs right across the building. Turn left there and walk all the way along to the end. The very last door on your left is the volunteer office. That's where you sign in and out every time you come, and it's where you'll find me most days.",
      q: [13],
    },
    {
      who: 'coordinator',
      text: "Directly across the corridor from the volunteer office, there's a room we call the quiet room. It's used by people of all faiths, and by anyone who just needs a few minutes away from the noise, staff included. So please keep your voices down when you go past.",
      q: [14],
    },
    {
      who: 'coordinator',
      text: "Finally, if you go back to the lifts and turn right instead, you'll see two doors on your left. The first one is the outpatients waiting area. The second one, right in the corner, is X-ray. Patients often get those two mixed up, because the outpatients sign is quite small, so do help them if they look lost. Oh, and the door at the end on the right is for staff only.",
      q: [15],
    },
    {
      who: 'narrator',
      text: 'Before the talk continues, you have some time to look at questions 16 to 20.',
    },
    { pause: 20 },
    { who: 'narrator', text: 'Now listen and answer questions 16 to 20.' },
    {
      who: 'coordinator',
      text: "Right. You've all told us which role you'd like, but there's still time to change your mind, so let me say a little about each one.",
    },
    {
      who: 'coordinator',
      text: "Welcome desk volunteers work alongside the reception staff, helping people find their way around. You won't handle any money. If someone asks about paying for parking, just point them to the machines outside. What we really need on the desk at the moment is people who speak more than one language. Quite a few of our patients don't have English as their first language, so if you speak Polish, Arabic, Portuguese or anything else, please let me know.",
      q: [16],
    },
    {
      who: 'coordinator',
      text: "Ward companions spend time with patients on the wards, chatting, reading to them, or helping at mealtimes. You'll be on the adult wards only. The children's ward has its own play team. Mornings are busy with the doctors' rounds, so companions come in the afternoons and early evenings. And before you start, you'll need an appointment with occupational health. That's a short check on your health and your vaccinations, because you'll be close to patients who may be quite unwell.",
      q: [17],
    },
    {
      who: 'coordinator',
      text: "Next, the café. All the profit goes back into the hospital. It's busy, and you'll be on your feet for most of the shift. You'll be serving food and drinks and working the till, taking cash and card payments, so we'll give you a short training session on that before your first shift.",
      q: [18],
    },
    {
      who: 'coordinator',
      text: "Then there's the garden team, who look after the courtyard and the flower beds by the car park. You don't need the health check for that one, as you won't be going onto the wards. It's a lovely job, but the team doesn't meet over the winter. They'll get going again in March, so if you've chosen gardening, I'm afraid you've got a bit of a wait.",
      q: [19],
    },
    {
      who: 'coordinator',
      text: "And last, hospital radio. Lots of people ask about it, but we've only got three volunteers on it at the moment, so we'd love a few more. You'll choose the music, take requests from patients and do the odd short interview. It's all done from a little studio, sitting down, so if standing for long periods is difficult for you, it's ideal. And you don't need any experience, or even a nice voice!",
      q: [20],
    },
    {
      who: 'coordinator',
      text: "OK, that's everything for now. In a moment we'll do a quick tour, starting with the volunteer office, so you can collect your badges.",
    },
    {
      who: 'narrator',
      text: 'That is the end of Part 2. You now have some time to check your answers.',
    },
    { pause: 10 },
  ],
}
