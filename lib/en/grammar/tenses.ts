/** Klar English grammar, topic 2: tenses (present, past, present perfect, future). Same lesson/practice schema as Klar Deutsch. */
import type { TopicPractice } from '@/lib/de/exercises'

export const TOPIC = {
  slug: 'tenses',
  title: 'Tenses: present, past, present perfect, future',
  summary: 'Kapan pakai works, worked, has worked, will work',
}

export const LESSON = `
Dalam bahasa Indonesia, kata kerja **tidak pernah berubah**: "aku kerja", "kemarin aku kerja", "besok aku kerja". Waktunya cukup ditunjukkan dengan kata seperti *kemarin*, *sudah*, atau *akan*. Bahasa Inggris berbeda: **bentuk kata kerjanya sendiri** yang memberi tahu kapan sesuatu terjadi — *work, works, worked, have worked, will work*. Karena itu orang Indonesia sering lupa mengubah verba, atau memakai tense yang salah walaupun kosakatanya bagus.

Di IELTS, penguji memperhatikan **ketepatan dan variasi grammar**. Kalau tense sering salah, nilai grammar di Writing dan Speaking bisa tertahan. Kabar baiknya: sebagian besar kalimat sehari-hari cukup memakai pola-pola di bawah, dan **penanda waktu** (*usually, now, yesterday, since, tomorrow*) sering menunjukkan pola mana yang tepat.

### Present simple — rutinitas dan fakta
Dipakai untuk kebiasaan, jadwal tetap, dan hal yang selalu benar. Untuk **he/she/it**, tambahkan **-s/-es**. Kalimat negatif dan tanya memakai **do/does**, dan setelah *does* verba kembali ke bentuk dasar.

| Positif | Negatif | Tanya |
|---|---|---|
| I **work** | I **don't work** | **Do** you **work**? |
| She **works** | She **doesn't work** | **Does** she **work**? |

Penanda waktu: *usually, always, often, every day, on Mondays, never*.

~~~contoh
I start work at seven every morning. | Aku mulai kerja jam tujuh setiap pagi.
She works night shifts at the hospital. | Dia bekerja shift malam di rumah sakit.
He doesn't drive to work. | Dia tidak menyetir ke tempat kerja.
What do you do? | Apa pekerjaanmu?
~~~

### Present continuous — sedang terjadi atau sementara
Pola: **am/is/are + verba-ing**. Dipakai untuk hal yang terjadi **sekarang**, atau situasi **sementara** (minggu ini, bulan ini).

Penanda waktu: *now, right now, at the moment, today, this week, currently*.

⚠️ Kata kerja keadaan (*know, like, want, need, understand, believe*) biasanya **tidak** memakai -ing: *I know*, bukan *I am knowing*.

~~~contoh
I'm writing an email to my manager right now. | Aku sedang menulis email ke manajerku sekarang.
We're staying with friends this month. | Bulan ini kami menumpang di rumah teman.
What are you doing? | Kamu sedang apa?
I need a new phone. | Aku butuh HP baru.
~~~

### Past simple — waktu yang sudah selesai
Dipakai untuk kejadian yang **selesai** pada waktu tertentu di masa lalu. Verba beraturan + **-ed**; verba tak beraturan harus dihafal. Negatif dan tanya memakai **did**, lalu verba kembali ke bentuk dasar.

| Dasar | Past | Dasar | Past |
|---|---|---|---|
| go | **went** | buy | **bought** |
| get | **got** | pay | **paid** |
| leave | **left** | send | **sent** |
| take | **took** | find | **found** |

Penanda waktu: *yesterday, last week, in 2020, two years ago, when I was a student*.

~~~contoh
I moved to Leeds two years ago. | Aku pindah ke Leeds dua tahun lalu.
We paid the deposit last Friday. | Kami membayar deposit Jumat lalu.
I didn't get your message yesterday. | Aku tidak menerima pesanmu kemarin.
When did you arrive? | Kapan kamu tiba?
~~~

### Present perfect vs past simple
Pola present perfect: **have/has + past participle** (*worked, been, seen, done*). Dipakai ketika masa lalu **terhubung dengan sekarang**:
- **pengalaman** tanpa waktu yang jelas: *I have worked in a hotel.*
- **hasil** yang terasa sekarang: *I have lost my key.* (sekarang kuncinya tidak ada)
- situasi yang **mulai dulu dan masih berlangsung**, dengan **for** (lamanya) atau **since** (titik mulai)
- sering bersama **already, yet, just, ever, never**

Begitu kamu **menyebut waktu yang sudah selesai** (*yesterday, last year, ago, in 2019*), pakai **past simple**.

| Present perfect | Past simple |
|---|---|
| I **have sent** my CV. | I **sent** my CV **yesterday**. |
| She **has lived** here **since** 2021. | She **moved** here **in** 2021. |
| **Have** you **ever been** to Paris? | **When did** you **go** to Paris? |

Untuk aktivitas yang masih berlangsung, *have been working* (present perfect continuous) juga sering dipakai dan artinya hampir sama: *I have worked here for two years* = *I have been working here for two years*.

~~~contoh
I have worked in care homes for five years. | Aku sudah bekerja di panti jompo selama lima tahun.
She has lived in Manchester since 2021. | Dia sudah tinggal di Manchester sejak 2021.
Have you finished the report yet? | Kamu sudah menyelesaikan laporannya?
I finished it this morning. | Aku menyelesaikannya tadi pagi.
~~~

### Future — will, going to, present continuous
Bahasa Inggris punya beberapa cara membicarakan masa depan:

| Bentuk | Kapan dipakai | Contoh |
|---|---|---|
| **will** + dasar | keputusan spontan, tawaran, janji | *I'll call you back.* |
| **be going to** + dasar | rencana atau niat yang sudah diputuskan | *I'm going to apply.* |
| **present continuous** | rencana atau janji temu yang sudah diatur | *I'm meeting her at three.* |

Bentuk negatif *will not* biasanya disingkat **won't**.

~~~contoh
The phone's ringing. I'll answer it. | Teleponnya berdering. Biar aku yang angkat.
I'm going to take the IELTS test in June. | Aku berencana ikut tes IELTS bulan Juni.
I'm seeing the doctor on Thursday. | Aku ada janji dengan dokter hari Kamis.
I won't be late again, I promise. | Aku tidak akan terlambat lagi, aku janji.
~~~

### Penanda waktu sebagai kunci
| Penanda | Tense yang biasa dipakai |
|---|---|
| usually, every day, on Mondays | present simple |
| now, at the moment, this week | present continuous |
| yesterday, last month, ago, in 2020 | past simple |
| since, already, yet, just, ever, for (sampai sekarang) | present perfect |
| tomorrow, next week, in June | will / going to / present continuous |

### Kesalahan umum orang Indonesia
- ~~She work in a factory.~~ → She **works** in a factory. (he/she/it perlu -s)
- ~~He don't like his job.~~ → He **doesn't** like his job. (he/she/it memakai *does*)
- ~~Yesterday I go to the job centre.~~ → Yesterday I **went** to the job centre. (*yesterday* = past simple)
- ~~Did you sent the form?~~ → Did you **send** the form? (setelah *did*, bentuk dasar)
- ~~I have finished it yesterday.~~ → I **finished** it yesterday. (waktu selesai disebut → past simple)
- ~~I live here since 2022.~~ → I **have lived** here since 2022. (*since* → present perfect)
- ~~I am knowing the answer.~~ → I **know** the answer. (kata kerja keadaan tanpa -ing)
- ~~I will to call you.~~ → I **will call** you. (tanpa *to* setelah *will*)

### Untuk IELTS
- **Writing Task 1 (surat):** ceritakan masalah dengan past simple (*I bought a washing machine last week*), akibat sekarang dengan present perfect (*It has stopped working*), dan langkah berikutnya dengan will (*I will call you on Monday*).
- **Speaking Part 1:** pertanyaan "Do you work or study?" dijawab dengan present simple; "What are you doing these days?" dengan present continuous.
- **Speaking Part 2:** saat bercerita tentang masa lalu, pakai past simple secara konsisten. Jangan berpindah ke present simple tanpa alasan.
- Memakai beberapa tense dengan tepat menunjukkan bahwa grammarmu bukan hanya benar, tapi juga bervariasi.
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'present', label: 'Present simple & continuous' },
    { id: 'past', label: 'Past simple' },
    { id: 'perfect', label: 'Present perfect vs past simple' },
    { id: 'future', label: 'Will, going to & rencana' },
  ],
  items: [
    // present simple & continuous
    { section: 'present', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'Maria usually ___ the early shift at the warehouse.', options: ['works', 'is working', 'work'], answer: 'works', explain: '"usually" menunjukkan kebiasaan → present simple, dan Maria (she) perlu -s.' },
    { section: 'present', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'Please be quiet. The manager ___ on the phone right now.', options: ['is talking', 'talks', 'talk'], answer: 'is talking', explain: '"right now" = sedang terjadi saat ini → present continuous (is + -ing).' },
    { section: 'present', type: 'gap', sentence: 'Tom ___ coffee at work; he prefers tea.', translation: 'Tom tidak minum kopi di kantor; dia lebih suka teh.', base: 'not drink', answer: ["doesn't drink", 'does not drink'], explain: 'Kebiasaan → present simple. Untuk he/she/it negatifnya doesn\'t + bentuk dasar (drink, bukan drinks).' },
    { section: 'present', type: 'gap', sentence: 'At the moment I ___ with a friend because my flat is being repaired.', translation: 'Saat ini aku menumpang di rumah teman karena flatku sedang diperbaiki.', base: 'stay', answer: ['am staying', "'m staying"], explain: '"At the moment" dan situasi sementara → present continuous: am staying.' },
    { section: 'present', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'I am knowing the answer.', answer: false, explain: 'know adalah kata kerja keadaan, jadi tidak memakai -ing. Yang benar: I know the answer.' },
    { section: 'present', type: 'order', translation: 'Kami sedang mencari flat baru.', tokens: ['we', 'are', 'looking', 'for', 'a', 'new', 'flat'], end: '.', explain: 'Present continuous: subjek + are + looking. "look for" = mencari.' },
    { section: 'present', type: 'match', q: 'Pasangkan kalimat dengan artinya', pairs: [['She works nights.', 'Dia biasa kerja shift malam.'], ['She is working tonight.', 'Malam ini dia ada jadwal kerja.'], ['What do you do?', 'Apa pekerjaanmu?'], ['What are you doing?', 'Kamu sedang apa?']], explain: 'Present simple = kebiasaan/pekerjaan tetap. Present continuous = sekarang atau rencana yang sudah diatur.' },

    // past simple
    { section: 'past', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'I ___ my CV to three companies last week.', options: ['sent', 'have sent', 'send'], answer: 'sent', explain: '"last week" adalah waktu yang sudah selesai → past simple. send → sent (tak beraturan).' },
    { section: 'past', type: 'gap', sentence: 'We ___ to Manchester two years ago.', translation: 'Kami pindah ke Manchester dua tahun lalu.', base: 'move', answer: ['moved'], explain: '"ago" selalu dipakai dengan past simple. move adalah verba beraturan → moved.' },
    { section: 'past', type: 'gap', sentence: 'Sorry, I ___ your email yesterday.', translation: 'Maaf, aku tidak menerima emailmu kemarin.', base: 'not get', answer: ["didn't get", 'did not get'], explain: 'Negatif past simple = didn\'t + bentuk dasar. Jangan "didn\'t got".' },
    { section: 'past', type: 'match', q: 'Pasangkan verba dengan bentuk past-nya', pairs: [['buy', 'bought'], ['take', 'took'], ['leave', 'left'], ['pay', 'paid']], explain: 'Verba tak beraturan yang sering dipakai di tempat kerja; harus dihafal karena tidak memakai -ed.' },
    { section: 'past', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'Did you went to the meeting yesterday?', answer: false, explain: 'Setelah did, verba kembali ke bentuk dasar: Did you go to the meeting yesterday?' },
    { section: 'past', type: 'order', translation: 'Kapan kamu tiba di London?', tokens: ['when', 'did', 'you', 'arrive', 'in', 'London'], end: '?', explain: 'Pertanyaan past simple: kata tanya + did + subjek + bentuk dasar.' },

    // present perfect vs past simple
    { section: 'perfect', type: 'mcq', q: 'Kalimat mana yang benar?', options: ['I have finished the report yesterday.', 'I finished the report yesterday.', 'I have finish the report yesterday.'], answer: 'I finished the report yesterday.', explain: '"yesterday" adalah waktu selesai yang disebut → past simple, bukan present perfect.' },
    { section: 'perfect', type: 'gap', sentence: 'Siti ___ in the UK for three years, and she still loves it.', translation: 'Siti sudah tinggal di Inggris selama tiga tahun, dan dia masih menyukainya.', base: 'live', answer: ['has lived', 'has been living', "'s lived", "'s been living"], explain: 'Mulai dulu dan masih berlangsung + "for" → present perfect. has lived dan has been living sama-sama benar.' },
    { section: 'perfect', type: 'gap', sentence: 'Have you ever ___ to Scotland?', translation: 'Kamu pernah ke Skotlandia?', base: 'be', answer: ['been'], explain: 'Pengalaman dengan "ever" → present perfect. "been to" = pernah pergi ke suatu tempat dan sudah kembali.' },
    { section: 'perfect', type: 'mcq', q: 'Pilih kata yang tepat', sentence: 'I have known my manager ___ 2019.', options: ['since', 'for', 'in'], answer: 'since', explain: '2019 adalah titik mulai → since. "for" untuk lamanya waktu (for five years).' },
    { section: 'perfect', type: 'mcq', q: 'Pilih kata yang tepat', sentence: "I haven't received my payslip ___.", options: ['yet', 'already', 'just'], answer: 'yet', explain: 'yet dipakai di kalimat negatif dan tanya, biasanya di akhir kalimat. already dan just biasanya untuk kalimat positif.' },
    { section: 'perfect', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'I have seen her two days ago.', answer: false, explain: '"ago" menunjukkan waktu yang sudah selesai → past simple: I saw her two days ago.' },
    { section: 'perfect', type: 'order', translation: 'Aku baru saja menyelesaikan shift-ku.', tokens: ['I', 'have', 'just', 'finished', 'my', 'shift'], end: '.', explain: 'just ("baru saja") diletakkan di antara have dan past participle.' },
    { section: 'perfect', type: 'match', q: 'Pasangkan penanda waktu dengan tense-nya', pairs: [['last Friday', 'past simple'], ['since Monday', 'present perfect'], ['at the moment', 'present continuous'], ['every morning', 'present simple']], explain: 'Penanda waktu adalah kunci: waktu selesai → past simple, since/for → present perfect.' },

    // future
    { section: 'future', type: 'mcq', q: 'Pilih bentuk yang tepat (keputusan spontan)', sentence: "Oh, is the printer out of paper? Don't worry, I ___ some from the storeroom.", options: ['will get', 'will to get', 'getting'], answer: 'will get', explain: 'Keputusan spontan (baru tahu saat itu) → will + bentuk dasar, tanpa to. "getting" tanpa am tidak lengkap. going to dipakai untuk rencana yang sudah diputuskan sebelumnya.' },
    { section: 'future', type: 'mcq', q: 'Pilih bentuk yang benar', sentence: 'She has updated her CV. She ___ apply for the nursing job.', options: ['is going to', 'going to', 'is go to'], answer: 'is going to', explain: 'Rencana yang sudah diputuskan → be going to + bentuk dasar. Jangan lupa is/am/are.' },
    { section: 'future', type: 'gap', sentence: 'I promise I ___ late again.', translation: 'Aku janji tidak akan terlambat lagi.', base: 'not be', answer: ["won't be", 'will not be'], explain: 'Janji → will. Negatifnya will not, biasanya disingkat won\'t.' },
    { section: 'future', type: 'tf', statement: 'Kalimat ini benar untuk rencana yang sudah diatur (tiket sudah dibeli).', sentence: "I'm flying to Berlin on Friday.", answer: true, explain: 'Benar. Present continuous dipakai untuk rencana pribadi yang sudah diatur, dengan waktu yang jelas.' },
    { section: 'future', type: 'order', translation: 'Apa yang akan kamu lakukan akhir pekan ini?', tokens: ['what', 'are', 'you', 'going', 'to', 'do', 'this', 'weekend'], end: '?', explain: 'Pertanyaan going to: kata tanya + are + subjek + going to + bentuk dasar.' },
    { section: 'future', type: 'match', q: 'Pasangkan kalimat dengan fungsinya', pairs: [["I'll carry that for you.", 'tawaran spontan'], ["I'm going to learn German.", 'rencana atau niat'], ["I'm seeing the dentist on Monday.", 'janji temu yang sudah diatur'], ["I won't tell anyone.", 'berjanji']], explain: 'will untuk tawaran dan janji, going to untuk niat, present continuous untuk jadwal yang sudah diatur.' },
  ],
}
