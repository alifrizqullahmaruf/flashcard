import type { Dialog } from '@/lib/learn/dialog'

const kleinwoerter: Dialog[] = [
  {
    title: 'Bertemu teman di jalan',
    scene: 'Rizky bertemu Anna di depan kampus dan bertanya ke mana dia pergi.',
    a: { name: 'Rizky', voice: 'm' },
    b: { name: 'Anna', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hallo Anna! Wohin gehst du?', id: 'Halo Anna! Kamu mau ke mana?' },
      { who: 'b', text: 'Ich fahre mit dem Bus in die Stadt. Und du?', id: 'Aku naik bus ke kota. Kalau kamu?' },
      { who: 'a', text: 'Ich gehe zum Sport. Warum fährst du in die Stadt?', id: 'Aku mau olahraga. Kenapa kamu ke kota?' },
      { who: 'b', text: 'Ich brauche noch etwas für die Party von Lisa.', id: 'Aku masih perlu sesuatu untuk pesta Lisa.' },
      { who: 'a', text: 'Ach ja! Wann beginnt die Party denn?', id: 'Oh iya! Pestanya mulai jam berapa?' },
      { who: 'b', text: 'Schon um sieben Uhr, bei Lisa zu Hause.', id: 'Jam tujuh sudah mulai, di rumah Lisa.' },
      { who: 'a', text: 'Wer kommt noch?', id: 'Siapa lagi yang datang?' },
      { who: 'b', text: 'Nur Freunde aus dem Kurs. Vielleicht auch Tom.', id: 'Hanya teman-teman dari kursus. Mungkin juga Tom.' },
      { who: 'a', text: 'Leider habe ich bis acht Uhr Training. Aber dann komme ich natürlich!', id: 'Sayangnya aku latihan sampai jam delapan. Tapi setelah itu tentu aku datang!' },
    ],
  },
  {
    title: 'Bertanya jalan ke stasiun',
    scene: 'Dewi tersesat di kota dan bertanya kepada Pak Schulz di jalan.',
    a: { name: 'Dewi', voice: 'f' },
    b: { name: 'Herr Schulz', voice: 'm' },
    lines: [
      { who: 'a', text: 'Entschuldigung, wo ist der Bahnhof?', id: 'Permisi, di mana stasiun kereta?' },
      { who: 'b', text: 'Der Bahnhof? Gehen Sie hier geradeaus bis zur Ampel.', id: 'Stasiun? Jalan lurus dari sini sampai lampu lalu lintas.' },
      { who: 'a', text: 'Und dann? Links oder rechts?', id: 'Lalu? Ke kiri atau ke kanan?' },
      { who: 'b', text: 'Nicht links, sondern rechts. Der Bahnhof ist neben der Post.', id: 'Bukan ke kiri, tapi ke kanan. Stasiunnya di sebelah kantor pos.' },
      { who: 'a', text: 'Wie weit ist das? Kann ich zu Fuß gehen?', id: 'Seberapa jauh? Bisakah saya jalan kaki?' },
      { who: 'b', text: 'Ja, nur zehn Minuten. Woher kommen Sie?', id: 'Ya, hanya sepuluh menit. Anda berasal dari mana?' },
      { who: 'a', text: 'Ich komme aus Indonesien. Ich wohne seit einem Monat in Köln.', id: 'Saya dari Indonesia. Saya sudah sebulan tinggal di Köln.' },
      { who: 'b', text: 'Schön! Und wohin fahren Sie heute?', id: 'Bagus! Lalu hari ini Anda mau ke mana?' },
      { who: 'a', text: 'Nach Bonn, zu meiner Freundin. Ich fahre sehr gern mit dem Zug.', id: 'Ke Bonn, ke rumah teman saya. Saya suka sekali naik kereta.' },
      { who: 'b', text: 'Gute Reise! Vor dem Bahnhof gibt es auch ein Café.', id: 'Selamat jalan! Di depan stasiun juga ada kafe.' },
    ],
  },
]

export default kleinwoerter
