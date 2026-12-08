/** A2.1 · wanting, experience, ability, order of actions, reasons. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { pick } from './make'

export const TOPIC = { slug: 'harian', title: 'Ingin, pernah, bisa, sebelum, karena', summary: '〜たい・〜たことがある・〜ことができる・〜てから・〜ので' }

export const LESSON = `
Pola-pola ini muncul di hampir setiap percakapan sehari-hari: menceritakan keinginan, pengalaman, kemampuan, urutan kegiatan, dan alasan.

| Pola | Arti | Contoh |
|---|---|---|
| 〜**たい**です | ingin … | 日本で働きたいです |
| 〜た**ことがあります** | pernah … | 富士山に登ったことがあります |
| 〜**ことができます** | bisa … | 日本語を話すことができます |
| 〜て**から** | setelah … | 食べてから、薬を飲みます |
| 〜る**まえに** | sebelum … | 寝るまえに、シャワーを浴びます |
| 〜て**います** | sedang … | ご飯を食べています |
| 〜**から** / 〜**ので** | karena … | 疲れたので、早く寝ます |

- 〜たい dibuat dari bentuk ます: 働き**ます** → 働き**たい**.
- 〜たことがあります memakai bentuk **た** (lampau biasa): 登る → 登った.
- 〜ので terdengar lebih halus daripada 〜から; pakai 〜ので saat minta izin ke atasan.

~~~contoh
日本で働きたいです。 | nihon de hatarakitai desu · Saya ingin bekerja di Jepang.
ごはんを食べてから、薬を飲みます。 | gohan o tabete kara, kusuri o nomimasu · Setelah makan, saya minum obat.
疲れたので、早く寝ます。 | tsukareta node, hayaku nemasu · Karena lelah, saya tidur lebih awal.
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'ingin', label: 'Ingin, pernah, bisa' },
    { id: 'urutan', label: 'Urutan & alasan' },
  ],
  items: [
    pick('ingin', '日本[にほん]で働[はたら]き{{たい}}です。', 'Saya ingin bekerja di Jepang.', ['たい', 'ます', 'ない', 'たら'], '働きます → 働きたいです.'),
    pick('ingin', '富士山[ふじさん]に登[のぼ]った{{ことがあります}}。', 'Saya pernah mendaki Gunung Fuji.', ['ことがあります', 'ことができます', 'ています', 'たいです'], 'Bentuk た + ことがあります = pengalaman.'),
    pick('ingin', '日本語[にほんご]を話[はな]す{{ことができます}}。', 'Saya bisa berbicara bahasa Jepang.', ['ことができます', 'ことがあります', 'てください', 'ています'], 'Bentuk kamus + ことができます = kemampuan.'),
    pick('ingin', '今[いま]、ご飯[はん]を食[た]べ{{ています}}。', 'Sekarang saya sedang makan.', ['ています', 'てから', 'たい', 'ことがあります'], '〜ています = sedang berlangsung.'),
    pick('urutan', 'ごはんを食[た]べ{{てから}}、薬[くすり]を飲[の]みます。', 'Setelah makan, saya minum obat.', ['てから', 'まえに', 'ので', 'たい'], '〜てから = setelah (urutan).'),
    pick('urutan', '寝[ね]る{{まえに}}、シャワーを浴[あ]びます。', 'Sebelum tidur, saya mandi.', ['まえに', 'てから', 'ので', 'ことが'], 'Bentuk kamus + まえに = sebelum.'),
    pick('urutan', '雨[あめ]が降[ふ]っている{{から}}、タクシーで行[い]きます。', 'Karena sedang hujan, saya pergi naik taksi.', ['から', 'まで', 'まえに', 'でも'], '〜から = karena (alasan).'),
    pick('urutan', '疲[つか]れた{{ので}}、早[はや]く寝[ね]ます。', 'Karena lelah, saya tidur lebih awal.', ['ので', 'のに', 'まえに', 'てから'], '〜ので = karena (lebih halus dari から).'),
  ],
}
