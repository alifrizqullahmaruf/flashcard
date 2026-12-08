/** A2.1 · permission, prohibition, requests, obligation (the て-form family). Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { pick } from './make'

export const TOPIC = { slug: 'izin', title: 'Boleh, dilarang, tolong, harus', summary: '〜てもいい・〜てはいけない・〜てください・〜なければならない' }

export const LESSON = `
Aturan di tempat kerja Jepang hampir selalu diucapkan dengan empat pola ini. Semuanya dibangun dari **bentuk て** kata kerja (食べる → 食べ**て**, 書く → 書**いて**, 飲む → 飲**んで**, する → **して**).

| Pola | Arti | Contoh |
|---|---|---|
| 〜て**ください** | tolong … | 窓を開けてください |
| 〜て**もいいですか** | bolehkah …? | 写真を撮ってもいいですか |
| 〜て**はいけません** | tidak boleh … | ここでたばこを吸ってはいけません |
| 〜**なければなりません** | harus … | 早く来なければなりません |

Bentuk 〜なければなりません dibuat dari bentuk ない: 来ない → 来**なければなりません**, 書かない → 書か**なければなりません**. Dalam percakapan sering disingkat 〜**なきゃ**.

~~~contoh
窓を開けてください。 | mado o akete kudasai · Tolong buka jendelanya.
写真を撮ってもいいですか。 | shashin o tottemo ii desu ka · Bolehkah saya mengambil foto?
ここでたばこを吸ってはいけません。 | koko de tabako o sutte wa ikemasen · Tidak boleh merokok di sini.
明日は早く来なければなりません。 | ashita wa hayaku konakereba narimasen · Besok saya harus datang lebih awal.
~~~

### Menjawab permintaan izin
- Boleh: **はい、いいですよ。** / **どうぞ。**
- Tidak boleh: **すみません、ちょっと…** (orang Jepang jarang berkata "tidak" secara langsung).
`

const OPT = ['てください', 'てもいいですか', 'てはいけません', 'なければなりません']

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'izin', label: 'Boleh & dilarang' },
    { id: 'tolong', label: 'Tolong & harus' },
  ],
  items: [
    pick('izin', 'ここでたばこを吸[す]っ{{てはいけません}}。', 'Tidak boleh merokok di sini.', OPT.slice(0, 3), '〜てはいけません = larangan.'),
    pick('izin', '写真[しゃしん]を撮[と]っ{{てもいいですか}}。', 'Bolehkah saya mengambil foto?', OPT.slice(0, 3), '〜てもいいですか = minta izin.'),
    pick('izin', 'この部屋[へや]に入[はい]っ{{てはいけません}}。', 'Tidak boleh masuk ke ruangan ini.', OPT.slice(0, 3), 'Tanda 立入禁止 (dilarang masuk) diucapkan dengan pola ini.'),
    pick('izin', 'ここに座[すわ]っ{{てもいいですか}}。', 'Bolehkah saya duduk di sini?', OPT.slice(0, 3), 'Jawaban sopan: はい、どうぞ。'),
    pick('tolong', '窓[まど]を開[あ]け{{てください}}。', 'Tolong buka jendelanya.', OPT.slice(0, 3), '〜てください = permintaan sopan.'),
    pick('tolong', '明日[あした]は早[はや]く来[こ]{{なければなりません}}。', 'Besok saya harus datang lebih awal.', ['なければなりません', 'てください', 'たいです', 'ません'], '来る → 来ない (こない) → 来なければなりません.'),
    pick('tolong', 'ヘルメットをかぶら{{なければなりません}}。', 'Harus memakai helm.', ['なければなりません', 'てもいいです', 'ましょう', 'ません'], 'かぶる → かぶらない → かぶらなければなりません.'),
    pick('tolong', 'もう一度[いちど]言[い]っ{{てください}}。', 'Tolong katakan sekali lagi.', ['てください', 'てはいけません', 'てもいいです', 'ています'], 'Kalimat penting saat tidak mengerti instruksi.'),
  ],
}
