import type { GroupCatalog } from '@/lib/learn/card-groups'
import { convertRows, flattenRows, GOJUON, DAKUTEN, YOON, type KanaRow } from './kana'

function kanaGroups(script: 'hiragana' | 'katakana', plus: boolean) {
  const terms = (rows: KanaRow[]) => flattenRows(convertRows(rows, script)).map((cell) => cell.kana)
  if (plus) return [
    { slug: 'dakuten-g-z-d', title: 'Dakuten G, Z & D', terms: terms(DAKUTEN.slice(0, 3)) },
    { slug: 'dakuten-b-handakuten-p', title: 'Dakuten B & handakuten P', terms: terms(DAKUTEN.slice(3)) },
    { slug: 'yoon-ky-sh-ch', title: 'Yōon KY, SH & CH', terms: terms(YOON.slice(0, 3)) },
    { slug: 'yoon-ny-hy-my-ry', title: 'Yōon NY, HY, MY & RY', terms: terms(YOON.slice(3, 7)) },
    { slug: 'yoon-gy-j-by-py', title: 'Yōon GY, J, BY & PY', terms: terms(YOON.slice(7)) },
  ]
  return [
    { slug: 'vokal-baris-k', title: 'Vokal & baris K', terms: terms(GOJUON.slice(0, 2)) },
    { slug: 'baris-s-t', title: 'Baris S & T', terms: terms(GOJUON.slice(2, 4)) },
    { slug: 'baris-n-h', title: 'Baris N & H', terms: terms(GOJUON.slice(4, 6)) },
    { slug: 'baris-m-y', title: 'Baris M & Y', terms: terms(GOJUON.slice(6, 8)) },
    { slug: 'baris-r-w-n-akhir', title: 'Baris R, W & N akhir', terms: terms(GOJUON.slice(8)) },
  ]
}

