/** A2.2 · conditions, guesses, purpose, change, hearsay, advice, giving & receiving. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { pick } from './make'

export const TOPIC = { slug: 'lanjut', title: 'Kalau, mungkin, supaya, katanya', summary: '〜たら・〜ば・〜かもしれない・〜ように・〜そうだ・〜てもらう' }

export const LESSON = `
Di level A2.2 kamu perlu memahami instruksi dan penjelasan yang lebih panjang: syarat, kemungkinan, tujuan, perubahan, dan bantuan dari orang lain.

| Pola | Arti | Contoh |
|---|---|---|
| 〜**たら** | kalau / setelah | 雨が降ったら、中止です |
| 〜**ば** | kalau (syarat) | 時間があれば、手伝います |
| 〜**かもしれません** | mungkin | 雨が降るかもしれません |
| 〜**ように** | supaya | 忘れないように、メモします |
| 〜**ようになりました** | sekarang sudah bisa | 漢字が読めるようになりました |
| 〜**そうです** | katanya | 田中さんは熱があるそうです |
| 〜た**ほうがいいです** | sebaiknya | 早く寝たほうがいいです |

### Memberi dan menerima bantuan
| Pola | Siapa yang membantu | Contoh |
|---|---|---|
| 〜て**くれました** | orang lain membantu **saya** | 先輩が教えてくれました |
| 〜て**もらいました** | saya **minta/menerima** bantuan | 部長に見てもらいました |
| 〜て**いただけませんか** | permintaan sangat sopan | 教えていただけませんか |

### Keadaan: 〜ています dan 〜てあります
- 窓が開い**ています** = jendelanya (dalam keadaan) terbuka.
- 書類が置い**てあります** = dokumennya sudah diletakkan (oleh seseorang, dengan sengaja).

~~~contoh
雨が降ったら、試合は中止です。 | ame ga futtara, shiai wa chuushi desu · Kalau hujan, pertandingannya dibatalkan.
先輩が仕事を教えてくれました。 | senpai ga shigoto o oshiete kuremashita · Senior mengajari saya pekerjaannya.
機械の使い方を教えていただけませんか。 | kikai no tsukaikata o oshiete itadakemasen ka · Bisakah Anda mengajari saya cara memakai mesin ini?
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'syarat', label: 'Syarat & kemungkinan' },
    { id: 'tujuan', label: 'Tujuan, perubahan, saran' },
    { id: 'bantuan', label: 'Memberi & menerima' },
  ],
  items: [
    pick('syarat', '雨[あめ]が降[ふ]っ{{たら}}、試合[しあい]は中止[ちゅうし]です。', 'Kalau hujan, pertandingannya dibatalkan.', ['たら', 'ても', 'て', 'たり'], 'Bentuk た + ら = kalau.'),
    pick('syarat', '時間[じかん]が{{あれば}}、手伝[てつだ]います。', 'Kalau ada waktu, saya akan membantu.', ['あれば', 'あっても', 'あるので', 'あって'], 'ある → あれば (bentuk ば).'),
    pick('syarat', '明日[あした]は雨[あめ]が降[ふ]る{{かもしれません}}。', 'Besok mungkin akan hujan.', ['かもしれません', 'そうです', 'ほうがいいです', 'ようになりました'], '〜かもしれません = mungkin.'),
    pick('syarat', '田中[たなか]さんは熱[ねつ]がある{{そうです}}。', 'Katanya Pak/Bu Tanaka demam.', ['そうです', 'かもしれません', 'ほうがいいです', 'ように'], 'Bentuk biasa + そうです = katanya (kabar dari orang lain).'),
    pick('tujuan', '忘[わす]れない{{ように}}、メモします。', 'Supaya tidak lupa, saya mencatat.', ['ように', 'ので', 'たら', 'のに'], '〜ように = supaya.'),
    pick('tujuan', '漢字[かんじ]が読[よ]める{{ようになりました}}。', 'Saya sudah bisa membaca kanji.', ['ようになりました', 'かもしれません', 'そうです', 'ことがあります'], 'Bentuk potensial + ようになりました = perubahan kemampuan.'),
    pick('tujuan', '日本語[にほんご]が上手[じょうず]に{{なりました}}。', 'Bahasa Jepang saya sudah menjadi lancar.', ['なりました', 'しました', 'ありました', 'いました'], 'Kata sifat な + に + なりました = menjadi.'),
    pick('tujuan', '早[はや]く寝[ね]た{{ほうがいいです}}よ。', 'Sebaiknya kamu tidur lebih awal.', ['ほうがいいです', 'かもしれません', 'そうです', 'ことがあります'], 'Bentuk た + ほうがいいです = sebaiknya.'),
    pick('bantuan', '部長[ぶちょう]に資料[しりょう]を見[み]{{てもらいました}}。', 'Saya meminta manajer memeriksa dokumennya.', ['てもらいました', 'てくれました', 'てあげました', 'ています'], 'Penerima bantuan = saya; pemberi ditandai に.'),
    pick('bantuan', '先輩[せんぱい]が仕事[しごと]を教[おし]え{{てくれました}}。', 'Senior mengajari saya pekerjaannya.', ['てくれました', 'てもらいました', 'てあげました', 'ておきました'], 'Orang lain (が) membantu saya → てくれました.'),
    pick('bantuan', '機械[きかい]の使[つか]い方[かた]を教[おし]え{{ていただけませんか}}。', 'Bisakah Anda mengajari saya cara memakai mesin ini?', ['ていただけませんか', 'てくれました', 'てもいいですか', 'てはいけません'], 'Permintaan paling sopan untuk atasan.'),
    pick('bantuan', '窓[まど]が開[あ]い{{ています}}。', 'Jendelanya (dalam keadaan) terbuka.', ['ています', 'てあります', 'てください', 'てから'], 'Kata kerja intransitif + ています = keadaan.'),
    pick('bantuan', '机[つくえ]の上[うえ]に書類[しょるい]が置[お]い{{てあります}}。', 'Dokumennya sudah diletakkan di atas meja.', ['てあります', 'ています', 'てください', 'てみます'], 'Kata kerja transitif + てあります = sudah disiapkan seseorang.'),
  ],
}
