/** A2.2 · potential form (可能形) and the 見えます/聞こえます pair. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { fill, pick } from './make'

export const TOPIC = { slug: 'potensial', title: 'Bentuk potensial (可能形)', summary: '話せます・読めます・できます: menyatakan kemampuan' }

export const LESSON = `
**Bentuk potensial** berarti "bisa …". Caranya berbeda menurut kelompok kata kerja.

| Kelompok | Bentuk kamus | Potensial |
|---|---|---|
| godan | 行[い]く | 行[い]ける |
| godan | 読[よ]む | 読[よ]める |
| godan | 話[はな]す | 話[はな]せる |
| ichidan | 食[た]べる | 食[た]べられる |
| ichidan | 見[み]る | 見[み]られる |
| tidak beraturan | する | できる |
| tidak beraturan | 来[く]る | 来[こ]られる |

- Objek sering berpindah dari **を** ke **が**: 日本語[にほんご]が 話[はな]せます.
- **見[み]えます** = terlihat (tanpa usaha); **聞[き]こえます** = terdengar. Bandingkan dengan 見[み]られます / 聞[き]けます = bisa melihat/mendengar (kemampuan).
- Bentuk sopan: 話[はな]せます · 読[よ]めます. Bentuk biasa: 話[はな]せる · 読[よ]める.

~~~contoh
日本語[にほんご]が 話[はな]せます。 | Saya bisa berbicara bahasa Jepang.
漢字[かんじ]が 読[よ]めます。 | Saya bisa membaca kanji.
ここから 海[うみ]が 見[み]えます。 | Dari sini laut terlihat.
車[くるま]の 運転[うんてん]が できます。 | Saya bisa mengemudikan mobil.
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'doushi', label: 'Membentuk potensial' },
    { id: 'lihat-dengar', label: '見えます・聞こえます' },
    { id: 'bisa', label: 'Kalimat kemampuan' },
  ],
  items: [
    pick('doushi', '日本語[にほんご]が {{話[はな]せます}}。', 'Saya bisa berbicara bahasa Jepang.', ['話せます', '話します', '話されます', '話させます'], '話す → 話せる (godan).'),
    pick('doushi', '漢字[かんじ]が {{読[よ]めます}}。', 'Saya bisa membaca kanji.', ['読めます', '読みます', '読まれます', '読ませます'], '読む → 読める.'),
    pick('doushi', '来年[らいねん]、日本[にほん]へ {{行[い]けます}}。', 'Tahun depan saya bisa pergi ke Jepang.', ['行けます', '行きます', '行かれます', '行かせます'], '行く → 行ける.'),
    pick('doushi', 'この 漢字[かんじ]は {{書[か]けます}}。', 'Kanji ini bisa saya tulis.', ['書けます', '書きます', '書かれます', '書かせます'], '書く → 書ける.'),
    pick('doushi', 'わたしは 車[くるま]の 運転[うんてん]が {{できます}}。', 'Saya bisa mengemudikan mobil.', ['できます', 'します', 'されます', 'させます'], 'する → できる.'),
    fill('doushi', 'ひらがなが {{かけます}}。', 'Saya bisa menulis hiragana.', '書く → 書けます; ketik dalam kana.', ['かけます']),
    pick('lihat-dengar', 'ここから 海[うみ]が {{見[み]えます}}。', 'Dari sini laut terlihat.', ['見えます', '見られます', '見ます', '見せます'], '見えます = terlihat (spontan).'),
    pick('lihat-dengar', '音楽[おんがく]が よく {{聞[き]こえます}}。', 'Musiknya terdengar jelas.', ['聞こえます', '聞けます', '聞きます', '聞かせます'], '聞こえます = terdengar.'),
    pick('bisa', 'わたしは 漢字[かんじ]を {{読[よ]む}} ことが できます。', 'Saya bisa membaca kanji.', ['読む', '読みます', '読んだ', '読んで'], 'Bentuk kamus + ことができます.'),
    pick('bisa', 'ここで 写真[しゃしん]が {{撮[と]れます}}。', 'Di sini bisa mengambil foto.', ['撮れます', '撮ります', '撮られます', '撮らせます'], '撮る → 撮れる.'),
    fill('bisa', 'にほんごが {{はなせます}}。', 'Saya bisa berbicara bahasa Jepang.', '話す → 話せます; ketik dalam kana.', ['はなせます']),
  ],
}
