import type { Dialog } from '@/lib/learn/dialog'

const food: Dialog[] = [
  {
    title: 'Pesan meja di restoran',
    scene: 'Rina menelepon sebuah restoran di Manchester untuk makan malam ulang tahun temannya.',
    a: { name: 'Tom', voice: 'm' },
    b: { name: 'Rina', voice: 'f' },
    lines: [
      { who: 'a', text: 'Good afternoon, The Green Kitchen. How can I help?', id: 'Selamat siang, The Green Kitchen. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hi, I’d like to book a table for six on Friday evening, please.', id: 'Halo, saya ingin memesan meja untuk enam orang hari Jumat malam.' },
      { who: 'a', text: 'Of course. Is half past seven all right?', id: 'Tentu. Apakah pukul setengah delapan bisa?' },
      { who: 'b', text: 'Perfect. Two of us are vegetarian. Do you have many options on the menu?', id: 'Pas sekali. Dua orang dari kami vegetarian. Apakah ada banyak pilihan di menu?' },
      { who: 'a', text: 'Yes, about half of our dishes are vegetarian, and we have a vegan curry as well.', id: 'Ya, sekitar separuh hidangan kami vegetarian, dan kami juga punya kari vegan.' },
      { who: 'b', text: 'Great. And is your chicken halal? One friend doesn’t eat pork.', id: 'Bagus. Dan apakah ayamnya halal? Satu teman tidak makan daging babi.' },
      { who: 'a', text: 'All our chicken and lamb is halal. Are there any other dietary requirements?', id: 'Semua ayam dan daging domba kami halal. Ada pantangan makanan lain?' },
      { who: 'b', text: 'Yes, my friend is allergic to nuts.', id: 'Ya, teman saya alergi kacang.' },
      { who: 'a', text: 'No problem. I’ll tell the chef, and the waiter can check every ingredient with you.', id: 'Tidak masalah. Saya akan memberi tahu koki, dan pelayan bisa mengecek setiap bahan bersama Anda.' },
      { who: 'b', text: 'Thank you. It’s her birthday, so we might order a dessert with a candle.', id: 'Terima kasih. Hari itu ulang tahunnya, jadi kami mungkin memesan hidangan penutup dengan lilin.' },
      { who: 'a', text: 'Lovely. Could I take a name and a phone number for the booking?', id: 'Bagus sekali. Boleh saya catat nama dan nomor telepon untuk pemesanannya?' },
    ],
  },
  {
    title: 'Membayar tagihan',
    scene: 'Budi dan rekan kerjanya, Emma, selesai makan siang di sebuah pub di London.',
    a: { name: 'Emma', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'How was your fish? It looked delicious.', id: 'Bagaimana ikanmu? Kelihatannya enak sekali.' },
      { who: 'b', text: 'Really tasty, but the portion was huge. I’m completely full.', id: 'Enak sekali, tapi porsinya besar. Aku benar-benar kenyang.' },
      { who: 'a', text: 'Same here. My pie was a bit bland, though. It needed more salt.', id: 'Sama. Tapi pai-ku agak hambar. Perlu lebih banyak garam.' },
      { who: 'b', text: 'Should we ask the waitress for the bill?', id: 'Bagaimana kalau kita minta bon ke pelayan?' },
      { who: 'a', text: 'Yes, I have a meeting at two. Shall we split the bill?', id: 'Ya, aku ada rapat jam dua. Kita bagi tagihannya?' },
      { who: 'b', text: 'Sure. Do we need to leave a tip as well?', id: 'Boleh. Apakah kita perlu memberi tip juga?' },
      { who: 'a', text: 'Let me check. Oh, a service charge of twelve and a half per cent is already included.', id: 'Sebentar aku cek. Oh, biaya layanan dua belas setengah persen sudah termasuk.' },
      { who: 'b', text: 'Then that’s fine. In Indonesia we don’t always tip in restaurants.', id: 'Kalau begitu tidak apa-apa. Di Indonesia kami tidak selalu memberi tip di restoran.' },
      { who: 'a', text: 'Are you taking your leftovers home? You could heat them up for dinner.', id: 'Sisa makananmu mau dibawa pulang? Kamu bisa memanaskannya untuk makan malam.' },
      { who: 'b', text: 'Good idea. Then I don’t have to cook tonight.', id: 'Ide bagus. Jadi aku tidak perlu memasak malam ini.' },
    ],
  },
]

export default food
