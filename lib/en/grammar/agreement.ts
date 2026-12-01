/** Klar English grammar, topic 4: subject–verb agreement. Same lesson/practice schema as Klar Deutsch. */
import type { TopicPractice } from '@/lib/de/exercises'

export const TOPIC = {
  slug: 'agreement',
  title: 'Subject–verb agreement',
  summary: 'Verba ikut subjek: works, has, is/are, was/were',
}

export const LESSON = `
Dalam bahasa Indonesia, kata kerja tidak pernah menyesuaikan diri dengan subjek: *saya bekerja, dia bekerja, mereka bekerja* — bentuknya sama. Dalam bahasa Inggris, verba harus **cocok dengan subjeknya** (*subject–verb agreement*): *I work*, tetapi *she works*; *the box is*, tetapi *the boxes are*. Karena kebiasaan dari bahasa ibu, orang Indonesia sering menulis "he go" atau "there is many people" tanpa sadar.

Di IELTS, kesalahan kecil ini sangat terlihat. Penguji Writing dan Speaking juga memperhatikan **seberapa sering** kesalahan seperti ini muncul. Satu "she don't" mungkin dimaafkan, tapi kalau muncul di setiap paragraf, kesan yang tertinggal adalah kontrol grammar yang lemah — walaupun kosakatamu bagus. Kabar baiknya: aturannya sedikit dan bisa dilatih sampai otomatis.

### he / she / it → verba + -s
Di present simple, subjek **orang ketiga tunggal** (*he, she, it*, satu nama orang, satu benda) membuat verba mendapat **-s**. Subjek lain (*I, you, we, they*, benda jamak) memakai bentuk dasar.

| Akhiran verba | Aturan | Contoh |
|---|---|---|
| kebanyakan verba | + **-s** | work → works, start → starts |
| -s, -sh, -ch, -x, -o | + **-es** | finish → finishes, watch → watches, go → goes, do → does |
| konsonan + -y | y → **-ies** | study → studies, carry → carries |
| vokal + -y | + **-s** | pay → pays, stay → stays |
| have | tidak beraturan | have → **has** |

~~~contoh
She works in a care home in Leeds. | Dia bekerja di panti jompo di Leeds.
The night shift finishes at six. | Shift malam selesai jam enam.
My brother studies nursing in Glasgow. | Saudara laki-lakiku kuliah keperawatan di Glasgow.
The flat has two bedrooms. | Flat itu punya dua kamar tidur.
~~~

### does / doesn't — dan verba kembali ke bentuk dasar
Untuk kalimat negatif dan pertanyaan dengan *he/she/it*, pakai **does / doesn't**. Karena **-s sudah "dibawa" oleh does**, verba utamanya kembali ke bentuk dasar: *She doesn't work*, bukan "doesn't works".

| Positif | Negatif | Tanya |
|---|---|---|
| He **works** | He **doesn't work** | **Does** he **work**? |
| She **has** a car | She **doesn't have** a car | **Does** she **have** a car? |
| They **work** | They **don't work** | **Do** they **work**? |

~~~contoh
He doesn't work on Sundays. | Dia tidak bekerja pada hari Minggu.
Does your manager speak Polish? | Apakah manajermu bisa bahasa Polandia?
My colleague doesn't have a car. | Rekan kerjaku tidak punya mobil.
~~~

### is / are, was / were
Verba *be* berubah paling banyak. Perhatikan juga bentuk lampaunya: **was** untuk *I* dan subjek tunggal, **were** untuk *you, we, they* dan subjek jamak.

| Subjek | Sekarang | Lampau |
|---|---|---|
| I | **am** | **was** |
| he / she / it, satu benda | **is** | **was** |
| you / we / they, benda jamak | **are** | **were** |

~~~contoh
The new uniforms are in the staff room. | Seragam baru ada di ruang staf.
The manager was on holiday last week. | Manajernya sedang cuti minggu lalu.
We were very busy yesterday. | Kami sangat sibuk kemarin.
~~~

### There is / there are
Pada *there is / there are*, verba mengikuti **kata benda sesudahnya**. Kata benda tunggal atau tak terhitung (*milk, information, work*) → **is / was**. Kata benda jamak → **are / were**.

~~~contoh
There is a pharmacy near the station. | Ada apotek di dekat stasiun.
There is some information on the website. | Ada informasi di situs webnya.
There are two interviews this afternoon. | Ada dua wawancara sore ini.
There were a lot of people in the queue. | Ada banyak orang di antrean.
~~~

### Subjek panjang: cari kata benda utamanya
Kalau subjeknya panjang, jangan tertipu kata yang paling dekat dengan verba. Cari **kata benda utama** — biasanya kata benda **sebelum** *of, to, in, on, for, with*.

- *The **list** of tasks* **is** … (yang tunggal adalah *list*, bukan *tasks*)
- *The **keys** to the storeroom* **are** … (yang jamak adalah *keys*)
- Kegiatan dengan **-ing** sebagai subjek dihitung tunggal: *Working nights **is** tiring.*

~~~contoh
The list of tasks is on the board. | Daftar tugasnya ada di papan.
The keys to the storeroom are in my drawer. | Kunci gudang ada di laciku.
The quality of the rooms has improved. | Kualitas kamar-kamarnya sudah membaik.
Working night shifts is tiring. | Bekerja shift malam itu melelahkan.
~~~

### everyone, each, every, nobody → tunggal
Kata seperti **everyone, everybody, someone, nobody, nothing, each, every** diikuti verba **tunggal**, walaupun artinya "banyak orang".

Pola penting lain: **one of the + kata benda jamak + verba tunggal**. Kata bendanya jamak (*one of my colleagues*), tapi subjeknya tetap *one*, jadi verbanya tunggal.

~~~contoh
Everyone in the office likes the new system. | Semua orang di kantor suka sistem baru itu.
Each room has its own bathroom. | Setiap kamar punya kamar mandi sendiri.
Nobody knows the door code. | Tidak ada yang tahu kode pintunya.
One of my colleagues is from Poland. | Salah satu rekan kerjaku berasal dari Polandia.
~~~

### Kata kolektif: staff, team, police
Kata kolektif menyebut sekelompok orang. Di sini British English lebih longgar daripada US English:

- **team, family, company, government**: di UK boleh **is** (dilihat sebagai satu kesatuan) atau **are** (dilihat sebagai anggota-anggotanya). US English hampir selalu memakai *is*.
- **staff**: di UK biasanya dipakai sebagai jamak. Kalau ragu, pakai **members of staff** atau **employees** — jelas jamak.
- **police** dan **people**: selalu jamak → *The police are …, People are …*

Pilih satu bentuk dan konsisten dalam satu tulisan.

~~~contoh
The police are on their way. | Polisi sedang dalam perjalanan.
Our team has a meeting at ten. | Tim kami ada rapat jam sepuluh.
Three members of staff are off sick today. | Tiga staf tidak masuk karena sakit hari ini.
~~~

### Kesalahan umum orang Indonesia
- ~~He work in a warehouse.~~ → He works in a warehouse. *(he/she/it butuh -s)*
- ~~She don't like night shifts.~~ → She doesn't like night shifts. *(he/she/it memakai doesn't)*
- ~~Does he works on Saturdays?~~ → Does he work on Saturdays? *(setelah does, verba bentuk dasar)*
- ~~My manager have two children.~~ → My manager has two children.
- ~~There is many problems with the heating.~~ → There are many problems with the heating.
- ~~The information are wrong.~~ → The information is wrong. *(uncountable = tunggal)*
- ~~Everyone have a locker.~~ → Everyone has a locker.
- ~~One of my friend work here.~~ → One of my friends works here. *(friends jamak, verba tunggal)*
- ~~The price of the rooms are high.~~ → The price of the rooms is high. *(subjeknya price)*

### Untuk IELTS
- **Writing Task 1 (surat):** periksa setiap *there is / there are* saat mengeluh: *There are several problems with the flat.*
- **Writing Task 2:** subjek panjang sering muncul di esai (*The number of people who work abroad is …*). Sebelum mengumpulkan, garis bawahi subjek dan verba setiap kalimat.
- **Speaking:** saat bercerita tentang orang lain (*My sister works …, My boss has …*), ucapkan **-s** dengan jelas, karena penguji memperhatikannya.
- Ingat: *the number of* + jamak → verba **tunggal**; *a number of* (= beberapa) + jamak → verba **jamak**.
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'orang3', label: 'he/she/it + -s' },
    { id: 'be', label: 'is/are, was/were, there is' },
    { id: 'panjang', label: 'Subjek panjang' },
    { id: 'every', label: 'everyone, each, one of' },
  ],
  items: [
    // he/she/it + -s
    { section: 'orang3', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'My manager ___ at 8am every day.', options: ['start', 'starts', 'starting'], answer: 'starts', explain: 'My manager = satu orang (he/she), dan "every day" menunjukkan kebiasaan → present simple dengan -s.' },
    { section: 'orang3', type: 'gap', sentence: 'She ___ in a care home in Leeds.', translation: 'Dia bekerja di panti jompo di Leeds.', base: 'work', answer: ['works'], explain: 'Subjek she (orang ketiga tunggal) → verba + -s.' },
    { section: 'orang3', type: 'gap', sentence: 'The night shift ___ at 6am.', translation: 'Shift malam selesai jam 6 pagi.', base: 'finish', answer: ['finishes'], explain: 'The night shift = it. Verba berakhiran -sh mendapat -es: finishes.' },
    { section: 'orang3', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'My colleague ___ a car, so she takes the bus.', options: ["doesn't have", "don't have", "doesn't has"], answer: "doesn't have", explain: 'Untuk she negatifnya doesn\'t, lalu verba kembali ke bentuk dasar: have, bukan has.' },
    { section: 'orang3', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'He haves two children.', answer: false, explain: 'have tidak beraturan: he/she/it → has. Yang benar: He has two children.' },
    { section: 'orang3', type: 'match', q: 'Pasangkan subjek dengan lanjutan yang benar', pairs: [['My sister', 'lives in Bristol.'], ['My parents', 'live in Surabaya.'], ['The office', 'opens at nine.'], ['The shops', 'open at nine.']], explain: 'Subjek tunggal (my sister, the office) → verba + -s. Subjek jamak (my parents, the shops) → bentuk dasar.' },
    { section: 'orang3', type: 'order', translation: 'Dia tidak bekerja pada hari Minggu.', tokens: ['she', "doesn't", 'work', 'on', 'Sundays'], alt: [['on', 'Sundays,', 'she', "doesn't", 'work']], end: '.', explain: 'she + doesn\'t + bentuk dasar (work, bukan works).' },

    // is/are, was/were, there is/are
    { section: 'be', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'The new uniforms ___ in the staff room.', options: ['is', 'are', 'be'], answer: 'are', explain: 'uniforms jamak → are.' },
    { section: 'be', type: 'gap', sentence: 'There ___ two interviews this afternoon.', translation: 'Ada dua wawancara sore ini.', base: 'is/are', answer: ['are'], explain: 'Setelah there, verba mengikuti kata benda sesudahnya: two interviews (jamak) → are.' },
    { section: 'be', type: 'gap', sentence: 'We ___ very busy at work last week.', translation: 'Kami sangat sibuk di tempat kerja minggu lalu.', base: 'was/were', answer: ['were'], explain: 'last week = lampau; subjek we → were.' },
    { section: 'be', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'There ___ some milk in the fridge.', options: ['is', 'are', 'have'], answer: 'is', explain: 'milk tidak bisa dihitung (uncountable) → selalu tunggal: there is.' },
    { section: 'be', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'There is a lot of people in the queue.', answer: false, explain: 'Kata benda utamanya people (jamak), bukan "a lot". Yang benar: There are a lot of people in the queue.' },
    { section: 'be', type: 'order', translation: 'Apakah ada apotek di dekat sini?', tokens: ['is', 'there', 'a', 'pharmacy', 'near', 'here'], end: '?', explain: 'Pertanyaan: is + there + kata benda tunggal (a pharmacy).' },
    { section: 'be', type: 'match', q: 'Pasangkan bentuk dengan pemakaiannya', pairs: [['There is', 'satu benda / uncountable, sekarang'], ['There are', 'benda jamak, sekarang'], ['There was', 'satu benda / uncountable, lampau'], ['There were', 'benda jamak, lampau']], explain: 'is/was untuk tunggal dan uncountable, are/were untuk jamak.' },

    // subjek panjang
    { section: 'panjang', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'The list of tasks ___ on the board.', options: ['is', 'are', 'be'], answer: 'is', explain: 'Kata benda utamanya list (tunggal); "of tasks" hanya keterangan → is.' },
    { section: 'panjang', type: 'gap', sentence: 'The quality of the products ___ improved this year.', translation: 'Kualitas produk-produknya membaik tahun ini.', base: 'has/have', answer: ['has'], explain: 'Subjek utamanya quality (tunggal), bukan products → has.' },
    { section: 'panjang', type: 'gap', sentence: 'The people in my team ___ from six different countries.', translation: 'Orang-orang di timku berasal dari enam negara berbeda.', base: 'is/are', answer: ['are'], explain: 'Subjek utamanya people (selalu jamak) → are. "in my team" hanya keterangan.' },
    { section: 'panjang', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'The price of these boots are too high.', answer: false, explain: 'Subjek utamanya price (tunggal), bukan boots. Yang benar: The price of these boots is too high.' },
    { section: 'panjang', type: 'tf', statement: 'Dalam "Working night shifts is tiring", verba is sudah benar karena subjeknya satu kegiatan (-ing).', answer: true, explain: 'Benar. Kegiatan dengan -ing sebagai subjek dihitung tunggal, walaupun ada kata jamak di dalamnya.' },
    { section: 'panjang', type: 'order', translation: 'Jadwal shift untuk minggu depan ada di papan.', tokens: ['the', 'rota', 'for', 'next', 'week', 'is', 'on', 'the', 'board'], end: '.', explain: 'Subjek utama: the rota (tunggal) → is. "for next week" hanya keterangan.' },
    { section: 'panjang', type: 'match', q: 'Pasangkan subjek dengan kata benda utama dan verbanya', pairs: [['The list of tasks', 'list → is'], ['The keys to the office', 'keys → are'], ['The quality of the rooms', 'quality → is'], ['The members of staff', 'members → are']], explain: 'Kata benda sebelum of / to menentukan verba, bukan kata yang paling dekat.' },

    // everyone, each, one of
    { section: 'every', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'Everyone in the office ___ the new system.', options: ['likes', 'like', 'are liking'], answer: 'likes', explain: 'everyone selalu diikuti verba tunggal → likes.' },
    { section: 'every', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'One of my colleagues ___ from Poland.', options: ['is', 'are', 'be'], answer: 'is', explain: 'Pola one of + jamak: subjeknya tetap one (tunggal) → is.' },
    { section: 'every', type: 'gap', sentence: 'Each room ___ its own bathroom.', translation: 'Setiap kamar punya kamar mandi sendiri.', base: 'has/have', answer: ['has'], explain: 'each + kata benda tunggal → verba tunggal: has.' },
    { section: 'every', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'Nobody in my family speak English.', answer: false, explain: 'nobody selalu tunggal. Yang benar: Nobody in my family speaks English.' },
    { section: 'every', type: 'tf', statement: 'Di British English, "The team is ..." dan "The team are ..." sama-sama diterima.', answer: true, explain: 'Benar. Di UK kata kolektif seperti team boleh dianggap satu kesatuan (is) atau kumpulan anggota (are). Yang penting konsisten.' },
    { section: 'every', type: 'order', translation: 'Semua orang harus memakai helm.', tokens: ['everyone', 'has', 'to', 'wear', 'a', 'helmet'], end: '.', explain: 'everyone = tunggal → has to, bukan have to.' },
    { section: 'every', type: 'match', q: 'Pasangkan kalimat dengan artinya', pairs: [['One of my friends works here.', 'Salah satu temanku bekerja di sini.'], ['All my friends work here.', 'Semua temanku bekerja di sini.'], ['Each worker has a locker.', 'Setiap pekerja punya loker.'], ['Nobody knows the code.', 'Tidak ada yang tahu kodenya.']], explain: 'one of, each, nobody → verba tunggal (works, has, knows). all + jamak → bentuk dasar (work).' },
  ],
}
