/** A2.2 · fixed expressions at work, by situation (JFT-Basic "Conversation & Expression"). Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { situation } from './make'

export const TOPIC = { slug: 'ungkapan', title: 'Ungkapan sopan di tempat kerja', summary: 'Salam, minta maaf, izin pulang, minta diperiksa' }

export const LESSON = `
Bagian **Percakapan & Ekspresi** JFT-Basic menguji apakah kamu tahu **apa yang diucapkan dalam situasi tertentu**. Di tempat kerja Jepang, ungkapan berikut dipakai setiap hari.

| Situasi | Ungkapan | Arti |
|---|---|---|
| mulai kerja / minta tolong | よろしくお願いします | mohon kerja samanya |
| bertemu atau berpisah dengan rekan | お疲れさまです / お疲れさまでした | terima kasih atas kerja kerasnya |
| pulang lebih dulu | お先に失礼します | saya pulang duluan |
| masuk / keluar ruangan | 失礼します | permisi |
| melakukan kesalahan | 申し訳ありません | mohon maaf (sangat sopan) |
| menerima perintah | 承知しました / かしこまりました | baik, saya mengerti |
| tidak dengar / tidak paham | もう一度お願いします | tolong ulangi |
| selesai, minta diperiksa | 確認をお願いします | mohon diperiksa |
| minta izin tidak masuk | 休ませてください | izinkan saya beristirahat |

- **すみません** cukup untuk kesalahan kecil; untuk kesalahan kerja pakai **申し訳ありません**.
- **かしこまりました** dipakai kepada pelanggan dan atasan; **わかりました** untuk rekan setara.

~~~contoh
お先に失礼します。 | osaki ni shitsurei shimasu · Saya pulang duluan, permisi.
終わりました。確認をお願いします。 | owarimashita. kakunin o onegai shimasu · Sudah selesai. Mohon diperiksa.
体調が悪いので、休ませてください。 | taichou ga warui node, yasumasete kudasai · Karena kurang sehat, izinkan saya tidak masuk.
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'salam', label: 'Salam kerja' },
    { id: 'minta', label: 'Maaf, izin, minta tolong' },
  ],
  items: [
    situation('salam', 'Kamu pulang lebih dulu dari rekan-rekanmu. Apa yang kamu katakan?', ['お先に失礼します', 'いただきます', 'いらっしゃいませ', 'おはようございます'], 'お先に失礼します', 'osaki ni shitsurei shimasu = saya pulang duluan.'),
    situation('salam', 'Rekan kerja pulang setelah selesai bekerja. Kamu menjawab …', ['お疲れさまでした', 'ごちそうさまでした', 'はじめまして', 'いってきます'], 'お疲れさまでした', 'otsukaresama deshita = terima kasih atas kerja kerasnya.'),
    situation('salam', 'Hari pertama bekerja, kamu memperkenalkan diri. Kalimat penutupnya …', ['よろしくお願いします', 'お先に失礼します', 'お疲れさまでした', 'かしこまりました'], 'よろしくお願いします', 'yoroshiku onegai shimasu = mohon kerja samanya.'),
    situation('salam', 'Kamu masuk ke ruangan atasan. Apa yang kamu katakan?', ['失礼します', 'ただいま', 'いただきます', 'おやすみなさい'], '失礼します', 'shitsurei shimasu = permisi.'),
    situation('salam', 'Pelanggan masuk ke toko tempatmu bekerja. Kamu berkata …', ['いらっしゃいませ', 'お先に失礼します', 'お疲れさまです', 'はじめまして'], 'いらっしゃいませ', 'irasshaimase = selamat datang.'),
    situation('minta', 'Kamu salah memasang suku cadang dan atasan menegurmu. Kamu berkata …', ['申し訳ありません', 'ありがとうございます', 'どういたしまして', 'お疲れさまです'], '申し訳ありません', 'moushiwake arimasen = mohon maaf (sangat sopan).'),
    situation('minta', 'Atasan memberi instruksi dan kamu mengerti. Jawaban yang sopan …', ['承知しました', 'わかりません', 'いただきます', 'すみません、ちょっと…'], '承知しました', 'shouchi shimashita = baik, saya mengerti.'),
    situation('minta', 'Instruksinya terlalu cepat dan kamu tidak menangkapnya. Kamu berkata …', ['もう一度お願いします', '承知しました', 'お先に失礼します', 'ごちそうさまでした'], 'もう一度お願いします', 'mou ichido onegai shimasu = tolong ulangi sekali lagi.'),
    situation('minta', 'Pekerjaanmu selesai dan kamu ingin atasan memeriksanya.', ['確認をお願いします', '休ませてください', 'お疲れさまでした', 'いらっしゃいませ'], '確認をお願いします', 'kakunin o onegai shimasu = mohon diperiksa.'),
    situation('minta', 'Kamu demam dan tidak bisa masuk kerja. Kamu menelepon dan berkata …', ['休ませてください', '確認をお願いします', 'お先に失礼します', 'よろしくお願いします'], '休ませてください', 'yasumasete kudasai = izinkan saya beristirahat (tidak masuk).'),
  ],
}
