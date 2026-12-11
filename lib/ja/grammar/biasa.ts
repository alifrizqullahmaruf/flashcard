/** A2.1 · plain form (普通形): the casual form used in reading and before と思います/から. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { fill, pick } from './make'

export const TOPIC = { slug: 'biasa', title: 'Bentuk biasa (普通形)', summary: '食べる・食べない・食べた・食べなかった untuk bacaan & percakapan santai' }

export const LESSON = `
JFT-Basic membaca **pengumuman dan cerita** yang sering memakai **bentuk biasa** (普通形), bukan bentuk です・ます. Bentuk ini juga dipakai sebelum と思います, から, ので, dan と.

|  | Positif | Negatif | Lampau | Lampau negatif |
|---|---|---|---|---|
| Kata kerja | 食[た]べる | 食[た]べない | 食[た]べた | 食[た]べなかった |
| い-adjective | 高[たか]い | 高[たか]くない | 高[たか]かった | 高[たか]くなかった |
| な-adjective | 静[しず]かだ | 静[しず]かじゃない | 静[しず]かだった | 静[しず]かじゃなかった |
| Kata benda | 学生[がくせい]だ | 学生[がくせい]じゃない | 学生[がくせい]だった | 学生[がくせい]じゃなかった |

- Kata kerja **godan**: 行[い]く → 行[い]かない · 行[い]った · 行[い]かなかった.
- **する** → しない · した · しなかった; **来[く]る** → 来[こ]ない · 来[き]た · 来[こ]なかった.
- Sebelum と思います dan から, pakai bentuk biasa: 雨[あめ]が 降[ふ]ると 思[おも]います.

~~~contoh
毎朝[まいあさ] パンを 食[た]べる。 | Setiap pagi saya makan roti.
きのう 映画[えいが]を 見[み]た。 | Kemarin saya menonton film.
あしたは 来[こ]ない。 | Besok saya tidak datang.
雨[あめ]が 降[ふ]ると 思[おも]います。 | Saya pikir akan hujan.
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'doushi', label: 'Kata kerja' },
    { id: 'meishi', label: 'Kata sifat & benda' },
    { id: 'tsukai', label: 'Sebelum と思います / から' },
  ],
  items: [
    pick('doushi', '毎朝[まいあさ] パンを {{食[た]べる}}。', 'Setiap pagi saya makan roti.', ['食べる', '食べない', '食べた', '食べなかった'], 'Bentuk kamus (positif sekarang) = 食べる.'),
    pick('doushi', 'きのう 映画[えいが]を {{見[み]た}}。', 'Kemarin saya menonton film.', ['見る', '見ない', '見た', '見なかった'], 'Lampau positif: 見る → 見た.'),
    pick('doushi', 'あしたは {{来[こ]ない}}。', 'Besok saya tidak datang.', ['来る', '来ない', '来た', '来なかった'], '来る → 来ない (dibaca こない).'),
    pick('doushi', '先週[せんしゅう]は どこも {{行[い]かなかった}}。', 'Minggu lalu saya tidak pergi ke mana-mana.', ['行く', '行かない', '行った', '行かなかった'], 'Lampau negatif godan: 行く → 行かなかった.'),
    fill('doushi', 'あした 早[はや]く {{おきる}}。', 'Besok saya bangun pagi.', 'Bentuk kamus: おきる (ketik dalam kana).', ['おきる']),
    pick('meishi', 'この へやは {{静[しず]かだ}}。', 'Kamar ini tenang.', ['静かだ', '静かじゃない', '静かだった', '静かじゃなかった'], 'な-adjective bentuk biasa positif memakai だ.'),
    pick('meishi', 'わたしは 学生[がくせい]{{じゃない}}。', 'Saya bukan pelajar.', ['だ', 'じゃない', 'だった', 'じゃなかった'], 'Kata benda negatif: じゃない.'),
    pick('meishi', 'きのうは {{寒[さむ]かった}}。', 'Kemarin dingin.', ['寒い', '寒くない', '寒かった', '寒くなかった'], 'い-adjective lampau: 寒い → 寒かった.'),
    pick('meishi', 'この 店[みせ]は あまり {{おいしくない}}。', 'Toko ini tidak begitu enak.', ['おいしい', 'おいしくない', 'おいしかった', 'おいしくなかった'], 'Negatif い-adjective: おいしい → おいしくない.'),
    pick('tsukai', '雨[あめ]が {{降[ふ]る}}と 思[おも]います。', 'Saya pikir akan hujan.', ['降る', '降ります', '降った', '降って'], 'Sebelum と 思います memakai bentuk biasa 降る.'),
    pick('tsukai', 'つかれた{{から}}、寝[ね]ます。', 'Karena lelah, saya tidur.', ['から', 'ので', 'まで', 'より'], 'から = karena; bentuk biasa + から.'),
    fill('tsukai', 'あした 雨[あめ]が {{ふる}}と おもいます。', 'Saya pikir besok akan hujan.', 'Bentuk kamus ふる (ketik dalam kana).', ['ふる']),
    fill('tsukai', '時間[じかん]が {{ない}}から、タクシーで 行きます。', 'Karena tidak ada waktu, saya naik taksi.', 'Negatif ある → ない.', ['ない']),
  ],
}
