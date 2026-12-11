/** A1 · adjectives: い and な forms, past and negative. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { fill, pick } from './make'

export const TOPIC = { slug: 'sifat', title: 'Kata sifat い & な', summary: 'Positif, negatif, lampau, dan sebelum kata benda' }

export const LESSON = `
Kata sifat Jepang dibagi dua kelompok. Bentuknya berubah untuk **negatif** dan **lampau**, dan aturannya berbeda.

| Kelompok | Positif | Negatif | Lampau | Lampau negatif |
|---|---|---|---|---|
| **い** | 高[たか]い | 高[たか]くない | 高[たか]かった | 高[たか]くなかった |
| **な** | 静[しず]か | 静[しず]かじゃない | 静[しず]かだった | 静[しず]かじゃなかった |

- Sebelum kata benda: **い** langsung menempel (高[たか]い 本[ほん]), **な** memakai な (静[しず]かな 部屋[へや]).
- **いい** tidak beraturan: よくない · よかった · よくなかった.
- **好き・きらい・上手・下手** termasuk kata sifat **な**: 日本語[にほんご]が 好[す]きです.

~~~contoh
この 本[ほん]は 高[たか]いです。 | Buku ini mahal.
この 部屋[へや]は 静[しず]かじゃないです。 | Kamar ini tidak tenang.
昨日[きのう]は 寒[さむ]かったです。 | Kemarin dingin.
日本語[にほんご]が 好[す]きです。 | Saya suka bahasa Jepang.
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'i', label: 'Kata sifat い' },
    { id: 'na', label: 'Kata sifat な' },
    { id: 'lampau', label: 'Lampau & negatif' },
  ],
  items: [
    pick('i', 'この かばんは {{高[たか]い}}です。', 'Tas ini mahal.', ['高い', '高くない', '静か', '静かな'], 'い-adjective tetap memakai い sebelum です.'),
    pick('i', 'この へやは {{ひろい}}です。', 'Kamar ini luas.', ['ひろい', 'ひろくない', 'ひろかった', 'ひろいだ'], 'い-adjective positif: ひろい + です.'),
    pick('i', 'この 本[ほん]は {{おもしろくない}}です。', 'Buku ini tidak menarik.', ['おもしろい', 'おもしろくない', 'おもしろかった', 'おもしろいじゃない'], 'Negatif い-adjective: buang い, tambah くない.'),
    pick('i', 'きのうの テストは {{むずかしかった}}です。', 'Tes kemarin sulit.', ['むずかしい', 'むずかしくない', 'むずかしかった', 'むずかしいだった'], 'Lampau い-adjective: buang い, tambah かった.'),
    pick('i', 'この スープは {{あつくない}}です。', 'Sup ini tidak panas.', ['あつい', 'あつくない', 'あつかった', 'あついじゃない'], 'あつい → あつくない.'),
    pick('na', 'この へやは {{しずか}}です。', 'Kamar ini tenang.', ['しずか', 'しずかな', 'しずかの', 'しずかだ'], 'な-adjective sebelum です tetap tanpa な.'),
    pick('na', 'あの 人[ひと]は とても {{しんせつ}}です。', 'Orang itu sangat baik.', ['しんせつ', 'しんせつな', 'しんせつだ', 'しんせつに'], 'しんせつ + です (な hilang sebelum です).'),
    pick('na', 'ここは {{しずかな}} こうえんです。', 'Di sini taman yang tenang.', ['しずか', 'しずかな', 'しずかの', 'しずかだ'], 'Sebelum kata benda, な-adjective memakai な.'),
    pick('na', '日本語[にほんご]が {{すき}}です。', 'Saya suka bahasa Jepang.', ['すき', 'すきな', 'すきだ', 'すきに'], '好き adalah kata sifat な; sebelum です tanpa な.'),
    pick('lampau', 'きのうは {{さむかった}}です。', 'Kemarin dingin.', ['さむい', 'さむくない', 'さむかった', 'さむいだった'], 'さむい → さむかった.'),
    pick('lampau', 'この へやは {{しずかじゃない}}です。', 'Kamar ini tidak tenang.', ['しずか', 'しずかじゃない', 'しずかだった', 'しずかな'], 'Negatif な-adjective: じゃない.'),
    pick('lampau', 'きのうの パーティーは {{たのしかった}}です。', 'Pesta kemarin menyenangkan.', ['たのしい', 'たのしくない', 'たのしかった', 'たのしいだった'], 'たのしい → たのしかった.'),
    fill('lampau', 'この 本[ほん]は {{たかくない}}です。', 'Buku ini tidak mahal.', 'たかい → たかくない (ketik dalam kana).', ['たかくない']),
    fill('lampau', 'あの 店[みせ]は {{しずかじゃない}}です。', 'Toko itu tidak tenang.', 'な-adjective negatif: しずか + じゃない.', ['しずかじゃない', 'しずかではない']),
  ],
}
