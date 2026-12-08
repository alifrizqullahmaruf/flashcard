/** A1 · particles: は を に で へ と も の から/まで が. Written in-house. */
import type { TopicPractice } from '@/lib/de/exercises'
import { fill, pick } from './make'

export const TOPIC = { slug: 'partikel', title: 'Partikel dasar', summary: 'は・を・に・で・へ・と・も・の・が: penanda fungsi kata' }

export const LESSON = `
Bahasa Jepang menandai fungsi kata dengan **partikel**: kata kecil yang ditaruh **sesudah** kata yang ditandainya. Urutan kalimat dasarnya: **topik → keterangan → objek → kata kerja**, dan kata kerja selalu di akhir.

| Partikel | Dibaca | Fungsi | Contoh |
|---|---|---|---|
| は | **wa** | topik ("kalau soal …") | わたし**は** … |
| を | **o** | objek langsung | パン**を**食べます |
| に | ni | waktu tertentu, tujuan, tempat benda ada | 七時**に**起きます |
| で | de | tempat kegiatan, alat/kendaraan | 駅**で**会います · バス**で** |
| へ | **e** | arah tujuan | 会社**へ**行きます |
| と | to | bersama, dan (kata benda) | 家族**と** |
| も | mo | juga | わたし**も** |
| の | no | milik, penjelas | だれ**の**かさ |
| から・まで | kara · made | dari · sampai | 九時**から**五時**まで** |
| が | ga | subjek dengan あります/います, わかります, すき | テレビ**が**あります |

Perhatikan tiga partikel yang **ditulis lain dari bunyinya**: は dibaca *wa*, を dibaca *o*, へ dibaca *e*.

~~~contoh
わたしはインドネシア人です。 | watashi wa indoneshiajin desu · Saya orang Indonesia.
毎朝パンを食べます。 | maiasa pan o tabemasu · Setiap pagi saya makan roti.
駅で友だちに会います。 | eki de tomodachi ni aimasu · Saya bertemu teman di stasiun.
~~~

### に atau で?
- **に** = titik: waktu tertentu (七時に), tujuan (会社に行きます), tempat benda **berada** (部屋にテレビがあります).
- **で** = tempat **kegiatan** terjadi (駅で会います, 工場で働きます) dan alat (バスで, 日本語で).

Untuk arah pergi, **に** dan **へ** sama-sama benar: 会社に行きます = 会社へ行きます.

### Ajakan sopan: 〜ませんか
Ganti 〜ます dengan **〜ませんか** untuk mengajak: 食べませんか = "Maukah makan (bersama)?"
`

const P = ['は', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'が', 'から']

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'dasar', label: 'は・を・も・の' },
    { id: 'tempat', label: 'に・で・へ・と' },
    { id: 'ga', label: 'が・から・まで' },
  ],
  items: [
    pick('dasar', 'わたし{{は}}インドネシア人[じん]です。', 'Saya orang Indonesia.', ['は', 'を', 'に', 'で'], 'は menandai topik kalimat; dibaca "wa".'),
    pick('dasar', '毎朝[まいあさ]パン{{を}}食[た]べます。', 'Setiap pagi saya makan roti.', ['が', 'を', 'で', 'に'], 'を menandai objek langsung (yang dimakan); dibaca "o".'),
    pick('dasar', 'わたし{{も}}学生[がくせい]です。', 'Saya juga pelajar.', ['も', 'は', 'の', 'と'], 'も = juga; menggantikan は.'),
    pick('dasar', 'これはだれ{{の}}かさですか。', 'Ini payung siapa?', ['の', 'が', 'を', 'に'], 'の menghubungkan pemilik dengan bendanya: だれのかさ = payung siapa.'),
    fill('dasar', 'お茶[ちゃ]{{を}}飲[の]みます。', 'Saya minum teh.', 'を menandai yang diminum. Boleh ketik "o" atau "wo".', ['o']),
    fill('dasar', 'これ{{は}}わたしのかばんです。', 'Ini tas saya.', 'Topik kalimat ditandai は (ketik "wa" atau "ha").', ['wa']),
    pick('tempat', '七時[しちじ]{{に}}起[お]きます。', 'Saya bangun jam tujuh.', ['に', 'で', 'を', 'と'], 'Waktu yang pasti (jam, tanggal) diikuti に.'),
    pick('tempat', '駅[えき]{{で}}友[とも]だちに会[あ]います。', 'Saya bertemu teman di stasiun.', ['で', 'に', 'へ', 'を'], 'で = tempat kegiatan terjadi.'),
    pick('tempat', '会社[かいしゃ]{{へ}}行[い]きます。', 'Saya pergi ke kantor.', ['へ', 'を', 'で', 'の'], 'へ = arah tujuan, dibaca "e". に juga benar di sini, tapi tidak ada di pilihan.'),
    pick('tempat', '家族[かぞく]{{と}}ごはんを食[た]べます。', 'Saya makan bersama keluarga.', ['と', 'を', 'が', 'の'], 'と = bersama (orang).'),
    pick('tempat', 'バス{{で}}会社[かいしゃ]へ行[い]きます。', 'Saya pergi ke kantor naik bus.', ['で', 'に', 'を', 'と'], 'Kendaraan/alat ditandai で: バスで = dengan bus.'),
    fill('tempat', '工場[こうじょう]{{で}}働[はたら]きます。', 'Saya bekerja di pabrik.', 'Tempat kegiatan (bekerja) → で.'),
    fill('tempat', '日本[にほん]{{へ}}行[い]きます。', 'Saya pergi ke Jepang.', 'Arah tujuan → へ (ketik "e"); に juga benar.', ['e', 'に']),
    pick('ga', '部屋[へや]にテレビ{{が}}あります。', 'Di kamar ada televisi.', ['が', 'を', 'で', 'の'], 'Benda yang "ada" (あります/います) ditandai が.'),
    pick('ga', '日本語[にほんご]{{が}}少[すこ]しわかります。', 'Saya sedikit mengerti bahasa Jepang.', ['が', 'を', 'に', 'で'], 'わかります memakai が, bukan を.'),
    pick('ga', '九時[くじ]{{から}}五時[ごじ]まで働[はたら]きます。', 'Saya bekerja dari jam sembilan sampai jam lima.', ['から', 'まで', 'に', 'で'], 'から = dari, まで = sampai.'),
    pick('ga', 'いっしょに昼[ひる]ごはんを食[た]べ{{ませんか}}。', 'Maukah makan siang bersama?', ['ませんか', 'ます', 'ました', 'ません'], '〜ませんか = ajakan sopan.'),
  ],
}

/** Particles offered for the typed blanks (kept for tests: every answer is a known particle). */
export const PARTICLES = P