export const JA_GROUPS: GroupCatalog = {
  'kana/hiragana': kanaGroups('hiragana', false),
  'kana/hiragana-plus': kanaGroups('hiragana', true),
  'kana/katakana': kanaGroups('katakana', false),
  'kana/katakana-plus': kanaGroups('katakana', true),
  'a1/salam': [
    {
      slug: 'salam-perkenalan', title: 'Salam & perkenalan',
      terms: ['おはようございます', 'こんにちは', 'こんばんは', 'はじめまして', 'よろしくお願いします'],
    },
    {
      slug: 'terima-kasih-maaf-tanggapan', title: 'Terima kasih, maaf & tanggapan',
      terms: ['ありがとうございます', 'すみません', 'はい', 'いいえ', '大丈夫です'],
    },
    {
      slug: 'ungkapan-di-rumah-saat-makan', title: 'Ungkapan di rumah & saat makan',
      terms: ['いただきます', 'ごちそうさまでした', 'おやすみなさい', 'いってきます', 'ただいま'],
    },
  ],
  'a1/angka-waktu': [
    {
      slug: 'angka-1-10', title: 'Angka 1–10',
      terms: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'],
    },
    {
      slug: 'ratusan-ribuan-puluhan-ribu', title: 'Ratusan, ribuan & puluhan ribu',
      terms: ['百', '千', '万'],
    },
    {
      slug: 'hari-akhir-pekan', title: 'Hari & akhir pekan',
      terms: ['今日', '明日', '昨日', '毎日', '月曜日', '日曜日', '週末'],
    },
    {
      slug: 'jam-waktu-dalam-sehari', title: 'Jam & waktu dalam sehari',
      terms: ['午前', '午後', '何時', '半'],
    },
  ],
  'a1/orang': [
    {
      slug: 'keluarga-sebutan-orang-tua', title: 'Keluarga & sebutan orang tua',
      terms: ['家族', '父', '母', 'お父さん', 'お母さん'],
    },
    {
      slug: 'saudara-anak', title: 'Saudara & anak',
      terms: ['兄', '姉', '弟', '妹', '子ども'],
    },
    {
      slug: 'teman-orang-profesi', title: 'Teman, orang & profesi',
      terms: ['友だち', '男の人', '女の人', '先生', '会社員', '学生'],
    },
  ],
  'a1/makan-belanja': [
    {
      slug: 'makanan-bahan-pangan', title: 'Makanan & bahan pangan',
      terms: ['ご飯', '肉', '魚', '野菜', '果物', '卵'],
    },
    {
      slug: 'roti-minuman-rasa', title: 'Roti, minuman & rasa',
      terms: ['お茶', '牛乳', 'パン', 'おいしい'],
    },
    {
      slug: 'toko-harga-permintaan', title: 'Toko, harga & permintaan',
      terms: ['店', 'コンビニ', 'いくら', '円', '高い', '安い', 'ください'],
    },
  ],
  'a1/kanji-dasar': [
    {
      slug: 'alam-benda-langit', title: 'Alam & benda langit',
      terms: ['日', '月', '水', '木', '山', '川'],
    },
    {
      slug: 'orang-anggota-tubuh', title: 'Orang & anggota tubuh',
      terms: ['人', '口', '目', '手', '足'],
    },
    {
      slug: 'ukuran-posisi-arah', title: 'Ukuran, posisi & arah',
      terms: ['大きい', '小さい', '上', '下', '右', '左'],
    },
    {
      slug: 'uang-pintu-kereta', title: 'Uang, pintu & kereta',
      terms: ['お金', '入口', '出口', '駅', '電車'],
    },
  ],
  'a21/kerja': [
    {
      slug: 'tempat-rekan-kerja', title: 'Tempat & rekan kerja',
      terms: ['仕事', '会社', '工場', '上司', '同僚'],
    },
    {
      slug: 'gaji-waktu-kerja-libur', title: 'Gaji, waktu kerja & libur',
      terms: ['給料', '休み', '残業', '遅刻'],
    },
    {
      slug: 'rapat-dokumen-laporan', title: 'Rapat, dokumen & laporan',
      terms: ['会議', '説明', '書類', '確認する', '報告する'],
    },
    {
      slug: 'perlengkapan-kebersihan', title: 'Perlengkapan & kebersihan',
      terms: ['制服', '道具', '掃除', '片付ける'],
    },
  ],
  'a21/kesehatan': [
    {
      slug: 'berobat-pendaftaran', title: 'Berobat & pendaftaran',
      terms: ['病院', '医者', '薬', '保険証', '受付'],
    },
    {
      slug: 'gejala-bagian-tubuh-istirahat', title: 'Gejala, bagian tubuh & istirahat',
      terms: ['熱', '頭', 'お腹', '痛い', '風邪', 'けが', 'せき', '気分が悪い', '休む'],
    },
  ],
  'a21/kata-kerja': [
    {
      slug: 'pergi-datang-menunggu', title: 'Pergi, datang & menunggu',
      terms: ['行く', '来る', '帰る', '待つ'],
    },
    {
      slug: 'kegiatan-sehari-hari-kerja', title: 'Kegiatan sehari-hari & kerja',
      terms: ['食べる', '飲む', '買う', '働く', '使う', '始まる', '終わる'],
    },
    {
      slug: 'komunikasi-belajar', title: 'Komunikasi & belajar',
      terms: ['見る', '聞く', '話す', '読む', '書く', '教える', '覚える'],
    },
  ],
  'a21/transportasi': [
    {
      slug: 'kendaraan-tiket-transit', title: 'Kendaraan, tiket & transit',
      terms: ['バス', '切符', '乗る', '降りる', '乗り換え', '自転車', '空港'],
    },
    {
      slug: 'jalan-persimpangan-peta', title: 'Jalan, persimpangan & peta',
      terms: ['道', '信号', '交差点', '地図'],
    },
    {
      slug: 'petunjuk-arah-jarak', title: 'Petunjuk arah & jarak',
      terms: ['まっすぐ', '曲がる', '近い', '遠い'],
    },
  ],
  'a22/keselamatan': [
    {
      slug: 'bencana-evakuasi-bantuan-darurat', title: 'Bencana, evakuasi & bantuan darurat',
      terms: ['地震', '火事', '台風', '避難', '非常口', '救急車', '警察'],
    },
    {
      slug: 'peringatan-larangan', title: 'Peringatan & larangan',
      terms: ['危ない', '注意', '禁止', '立入禁止'],
    },
    {
      slug: 'keselamatan-alat-pelindung', title: 'Keselamatan & alat pelindung',
      terms: ['安全', 'ヘルメット', '手袋', '気をつける'],
    },
  ],
  'a22/layanan': [
    {
      slug: 'layanan-umum-reservasi-transfer', title: 'Layanan umum, reservasi & transfer',
      terms: ['市役所', '郵便局', '銀行', '予約', '振り込み'],
    },
    {
      slug: 'alamat-dokumen-administrasi', title: 'Alamat, dokumen & administrasi',
      terms: ['住所', '在留カード', '申込書', '手続き'],
    },
    {
      slug: 'rumah-lingkungan-sampah', title: 'Rumah, lingkungan & sampah',
      terms: ['家賃', 'ごみ', '燃えるごみ', '引っ越し', '近所'],
    },
  ],
  'a22/ungkapan-kerja': [
    {
      slug: 'salam-permisi-permintaan-maaf', title: 'Salam, permisi & permintaan maaf',
      terms: ['お疲れさまです', 'お先に失礼します', '申し訳ありません', '失礼します', 'いらっしゃいませ'],
    },
    {
      slug: 'permintaan-jawaban-sopan', title: 'Permintaan & jawaban sopan',
      terms: ['少々お待ちください', 'もう一度お願いします', '承知しました', 'かしこまりました', 'お願いします'],
    },
  ],
}
