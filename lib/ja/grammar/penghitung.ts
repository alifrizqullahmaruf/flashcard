/** A2.2 · counters (助数詞): つ, 人, 枚, 台, 回, 杯, 冊. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { fill, pick } from './make'

export const TOPIC = { slug: 'penghitung', title: 'Kata penghitung (助数詞)', summary: 'つ・人・枚・台・回・杯・冊: menghitung benda & orang' }

export const LESSON = `
Jepang memakai **kata penghitung** yang berbeda menurut jenis bendanya. Angka saja tidak cukup.

| Penghitung | Untuk | Contoh |
|---|---|---|
| 〜つ | benda umum (1–10) | ひとつ、ふたつ、みっつ、よっつ、いつつ |
| 〜人 | orang | ひとり、ふたり、さんにん、よにん |
| 〜枚 | benda tipis (kertas, baju, piring) | いちまい、にまい、さんまい |
| 〜台 | mesin & kendaraan | いちだい、にだい、さんだい |
| 〜回 | berapa kali | いっかい、にかい、さんかい |
| 〜杯 | minuman dalam cangkir/gelas | いっぱい、にはい、さんばい |
| 〜冊 | buku | いっさつ、にさつ、さんさつ |

- Bertanya: **いくつ** (benda umum), **何人[なんにん]** (orang), **何枚[なんまい]** (benda tipis), **何台[なんだい]** (mesin), **何回[なんかい]** (kali).
- Perhatikan bunyi: 一枚[いちまい] · 一杯[いっぱい] · 一回[いっかい].

~~~contoh
りんごを みっつ ください。 | Tolong beri tiga apel.
学生[がくせい]が さんにん います。 | Ada tiga siswa.
かみを にまい ください。 | Tolong beri dua lembar kertas.
一週間[いっしゅうかん]に にかい プールへ 行きます。 | Dalam seminggu saya ke kolam dua kali.
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'tsu', label: '〜つ & benda umum' },
    { id: 'orang-benda', label: '人・枚・台・杯・冊' },
    { id: 'tanya', label: 'Bertanya jumlah' },
  ],
  items: [
    pick('tsu', 'りんごを {{みっつ}} ください。', 'Tolong beri tiga apel.', ['みっつ', 'さんつ', 'みっかい', 'さんまい'], '三つ dibaca みっつ.'),
    pick('tsu', 'ビールを {{にはい}} ください。', 'Tolong beri dua gelas bir.', ['にはい', 'にまい', 'にだい', 'にほん'], '杯 (cangkir) → 二杯 にはい.'),
    pick('tsu', 'みかんが {{いつつ}} あります。', 'Ada lima jeruk.', ['いつつ', 'ごつ', 'ごまい', 'ごだい'], '五つ dibaca いつつ.'),
    pick('orang-benda', '学生[がくせい]が {{さんにん}} います。', 'Ada tiga siswa.', ['さんにん', 'さんまい', 'さんだい', 'さんさつ'], '人 untuk orang: 三人 さんにん.'),
    pick('orang-benda', 'かみを {{にまい}} ください。', 'Tolong beri dua lembar kertas.', ['にまい', 'にだい', 'にさつ', 'にはい'], '枚 untuk benda tipis.'),
    pick('orang-benda', '車[くるま]が {{さんだい}} あります。', 'Ada tiga mobil.', ['さんだい', 'さんまい', 'さんにん', 'さんさつ'], '台 untuk kendaraan/mesin.'),
    pick('orang-benda', '本[ほん]を {{ごさつ}} かります。', 'Saya meminjam lima buku.', ['ごさつ', 'ごまい', 'ごだい', 'ごにん'], '冊 untuk buku.'),
    pick('orang-benda', '一週間[いっしゅうかん]に {{にかい}} プールへ 行きます。', 'Dalam seminggu saya ke kolam dua kali.', ['にかい', 'にまい', 'にだい', 'にはい'], '回 untuk berapa kali.'),
    pick('tanya', 'みかんは {{いくつ}} ありますか。', 'Ada berapa jeruk?', ['いくつ', 'いくら', 'なんにん', 'なんだい'], 'いくつ untuk benda umum.'),
    pick('tanya', 'この へやに {{なんにん}} いますか。', 'Di kamar ini ada berapa orang?', ['なんにん', 'いくつ', 'なんまい', 'なんかい'], '何人 なんにん untuk orang.'),
    pick('tanya', 'かみは {{なんまい}} いりますか。', 'Butuh berapa lembar kertas?', ['なんまい', 'なんにん', 'なんだい', 'なんさつ'], '何枚 なんまい untuk benda tipis.'),
    fill('tanya', 'きってを {{さんまい}} ください。', 'Tolong beri tiga lembar perangko.', '三枚 dibaca さんまい; ketik dalam kana.', ['さんまい']),
  ],
}
