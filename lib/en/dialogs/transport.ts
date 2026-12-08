import type { Dialog } from '@/lib/learn/dialog'

const transport: Dialog[] = [
  {
    title: 'Membeli tiket kereta',
    scene: 'Fajar membeli tiket di loket stasiun York untuk pergi ke Edinburgh.',
    a: { name: 'Fajar', voice: 'm' },
    b: { name: 'Karen', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hello, could I have a ticket to Edinburgh, please?', id: 'Halo, boleh saya beli tiket ke Edinburgh?' },
      { who: 'b', text: 'Single or return?', id: 'Sekali jalan atau pulang-pergi?' },
      { who: 'a', text: 'A return ticket, please. I’m coming back on Sunday.', id: 'Pulang-pergi. Saya kembali hari Minggu.' },
      { who: 'b', text: 'If you travel after half past nine, it’s off-peak, so it’s much cheaper. Have you got a railcard?', id: 'Kalau berangkat setelah pukul setengah sepuluh, itu di luar jam sibuk, jadi jauh lebih murah. Anda punya railcard?' },
      { who: 'a', text: 'Yes, a student one. Is there a direct train, or do I need to change trains?', id: 'Ya, yang untuk pelajar. Apakah ada kereta langsung, atau saya perlu ganti kereta?' },
      { who: 'b', text: 'It’s direct. The next one departs at nine forty from platform three.', id: 'Langsung. Kereta berikutnya berangkat pukul sembilan empat puluh dari peron tiga.' },
      { who: 'a', text: 'Is it on time? I heard there’s a strike this week.', id: 'Apakah tepat waktu? Saya dengar ada mogok minggu ini.' },
      { who: 'b', text: 'The strike is on Thursday. Today there’s just a small delay of about ten minutes.', id: 'Mogoknya hari Kamis. Hari ini hanya ada keterlambatan kecil sekitar sepuluh menit.' },
      { who: 'a', text: 'That’s fine. How long is the journey?', id: 'Tidak apa-apa. Perjalanannya berapa lama?' },
      { who: 'b', text: 'About two and a half hours. Keep your ticket, because the ticket inspector will check it.', id: 'Sekitar dua setengah jam. Simpan tiket Anda, karena petugas pemeriksa tiket akan mengeceknya.' },
      { who: 'a', text: 'Thanks. And which carriage is the quiet one?', id: 'Terima kasih. Gerbong yang tenang yang mana?' },
      { who: 'b', text: 'Carriage A, at the front of the train.', id: 'Gerbong A, di bagian depan kereta.' },
    ],
  },
  {
    title: 'Menanyakan arah',
    scene: 'Anna tersesat di Cambridge dan bertanya arah ke museum kepada seorang pria.',
    a: { name: 'Anna', voice: 'f' },
    b: { name: 'Peter', voice: 'm' },
    lines: [
      { who: 'a', text: 'Excuse me, I think I’m lost. How do I get to the Fitzwilliam Museum?', id: 'Permisi, sepertinya saya tersesat. Bagaimana cara ke Museum Fitzwilliam?' },
      { who: 'b', text: 'It’s not far. Go straight on along this road until you reach the traffic lights.', id: 'Tidak jauh. Jalan terus menyusuri jalan ini sampai Anda tiba di lampu lalu lintas.' },
      { who: 'a', text: 'Straight on to the traffic lights. Then what?', id: 'Lurus sampai lampu lalu lintas. Lalu?' },
      { who: 'b', text: 'Turn left there, and use the pedestrian crossing to get across the road.', id: 'Di sana belok kiri, lalu pakai penyeberangan pejalan kaki untuk menyeberang jalan.' },
      { who: 'a', text: 'How far is it on foot?', id: 'Kalau jalan kaki berapa jauh?' },
      { who: 'b', text: 'About ten minutes. You’ll go past a church, and the museum is opposite a small park.', id: 'Sekitar sepuluh menit. Anda akan melewati gereja, dan museumnya di seberang taman kecil.' },
      { who: 'a', text: 'Is there a bus stop nearby? My feet hurt.', id: 'Apakah ada halte bus di dekat sini? Kaki saya sakit.' },
      { who: 'b', text: 'There’s one on the corner, but at rush hour the traffic is terrible. Walking is faster.', id: 'Ada satu di sudut jalan, tapi di jam sibuk lalu lintasnya parah. Jalan kaki lebih cepat.' },
      { who: 'a', text: 'And be careful of the cyclists here, right?', id: 'Dan hati-hati dengan pesepeda di sini, ya?' },
      { who: 'b', text: 'Yes! Stay on the pavement, not in the cycle lane.', id: 'Ya! Tetap di trotoar, jangan di jalur sepeda.' },
      { who: 'a', text: 'Thank you so much for the directions.', id: 'Terima kasih banyak atas petunjuk arahnya.' },
    ],
  },
]

export default transport
