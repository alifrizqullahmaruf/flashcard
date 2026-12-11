/**
 * Short everyday conversations per Japanese deck ("Dialog" tab on a deck page).
 * Lines are written in kana so the shared word matching can highlight the deck's words
 * (each word's reading is matched as a substring; see lib/learn/dialog.ts).
 * Audio: the device voice (ja-JP) reads each line; there is no recorded dialog audio yet.
 */
import type { Dialog } from '@/lib/learn/dialog'

export const DIALOGS: Record<string, Dialog[]> = {
  salam: [
    {
      title: 'Pagi di kantor',
      scene: 'Pagi hari, dua rekan kerja bertemu di kantor.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'たなか', voice: 'f' },
      lines: [
        { who: 'a', text: 'おはようございます。', id: 'Selamat pagi.' },
        { who: 'b', text: 'おはようございます。げんきですか。', id: 'Selamat pagi. Apa kabar?' },
        { who: 'a', text: 'はい、げんきです。ありがとうございます。', id: 'Ya, sehat. Terima kasih.' },
        { who: 'b', text: 'じゃあ、しごとを はじめましょう。', id: 'Baik, mari mulai bekerja.' },
        { who: 'a', text: 'すみません、ちょっと まってください。', id: 'Permisi, tolong tunggu sebentar.' },
        { who: 'b', text: 'はい、どうぞ。', id: 'Ya, silakan.' },
      ],
    },
  ],
  'angka-waktu': [
    {
      title: 'Janji bertemu',
      scene: 'Dua teman mengatur waktu bertemu besok.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'ゆき', voice: 'f' },
      lines: [
        { who: 'a', text: 'すみません、いま なんじですか。', id: 'Permisi, sekarang jam berapa?' },
        { who: 'b', text: 'さんじはんです。', id: 'Jam setengah empat.' },
        { who: 'a', text: 'ありがとうございます。じゃあ、あした あいましょう。', id: 'Terima kasih. Kalau begitu, mari bertemu besok.' },
        { who: 'b', text: 'はい。あしたの ごごは ひまです。', id: 'Ya. Besok sore saya luang.' },
        { who: 'a', text: 'じゃあ、ごご さんじに。', id: 'Kalau begitu, jam tiga sore.' },
        { who: 'b', text: 'わかりました。また あした。', id: 'Baik. Sampai besok.' },
      ],
    },
  ],
  orang: [
    {
      title: 'Bercerita tentang keluarga',
      scene: 'Dua rekan kerja membicarakan keluarga masing-masing.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'ゆき', voice: 'f' },
      lines: [
        { who: 'a', text: 'ごかぞくは どこに いますか。', id: 'Keluarga Anda di mana?' },
        { who: 'b', text: 'かぞくは インドネシアに います。ははと いもうとが います。', id: 'Keluarga saya di Indonesia. Ada ibu dan adik perempuan.' },
        { who: 'a', text: 'おとうさんは？', id: 'Kalau ayah?' },
        { who: 'b', text: 'ちちは にほんの かいしゃで はたらいて います。', id: 'Ayah saya bekerja di perusahaan Jepang.' },
        { who: 'a', text: 'そうですか。ともだちも おおいですか。', id: 'Begitu ya. Temannya juga banyak?' },
        { who: 'b', text: 'はい、ともだちが たくさん います。', id: 'Ya, teman saya banyak.' },
      ],
    },
  ],
  'makan-belanja': [
    {
      title: 'Di toko roti',
      scene: 'Seorang pelanggan membeli roti dan teh.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'みせの ひと', voice: 'f' },
      lines: [
        { who: 'a', text: 'すみません、この パンは いくらですか。', id: 'Permisi, roti ini berapa harganya?' },
        { who: 'b', text: 'ひゃくえんです。', id: 'Seratus yen.' },
        { who: 'a', text: 'じゃあ、パンを みっつ ください。', id: 'Kalau begitu, tolong tiga roti.' },
        { who: 'b', text: 'はい。さんびゃくえんです。', id: 'Baik. Tiga ratus yen.' },
        { who: 'a', text: 'おちゃも ください。', id: 'Tehnya juga, tolong.' },
        { who: 'b', text: 'はい、どうぞ。', id: 'Ya, silakan.' },
      ],
    },
  ],
  'kanji-dasar': [
    {
      title: 'Menanyakan arah',
      scene: 'Seorang pelancong mencari stasiun dan kereta.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'みちの ひと', voice: 'f' },
      lines: [
        { who: 'a', text: 'すみません、えきは どこですか。', id: 'Permisi, di mana stasiun?' },
        { who: 'b', text: 'みぎに まがって ください。いりぐちは あちらです。', id: 'Tolong belok kanan. Pintu masuknya di sana.' },
        { who: 'a', text: 'でんしゃは どこですか。', id: 'Kalau keretanya di mana?' },
        { who: 'b', text: 'えきの したです。', id: 'Di bawah stasiun.' },
        { who: 'a', text: 'ありがとうございます。', id: 'Terima kasih.' },
        { who: 'b', text: 'どういたしまして。', id: 'Tidak apa-apa.' },
      ],
    },
  ],
  kerja: [
    {
      title: 'Hari pertama bekerja',
      scene: 'Atasan menjelaskan pekerjaan kepada karyawan baru.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'ぶちょう', voice: 'f' },
      lines: [
        { who: 'a', text: 'おはようございます。きょうから この しごとを します。', id: 'Selamat pagi. Mulai hari ini saya mengerjakan pekerjaan ini.' },
        { who: 'b', text: 'よろしく。わからない ことが あったら、じょうしに きいて ください。', id: 'Baik. Kalau ada yang tidak dimengerti, tanyakan kepada atasan.' },
        { who: 'a', text: 'はい。かいぎは なんじから ですか。', id: 'Ya. Rapat mulai jam berapa?' },
        { who: 'b', text: 'さんじからです。どうりょうと いっしょに いって ください。', id: 'Dari jam tiga. Pergilah bersama rekan kerja.' },
        { who: 'a', text: 'わかりました。しょるいは どこですか。', id: 'Baik. Dokumennya di mana?' },
        { who: 'b', text: 'つくえの うえです。おわったら、ほうこくして ください。', id: 'Di atas meja. Kalau selesai, tolong laporkan.' },
      ],
    },
  ],
  kesehatan: [
    {
      title: 'Di rumah sakit',
      scene: 'Seorang pasien memeriksakan diri ke dokter.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'いしゃ', voice: 'f' },
      lines: [
        { who: 'a', text: 'すみません、あたまが いたいです。', id: 'Permisi, kepala saya sakit.' },
        { who: 'b', text: 'ねつは ありますか。', id: 'Apakah demam?' },
        { who: 'a', text: 'はい、すこし あります。それから、せきも でます。', id: 'Ya, sedikit. Selain itu, batuk juga.' },
        { who: 'b', text: 'ほけんしょうを みせて ください。', id: 'Tolong tunjukkan kartu asuransi.' },
        { who: 'a', text: 'はい、どうぞ。', id: 'Ya, ini.' },
        { who: 'b', text: 'くすりを だします。やすんで ください。', id: 'Saya beri obat. Tolong istirahat.' },
      ],
    },
  ],
  'kata-kerja': [
    {
      title: 'Rencana akhir pekan',
      scene: 'Dua teman bercerita tentang rencana besok.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'ゆき', voice: 'f' },
      lines: [
        { who: 'a', text: 'あした なにを しますか。', id: 'Besok mau melakukan apa?' },
        { who: 'b', text: 'あさ、パンを たべる。それから、ほんを よむ。', id: 'Pagi makan roti. Setelah itu membaca buku.' },
        { who: 'a', text: 'わたしは ともだちと はなす。', id: 'Saya bicara dengan teman.' },
        { who: 'b', text: 'いいですね。わたしも おんがくを きく。', id: 'Bagus ya. Saya juga mendengarkan musik.' },
        { who: 'a', text: 'あとで、みずを のむ。', id: 'Nanti saya minum air.' },
        { who: 'b', text: 'じゃあ、また あした。', id: 'Kalau begitu, sampai besok.' },
      ],
    },
  ],
  transportasi: [
    {
      title: 'Naik bus ke bandara',
      scene: 'Seorang pelancong bertanya di halte bus.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'うんてんしゅ', voice: 'f' },
      lines: [
        { who: 'a', text: 'すみません、くうこうまで バスで いきますか。', id: 'Permisi, apakah ke bandara naik bus?' },
        { who: 'b', text: 'はい。この バスは くうこうへ いきます。', id: 'Ya. Bus ini pergi ke bandara.' },
        { who: 'a', text: 'きっぷは いくらですか。', id: 'Tiketnya berapa?' },
        { who: 'b', text: 'せんえんです。', id: 'Seribu yen.' },
        { who: 'a', text: 'くうこうは えきから ちかいですか。', id: 'Apakah bandara dekat dari stasiun?' },
        { who: 'b', text: 'いいえ、すこし とおいです。', id: 'Tidak, agak jauh.' },
      ],
    },
  ],
  keselamatan: [
    {
      title: 'Di pabrik',
      scene: 'Seorang pekerja baru diingatkan soal keselamatan.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'せんぱい', voice: 'f' },
      lines: [
        { who: 'a', text: 'あぶない！ここは たちいりきんしです。', id: 'Bahaya! Di sini dilarang masuk.' },
        { who: 'b', text: 'すみません。ちゅういします。', id: 'Maaf. Saya akan berhati-hati.' },
        { who: 'a', text: 'ヘルメットと てぶくろを してください。', id: 'Tolong pakai helm dan sarung tangan.' },
        { who: 'b', text: 'はい。ここは あんぜんですか。', id: 'Ya. Apakah di sini aman?' },
        { who: 'a', text: 'いいえ、まだ あぶないです。', id: 'Tidak, masih berbahaya.' },
        { who: 'b', text: 'わかりました。ありがとうございます。', id: 'Mengerti. Terima kasih.' },
      ],
    },
  ],
  layanan: [
    {
      title: 'Di balai kota',
      scene: 'Seorang warga mengurus perubahan alamat.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'うけつけ', voice: 'f' },
      lines: [
        { who: 'a', text: 'すみません、じゅうしょを かえたいです。', id: 'Permisi, saya ingin mengubah alamat.' },
        { who: 'b', text: 'では、この もうしこみしょに かいて ください。', id: 'Kalau begitu, tolong isi formulir ini.' },
        { who: 'a', text: 'ざいりゅうカードも いりますか。', id: 'Apakah kartu izin tinggal juga diperlukan?' },
        { who: 'b', text: 'はい。てつづきは あちらです。', id: 'Ya. Prosedurnya di sana.' },
        { who: 'a', text: 'ありがとうございます。ぎんこうは どこですか。', id: 'Terima kasih. Di mana bank?' },
        { who: 'b', text: 'えきの まえです。', id: 'Di depan stasiun.' },
      ],
    },
  ],
  'ungkapan-kerja': [
    {
      title: 'Pulang kerja',
      scene: 'Dua rekan kerja berpamitan di akhir shift.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'たなか', voice: 'f' },
      lines: [
        { who: 'a', text: 'おさきにしつれいします。', id: 'Saya pulang duluan, permisi.' },
        { who: 'b', text: 'おつかれさまです。', id: 'Terima kasih atas kerja kerasnya.' },
        { who: 'a', text: 'あしたの かいぎの しょるいは ここに おきます。', id: 'Dokumen rapat besok saya taruh di sini.' },
        { who: 'b', text: 'はい、かくにんします。おつかれさまです。', id: 'Ya, saya periksa. Terima kasih kerjanya.' },
        { who: 'a', text: 'では、しつれいします。', id: 'Kalau begitu, permisi.' },
        { who: 'b', text: 'また あした。', id: 'Sampai besok.' },
      ],
    },
  ],
}
