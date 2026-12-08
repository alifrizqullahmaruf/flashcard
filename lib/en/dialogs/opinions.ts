import type { Dialog } from '@/lib/learn/dialog'

const opinions: Dialog[] = [
  {
    title: 'Membahas topik esai IELTS',
    scene: 'Sinta dan tutornya, Mark, membahas topik esai tentang bekerja dari rumah.',
    a: { name: 'Mark', voice: 'm' },
    b: { name: 'Sinta', voice: 'f' },
    lines: [
      { who: 'a', text: 'Today’s essay asks whether working from home does more harm than good. What’s your opinion?', id: 'Esai hari ini menanyakan apakah bekerja dari rumah lebih banyak merugikan daripada menguntungkan. Apa pendapatmu?' },
      { who: 'b', text: 'Personally, I’m in favour of it. In my experience, people are more productive at home.', id: 'Secara pribadi, aku mendukungnya. Dari pengalamanku, orang lebih produktif di rumah.' },
      { who: 'a', text: 'That’s a valid point, but you need evidence. Can you think of an example?', id: 'Itu poin yang masuk akal, tapi kamu butuh bukti. Bisa kamu pikirkan contohnya?' },
      { who: 'b', text: 'Workers save hours of travel every week, so they have more time and energy.', id: 'Pekerja menghemat berjam-jam perjalanan setiap minggu, jadi mereka punya lebih banyak waktu dan tenaga.' },
      { who: 'a', text: 'Good. Now, what’s the main disadvantage?', id: 'Bagus. Sekarang, apa kerugian utamanya?' },
      { who: 'b', text: 'People can feel lonely, and that may have an impact on their mental health in the long run.', id: 'Orang bisa merasa kesepian, dan itu bisa berdampak pada kesehatan mental mereka dalam jangka panjang.' },
      { who: 'a', text: 'Exactly. A strong essay should weigh up both sides before you give your stance.', id: 'Tepat. Esai yang kuat harus menimbang kedua sisi sebelum kamu menyatakan sikapmu.' },
      { who: 'b', text: 'So in the introduction I explain the topic, and in the conclusion I say what I think?', id: 'Jadi di pendahuluan aku menjelaskan topiknya, dan di kesimpulan aku menyatakan pendapatku?' },
      { who: 'a', text: 'Yes. You could write, on balance, I believe the benefits outweigh the drawbacks.', id: 'Ya. Kamu bisa menulis, secara keseluruhan, saya percaya manfaatnya lebih besar daripada kekurangannya.' },
      { who: 'b', text: 'And I should avoid a generalisation like everyone hates the office.', id: 'Dan aku harus menghindari generalisasi seperti semua orang benci kantor.' },
      { who: 'a', text: 'Absolutely. Say a growing number of people prefer it instead. It sounds much more convincing.', id: 'Betul sekali. Sebaliknya, katakan semakin banyak orang lebih menyukainya. Itu terdengar jauh lebih meyakinkan.' },
    ],
  },
  {
    title: 'Debat soal larangan mobil',
    scene: 'Arif dan Emily berdebat tentang rencana kota melarang mobil masuk ke pusat kota.',
    a: { name: 'Emily', voice: 'f' },
    b: { name: 'Arif', voice: 'm' },
    lines: [
      { who: 'a', text: 'Did you hear the council wants to ban cars from the city centre? It’s quite controversial.', id: 'Kamu dengar dewan kota mau melarang mobil di pusat kota? Itu cukup kontroversial.' },
      { who: 'b', text: 'I know. To be honest, I have mixed feelings about it.', id: 'Aku tahu. Jujur saja, perasaanku campur aduk soal itu.' },
      { who: 'a', text: 'I’m convinced it’s a good idea. Cleaner air would make a difference to everyone.', id: 'Aku yakin itu ide bagus. Udara yang lebih bersih akan membawa perubahan bagi semua orang.' },
      { who: 'b', text: 'While it is true that pollution is harmful to our health, shops in the centre might lose customers.', id: 'Memang benar polusi berbahaya bagi kesehatan kita, tapi toko-toko di pusat kota bisa kehilangan pelanggan.' },
      { who: 'a', text: 'That’s the argument the critics use, but I think they underestimate how many people walk or cycle.', id: 'Itu argumen yang dipakai para pengkritik, tapi menurutku mereka meremehkan berapa banyak orang yang berjalan kaki atau bersepeda.' },
      { who: 'b', text: 'Maybe. But it depends on the person. Older people might be better off with a car.', id: 'Mungkin. Tapi tergantung orangnya. Orang yang lebih tua mungkin lebih baik dengan mobil.' },
      { who: 'a', text: 'The council should take that into account, of course. Free buses could be an alternative to driving.', id: 'Tentu dewan kota harus mempertimbangkan itu. Bus gratis bisa jadi alternatif selain menyetir.' },
      { who: 'b', text: 'That’s a realistic solution. So perhaps we can reach a compromise.', id: 'Itu solusi yang realistis. Jadi mungkin kita bisa mencapai kompromi.' },
      { who: 'a', text: 'Exactly. I’m not against drivers. I just think air quality should be the top priority.', id: 'Tepat. Aku tidak menentang pengemudi. Aku hanya berpikir kualitas udara harus jadi prioritas utama.' },
      { who: 'b', text: 'Well, it’s a good topic for a debate. You almost convinced me.', id: 'Yah, ini topik yang bagus untuk debat. Kamu hampir meyakinkanku.' },
    ],
  },
]

export default opinions
