import type { Dialog } from '@/lib/learn/dialog'

const environment: Dialog[] = [
  {
    title: 'Ngobrol soal cuaca',
    scene: 'Andi dan tetangganya, Margaret, bertemu di depan rumah pada suatu pagi musim gugur di Leeds.',
    a: { name: 'Margaret', voice: 'f' },
    b: { name: 'Andi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Morning, Andi! Bit chilly today, isn’t it?', id: 'Pagi, Andi! Agak dingin hari ini, ya?' },
      { who: 'b', text: 'Very! In Jakarta the temperature is never below twenty-five degrees Celsius.', id: 'Sangat! Di Jakarta suhunya tidak pernah di bawah dua puluh lima derajat Celsius.' },
      { who: 'a', text: 'You’ll have to get used to it. Autumn here is usually wet and windy.', id: 'Kamu harus membiasakan diri. Musim gugur di sini biasanya basah dan berangin.' },
      { who: 'b', text: 'I’ve noticed. Yesterday it was sunny in the morning, then it poured all afternoon.', id: 'Aku sudah sadar. Kemarin pagi cerah, lalu hujan deras sepanjang sore.' },
      { who: 'a', text: 'That’s British weather for you. Did you see the forecast for the weekend?', id: 'Begitulah cuaca Inggris. Kamu sudah lihat prakiraan cuaca untuk akhir pekan?' },
      { who: 'b', text: 'Yes, there’s a weather warning. They said there might be a storm with thunder and lightning.', id: 'Ya, ada peringatan cuaca. Katanya mungkin ada badai dengan guntur dan petir.' },
      { who: 'a', text: 'And frost at night, so the roads could be icy. Drive carefully.', id: 'Dan ada embun beku di malam hari, jadi jalanan bisa licin. Hati-hati menyetir.' },
      { who: 'b', text: 'I will. Is the winter very cold here?', id: 'Pasti. Apakah musim dinginnya sangat dingin di sini?' },
      { who: 'a', text: 'It can be freezing, and we sometimes get snow in January. But summer is quite mild.', id: 'Bisa sangat dingin, dan kadang turun salju di bulan Januari. Tapi musim panasnya cukup sejuk.' },
      { who: 'b', text: 'Mild is good. I don’t miss the humid air at home at all.', id: 'Sejuk itu bagus. Aku sama sekali tidak rindu udara lembap di kampung halaman.' },
    ],
  },
  {
    title: 'Kampanye lingkungan di kantor',
    scene: 'Rapat singkat antara Fajar dan rekan kerjanya, Chloe, tentang cara membuat kantor lebih ramah lingkungan.',
    a: { name: 'Chloe', voice: 'f' },
    b: { name: 'Fajar', voice: 'm' },
    lines: [
      { who: 'a', text: 'So, the company wants to reach net zero by twenty thirty-five. Any ideas?', id: 'Jadi, perusahaan ingin mencapai net zero pada tahun dua ribu tiga puluh lima. Ada ide?' },
      { who: 'b', text: 'First, we should reduce our energy consumption. The lights are on all night.', id: 'Pertama, kita harus mengurangi pemakaian energi. Lampunya menyala sepanjang malam.' },
      { who: 'a', text: 'Good point. We could also put solar panels on the roof and switch to renewable energy.', id: 'Poin bagus. Kita juga bisa memasang panel surya di atap dan beralih ke energi terbarukan.' },
      { who: 'b', text: 'That would really cut our carbon footprint. What about all the plastic in the kitchen?', id: 'Itu akan sangat mengurangi jejak karbon kita. Bagaimana dengan semua plastik di dapur?' },
      { who: 'a', text: 'Yes, we use far too many single-use cups. They all end up in landfill.', id: 'Ya, kita memakai terlalu banyak gelas sekali pakai. Semuanya berakhir di tempat pembuangan sampah.' },
      { who: 'b', text: 'Let’s give everyone a reusable bottle and put recycling bins on every floor.', id: 'Ayo beri semua orang botol yang bisa dipakai ulang dan taruh tempat sampah daur ulang di setiap lantai.' },
      { who: 'a', text: 'Great. And the cleaning products should be eco-friendly. Some of them contain harmful chemicals.', id: 'Bagus. Dan produk pembersihnya harus ramah lingkungan. Beberapa mengandung bahan kimia berbahaya.' },
      { who: 'b', text: 'Agreed. Many staff also drive to work, which adds to air pollution.', id: 'Setuju. Banyak staf juga menyetir ke kantor, yang menambah polusi udara.' },
      { who: 'a', text: 'Maybe we could offer a cycle scheme. Fewer cars means lower emissions.', id: 'Mungkin kita bisa menawarkan program sepeda. Lebih sedikit mobil berarti emisi lebih rendah.' },
      { who: 'b', text: 'I’ll write up a plan. Small changes can have a big impact on the environment.', id: 'Aku akan menyusun rencananya. Perubahan kecil bisa berdampak besar pada lingkungan.' },
    ],
  },
]

export default environment
