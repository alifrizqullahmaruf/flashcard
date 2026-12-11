/** A2.1 · comparison: より, のほうが, どちら, いちばん. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { fill, pick } from './make'

export const TOPIC = { slug: 'perbandingan', title: 'Perbandingan', summary: 'より・のほうが・どちら・いちばん: membandingkan dua hal' }

export const LESSON = `
Untuk membandingkan, Jepang memakai pola tetap. Perhatikan posisi **より** (daripada) dan **のほうが** (yang lebih …).

| Pola | Arti | Contoh |
|---|---|---|
| A は B **より** … | A lebih … daripada B | 電車[でんしゃ]は バス**より** 速[はや]いです。 |
| A **のほうが** B より … | A yang lebih … | 電車[でんしゃ]**のほうが** バスより 速[はや]いです。 |
| A と B と **どちらが** … | mana yang lebih …? | 電車[でんしゃ]と バスと **どちらが** 速[はや]いですか。 |
| 〜で **いちばん** … | paling … di … | 一年[いちねん]で 八月[はちがつ]が **いちばん** 暑[あつ]いです。 |

- Jawaban: 「電車[でんしゃ]のほうが 速[はや]いです。」 atau 「どちらも 同[おな]じです。」
- **いちばん** dipakai dengan kelompok: クラスで、家族[かぞく]で、日本[にほん]で.

~~~contoh
この 店[みせ]は あの 店[みせ]より 安[やす]いです。 | Toko ini lebih murah daripada toko itu.
バスより 電車[でんしゃ]のほうが 速[はや]いです。 | Kereta lebih cepat daripada bus.
クラスで だれが いちばん 背[せ]が 高[たか]いですか。 | Siapa yang paling tinggi di kelas?
~~~
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'yori', label: 'より' },
    { id: 'hou', label: 'のほうが' },
    { id: 'ichiban', label: 'いちばん' },
  ],
  items: [
    pick('yori', '電車[でんしゃ]は バス{{より}} 速[はや]いです。', 'Kereta lebih cepat daripada bus.', ['より', 'ほど', 'くらい', 'まで'], 'より = daripada.'),
    pick('yori', 'この 店[みせ]は あの 店[みせ]{{より}} 安[やす]いです。', 'Toko ini lebih murah daripada toko itu.', ['より', 'ほど', 'くらい', 'まで'], 'B より = daripada B.'),
    fill('yori', 'わたしは 父[ちち]{{より}} 背[せ]が 高[たか]いです。', 'Saya lebih tinggi daripada ayah.', 'より = daripada (ketik dalam kana).', ['より']),
    pick('hou', 'バスより 電車[でんしゃ]の{{ほうが}} 速[はや]いです。', 'Kereta lebih cepat daripada bus.', ['ほうが', 'ほどが', 'くらいが', 'までが'], 'A のほうが B より … = A yang lebih …'),
    pick('hou', 'この 店[みせ]の{{ほうが}} 安[やす]いです。', 'Toko ini yang lebih murah.', ['ほうが', 'ほどが', 'くらいが', 'までが'], 'のほうが menegaskan pihak yang lebih.'),
    fill('hou', 'バスより 電車[でんしゃ]の{{ほうが}} はやいです。', 'Kereta lebih cepat daripada bus.', 'のほうが (ketik dalam kana).', ['ほうが']),
    pick('ichiban', '一年[いちねん]で 八月[はちがつ]が {{いちばん}} 暑[あつ]いです。', 'Di antara setahun, Agustus paling panas.', ['いちばん', 'いちど', 'いつも', 'いっしょ'], 'いちばん = paling.'),
    pick('ichiban', 'クラスで だれが {{いちばん}} 背[せ]が 高[たか]いですか。', 'Di kelas, siapa yang paling tinggi?', ['いちばん', 'どちら', 'より', 'ほう'], 'いちばん + kelompok で.'),
    pick('ichiban', '家族[かぞく]で 父[ちち]が {{いちばん}} 早[はや]く 起[お]きます。', 'Di keluarga, ayah paling pagi bangun.', ['いちばん', 'どちら', 'より', 'ほう'], 'いちばん untuk superlatif dalam kelompok.'),
    pick('yori', 'A：電車[でんしゃ]と バスと {{どちら}}が 速[はや]いですか。', 'A: Mana yang lebih cepat, kereta atau bus?', ['どちら', 'どれ', 'だれ', 'なに'], 'どちら = mana (dari dua).'),
    fill('ichiban', '日本[にほん]で {{いちばん}} 高[たか]い 山[やま]は 富士山[ふじさん]です。', 'Gunung tertinggi di Jepang adalah Fuji.', 'いちばん = paling (ketik dalam kana).', ['いちばん']),
  ],
}
