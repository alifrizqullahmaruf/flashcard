/**
 * Short everyday conversations per Japanese deck ("Dialog" tab on a deck page).
 * Lines are written in kana so the shared word matching can highlight the deck's words
 * (each word's reading is matched as a substring; see lib/learn/dialog.ts).
 * Romaji adds word spacing and uses the spoken forms of particles such as wa, o and e.
 * The audio generator and device fallback both use speech, with standard Japanese spelling and punctuation.
 */
import type { Dialog, DialogLine } from '@/lib/learn/dialog'

type JapaneseDialog = Omit<Dialog, 'lines'> & { lines: (DialogLine & { romaji: string; speech: string })[] }

export const DIALOGS: Record<string, JapaneseDialog[]> = {
  salam: [
    {
      title: 'Pagi di kantor',
      scene: 'Pagi hari, dua rekan kerja bertemu di kantor.',
      a: { name: 'アリ', voice: 'm' },
      b: { name: 'たなか', voice: 'f' },
      lines: [
        { who: 'a', text: 'おはようございます。', speech: 'おはようございます。', romaji: 'Ohayou gozaimasu.', id: 'Selamat pagi.' },
        { who: 'b', text: 'おはようございます。げんきですか。', speech: 'おはようございます。元気ですか？', romaji: 'Ohayou gozaimasu. Genki desu ka?', id: 'Selamat pagi. Apa kabar?' },
        { who: 'a', text: 'はい、げんきです。ありがとうございます。', speech: 'はい、元気です。ありがとうございます。', romaji: 'Hai, genki desu. Arigatou gozaimasu.', id: 'Ya, sehat. Terima kasih.' },
        { who: 'b', text: 'じゃあ、しごとを はじめましょう。', speech: 'じゃあ、仕事を始めましょう。', romaji: 'Jaa, shigoto o hajimemashou.', id: 'Baik, mari mulai bekerja.' },
        { who: 'a', text: 'すみません、ちょっと まってください。', speech: 'すみません、ちょっと待ってください。', romaji: 'Sumimasen, chotto matte kudasai.', id: 'Permisi, tolong tunggu sebentar.' },
        { who: 'b', text: 'はい、どうぞ。', speech: 'はい、どうぞ。', romaji: 'Hai, douzo.', id: 'Ya, silakan.' },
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
        { who: 'a', text: 'すみません、いま なんじですか。', speech: 'すみません、今何時ですか？', romaji: 'Sumimasen, ima nanji desu ka?', id: 'Permisi, sekarang jam berapa?' },
        { who: 'b', text: 'さんじはんです。', speech: '三時半です。', romaji: 'Sanji han desu.', id: 'Jam setengah empat.' },
        { who: 'a', text: 'ありがとうございます。じゃあ、あした あいましょう。', speech: 'ありがとうございます。じゃあ、明日会いましょう。', romaji: 'Arigatou gozaimasu. Jaa, ashita aimashou.', id: 'Terima kasih. Kalau begitu, mari bertemu besok.' },
        { who: 'b', text: 'はい。あしたの ごごは ひまです。', speech: 'はい。明日の午後は暇です。', romaji: 'Hai. Ashita no gogo wa hima desu.', id: 'Ya. Besok sore saya luang.' },
        { who: 'a', text: 'じゃあ、ごご さんじに。', speech: 'じゃあ、午後三時に。', romaji: 'Jaa, gogo sanji ni.', id: 'Kalau begitu, jam tiga sore.' },
        { who: 'b', text: 'わかりました。また あした。', speech: '分かりました。また明日。', romaji: 'Wakarimashita. Mata ashita.', id: 'Baik. Sampai besok.' },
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
        { who: 'a', text: 'ごかぞくは どこに いますか。', speech: 'ご家族はどこにいますか？', romaji: 'Gokazoku wa doko ni imasu ka?', id: 'Keluarga Anda di mana?' },
        { who: 'b', text: 'かぞくは インドネシアに います。ははと いもうとが います。', speech: '家族はインドネシアにいます。母と妹がいます。', romaji: 'Kazoku wa Indoneshia ni imasu. Haha to imouto ga imasu.', id: 'Keluarga saya di Indonesia. Ada ibu dan adik perempuan.' },
        { who: 'a', text: 'おとうさんは？', speech: 'お父さんは？', romaji: 'Otousan wa?', id: 'Kalau ayah?' },
        { who: 'b', text: 'ちちは にほんの かいしゃで はたらいて います。', speech: '父は日本の会社で働いています。', romaji: 'Chichi wa Nihon no kaisha de hataraite imasu.', id: 'Ayah saya bekerja di perusahaan Jepang.' },
        { who: 'a', text: 'そうですか。ともだちも おおいですか。', speech: 'そうですか。友達も多いですか？', romaji: 'Sou desu ka. Tomodachi mo ooi desu ka?', id: 'Begitu ya. Temannya juga banyak?' },
        { who: 'b', text: 'はい、ともだちが たくさん います。', speech: 'はい、友達がたくさんいます。', romaji: 'Hai, tomodachi ga takusan imasu.', id: 'Ya, teman saya banyak.' },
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
        { who: 'a', text: 'すみません、この パンは いくらですか。', speech: 'すみません、このパンはいくらですか？', romaji: 'Sumimasen, kono pan wa ikura desu ka?', id: 'Permisi, roti ini berapa harganya?' },
        { who: 'b', text: 'ひゃくえんです。', speech: '百円です。', romaji: 'Hyaku en desu.', id: 'Seratus yen.' },
        { who: 'a', text: 'じゃあ、パンを みっつ ください。', speech: 'じゃあ、パンを三つください。', romaji: 'Jaa, pan o mittsu kudasai.', id: 'Kalau begitu, tolong tiga roti.' },
        { who: 'b', text: 'はい。さんびゃくえんです。', speech: 'はい。三百円です。', romaji: 'Hai. Sanbyaku en desu.', id: 'Baik. Tiga ratus yen.' },
        { who: 'a', text: 'おちゃも ください。', speech: 'お茶もください。', romaji: 'Ocha mo kudasai.', id: 'Tehnya juga, tolong.' },
        { who: 'b', text: 'はい、どうぞ。', speech: 'はい、どうぞ。', romaji: 'Hai, douzo.', id: 'Ya, silakan.' },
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
        { who: 'a', text: 'すみません、えきは どこですか。', speech: 'すみません、駅はどこですか？', romaji: 'Sumimasen, eki wa doko desu ka?', id: 'Permisi, di mana stasiun?' },
        { who: 'b', text: 'みぎに まがって ください。いりぐちは あちらです。', speech: '右に曲がってください。入り口はあちらです。', romaji: 'Migi ni magatte kudasai. Iriguchi wa achira desu.', id: 'Tolong belok kanan. Pintu masuknya di sana.' },
        { who: 'a', text: 'でんしゃは どこですか。', speech: '電車はどこですか？', romaji: 'Densha wa doko desu ka?', id: 'Kalau keretanya di mana?' },
        { who: 'b', text: 'えきの したです。', speech: '駅の下です。', romaji: 'Eki no shita desu.', id: 'Di bawah stasiun.' },
        { who: 'a', text: 'ありがとうございます。', speech: 'ありがとうございます。', romaji: 'Arigatou gozaimasu.', id: 'Terima kasih.' },
        { who: 'b', text: 'どういたしまして。', speech: 'どういたしまして。', romaji: 'Dou itashimashite.', id: 'Tidak apa-apa.' },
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
        { who: 'a', text: 'おはようございます。きょうから この しごとを します。', speech: 'おはようございます。今日からこの仕事をします。', romaji: 'Ohayou gozaimasu. Kyou kara kono shigoto o shimasu.', id: 'Selamat pagi. Mulai hari ini saya mengerjakan pekerjaan ini.' },
        { who: 'b', text: 'よろしく。わからない ことが あったら、じょうしに きいて ください。', speech: 'よろしく。分からないことがあったら、上司に聞いてください。', romaji: 'Yoroshiku. Wakaranai koto ga attara, joushi ni kiite kudasai.', id: 'Baik. Kalau ada yang tidak dimengerti, tanyakan kepada atasan.' },
        { who: 'a', text: 'はい。かいぎは なんじから ですか。', speech: 'はい。会議は何時からですか？', romaji: 'Hai. Kaigi wa nanji kara desu ka?', id: 'Ya. Rapat mulai jam berapa?' },
        { who: 'b', text: 'さんじからです。どうりょうと いっしょに いって ください。', speech: '三時からです。同僚と一緒に行ってください。', romaji: 'Sanji kara desu. Douryou to issho ni itte kudasai.', id: 'Dari jam tiga. Pergilah bersama rekan kerja.' },
        { who: 'a', text: 'わかりました。しょるいは どこですか。', speech: '分かりました。書類はどこですか？', romaji: 'Wakarimashita. Shorui wa doko desu ka?', id: 'Baik. Dokumennya di mana?' },
        { who: 'b', text: 'つくえの うえです。おわったら、ほうこくして ください。', speech: '机の上です。終わったら、報告してください。', romaji: 'Tsukue no ue desu. Owattara, houkoku shite kudasai.', id: 'Di atas meja. Kalau selesai, tolong laporkan.' },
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
        { who: 'a', text: 'すみません、あたまが いたいです。', speech: 'すみません、頭が痛いです。', romaji: 'Sumimasen, atama ga itai desu.', id: 'Permisi, kepala saya sakit.' },
        { who: 'b', text: 'ねつは ありますか。', speech: '熱はありますか？', romaji: 'Netsu wa arimasu ka?', id: 'Apakah demam?' },
        { who: 'a', text: 'はい、すこし あります。それから、せきも でます。', speech: 'はい、少しあります。それから、咳も出ます。', romaji: 'Hai, sukoshi arimasu. Sorekara, seki mo demasu.', id: 'Ya, sedikit. Selain itu, batuk juga.' },
        { who: 'b', text: 'ほけんしょうを みせて ください。', speech: '保険証を見せてください。', romaji: 'Hokenshou o misete kudasai.', id: 'Tolong tunjukkan kartu asuransi.' },
        { who: 'a', text: 'はい、どうぞ。', speech: 'はい、どうぞ。', romaji: 'Hai, douzo.', id: 'Ya, ini.' },
        { who: 'b', text: 'くすりを だします。やすんで ください。', speech: '薬を出します。休んでください。', romaji: 'Kusuri o dashimasu. Yasunde kudasai.', id: 'Saya beri obat. Tolong istirahat.' },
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
        { who: 'a', text: 'あした なにを しますか。', speech: '明日何をしますか？', romaji: 'Ashita nani o shimasu ka?', id: 'Besok mau melakukan apa?' },
        { who: 'b', text: 'あさ、パンを たべる。それから、ほんを よむ。', speech: '朝、パンを食べる。それから、本を読む。', romaji: 'Asa, pan o taberu. Sorekara, hon o yomu.', id: 'Pagi makan roti. Setelah itu membaca buku.' },
        { who: 'a', text: 'わたしは ともだちと はなす。', speech: '私は友達と話す。', romaji: 'Watashi wa tomodachi to hanasu.', id: 'Saya bicara dengan teman.' },
        { who: 'b', text: 'いいですね。わたしも おんがくを きく。', speech: 'いいですね。私も音楽を聞く。', romaji: 'Ii desu ne. Watashi mo ongaku o kiku.', id: 'Bagus ya. Saya juga mendengarkan musik.' },
        { who: 'a', text: 'あとで、みずを のむ。', speech: '後で、水を飲む。', romaji: 'Ato de, mizu o nomu.', id: 'Nanti saya minum air.' },
        { who: 'b', text: 'じゃあ、また あした。', speech: 'じゃあ、また明日。', romaji: 'Jaa, mata ashita.', id: 'Kalau begitu, sampai besok.' },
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
        { who: 'a', text: 'すみません、くうこうまで バスで いきますか。', speech: 'すみません、空港までバスで行きますか？', romaji: 'Sumimasen, kuukou made basu de ikimasu ka?', id: 'Permisi, apakah ke bandara naik bus?' },
        { who: 'b', text: 'はい。この バスは くうこうへ いきます。', speech: 'はい。このバスは空港へ行きます。', romaji: 'Hai. Kono basu wa kuukou e ikimasu.', id: 'Ya. Bus ini pergi ke bandara.' },
        { who: 'a', text: 'きっぷは いくらですか。', speech: '切符はいくらですか？', romaji: 'Kippu wa ikura desu ka?', id: 'Tiketnya berapa?' },
        { who: 'b', text: 'せんえんです。', speech: '千円です。', romaji: 'Sen en desu.', id: 'Seribu yen.' },
        { who: 'a', text: 'くうこうは えきから ちかいですか。', speech: '空港は駅から近いですか？', romaji: 'Kuukou wa eki kara chikai desu ka?', id: 'Apakah bandara dekat dari stasiun?' },
        { who: 'b', text: 'いいえ、すこし とおいです。', speech: 'いいえ、少し遠いです。', romaji: 'Iie, sukoshi tooi desu.', id: 'Tidak, agak jauh.' },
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
        { who: 'a', text: 'あぶない！ここは たちいりきんしです。', speech: '危ない！ここは立ち入り禁止です。', romaji: 'Abunai! Koko wa tachiiri kinshi desu.', id: 'Bahaya! Di sini dilarang masuk.' },
        { who: 'b', text: 'すみません。ちゅういします。', speech: 'すみません。注意します。', romaji: 'Sumimasen. Chuui shimasu.', id: 'Maaf. Saya akan berhati-hati.' },
        { who: 'a', text: 'ヘルメットと てぶくろを してください。', speech: 'ヘルメットと手袋をしてください。', romaji: 'Herumetto to tebukuro o shite kudasai.', id: 'Tolong pakai helm dan sarung tangan.' },
        { who: 'b', text: 'はい。ここは あんぜんですか。', speech: 'はい。ここは安全ですか？', romaji: 'Hai. Koko wa anzen desu ka?', id: 'Ya. Apakah di sini aman?' },
        { who: 'a', text: 'いいえ、まだ あぶないです。', speech: 'いいえ、まだ危ないです。', romaji: 'Iie, mada abunai desu.', id: 'Tidak, masih berbahaya.' },
        { who: 'b', text: 'わかりました。ありがとうございます。', speech: '分かりました。ありがとうございます。', romaji: 'Wakarimashita. Arigatou gozaimasu.', id: 'Mengerti. Terima kasih.' },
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
        { who: 'a', text: 'すみません、じゅうしょを かえたいです。', speech: 'すみません、住所を変えたいです。', romaji: 'Sumimasen, juusho o kaetai desu.', id: 'Permisi, saya ingin mengubah alamat.' },
        { who: 'b', text: 'では、この もうしこみしょに かいて ください。', speech: 'では、この申し込み書に書いてください。', romaji: 'Dewa, kono moushikomisho ni kaite kudasai.', id: 'Kalau begitu, tolong isi formulir ini.' },
        { who: 'a', text: 'ざいりゅうカードも いりますか。', speech: '在留カードも要りますか？', romaji: 'Zairyuu kaado mo irimasu ka?', id: 'Apakah kartu izin tinggal juga diperlukan?' },
        { who: 'b', text: 'はい。てつづきは あちらです。', speech: 'はい。手続きはあちらです。', romaji: 'Hai. Tetsuzuki wa achira desu.', id: 'Ya. Prosedurnya di sana.' },
        { who: 'a', text: 'ありがとうございます。ぎんこうは どこですか。', speech: 'ありがとうございます。銀行はどこですか？', romaji: 'Arigatou gozaimasu. Ginkou wa doko desu ka?', id: 'Terima kasih. Di mana bank?' },
        { who: 'b', text: 'えきの まえです。', speech: '駅の前です。', romaji: 'Eki no mae desu.', id: 'Di depan stasiun.' },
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
        { who: 'a', text: 'おさきにしつれいします。', speech: 'お先に失礼します。', romaji: 'Osaki ni shitsurei shimasu.', id: 'Saya pulang duluan, permisi.' },
        { who: 'b', text: 'おつかれさまです。', speech: 'お疲れさまです。', romaji: 'Otsukaresama desu.', id: 'Terima kasih atas kerja kerasnya.' },
        { who: 'a', text: 'あしたの かいぎの しょるいは ここに おきます。', speech: '明日の会議の書類はここに置きます。', romaji: 'Ashita no kaigi no shorui wa koko ni okimasu.', id: 'Dokumen rapat besok saya taruh di sini.' },
        { who: 'b', text: 'はい、かくにんします。おつかれさまです。', speech: 'はい、確認します。お疲れさまです。', romaji: 'Hai, kakunin shimasu. Otsukaresama desu.', id: 'Ya, saya periksa. Terima kasih kerjanya.' },
        { who: 'a', text: 'では、しつれいします。', speech: 'では、失礼します。', romaji: 'Dewa, shitsurei shimasu.', id: 'Kalau begitu, permisi.' },
        { who: 'b', text: 'また あした。', speech: 'また明日。', romaji: 'Mata ashita.', id: 'Sampai besok.' },
      ],
    },
  ],
}
