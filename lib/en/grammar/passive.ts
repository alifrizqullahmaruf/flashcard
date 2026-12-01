/** Klar English grammar, topic 8 (b2): passive voice. Spec: docs/plans/ielts-roadmap/03-spec-grammar.md */
import type { TopicPractice } from '@/lib/de/exercises'

export const TOPIC = {
  slug: 'passive',
  title: 'Passive voice',
  summary: 'is made, was sent, has been fixed — kalimat pasif',
}

export const LESSON = `
Bahasa Indonesia membuat kalimat pasif dengan mudah: cukup awalan **di-** (*dibuat, dikirim, diperbaiki*), dan bentuknya sama untuk kemarin, sekarang, atau besok. Bahasa Inggris butuh **dua bagian**: **be** (yang berubah sesuai tense dan subjek: *is, was, has been, will be*) + **past participle / V3** (*made, sent, repaired*). Orang Indonesia sering lupa *be*, memakai bentuk dasar setelah *be* (bukan V3), atau memakai pasif untuk verba yang tidak bisa pasif seperti *happen*, karena di kepala kita "terjadi" dan "dibuat" terasa mirip.

Kenapa penting di IELTS? Penguji grammar melihat **variasi** struktur dan **ketepatan**. Kalimat pasif yang benar menunjukkan variasi itu, dan di Writing Task 2 pasif membantu nada yang **netral dan objektif** (*It is widely believed that …*). Tapi pasif yang bentuknya salah justru terlihat jelas sebagai kesalahan, jadi kuasai bentuknya dulu.

### Bentuk: be + V3
Yang berubah hanya **be**. V3-nya tetap sama di semua tense.

| Tense | Aktif | Pasif |
|---|---|---|
| Present simple | They **clean** the office. | The office **is cleaned**. |
| Present continuous | They **are repairing** the lift. | The lift **is being repaired**. |
| Past simple | They **built** it in 1998. | It **was built** in 1998. |
| Present perfect | They **have closed** the road. | The road **has been closed**. |
| Future (will) | We **will send** the contract. | The contract **will be sent**. |
| Modal | You **must sign** the form. | The form **must be signed**. |

*be* juga mengikuti subjek: *The parcel **was** sent* tetapi *The parcels **were** sent*.

~~~contoh
The office is cleaned every evening. | Kantor dibersihkan setiap sore.
The warehouse was built in 1998. | Gudang itu dibangun pada tahun 1998.
The main road has been closed for repairs. | Jalan utama sudah ditutup untuk perbaikan.
~~~

~~~contoh
Your contract will be sent by email. | Kontrakmu akan dikirim lewat email.
This form must be signed by your manager. | Formulir ini harus ditandatangani oleh manajermu.
The lift is being repaired at the moment. | Lift-nya sedang diperbaiki saat ini.
~~~

### V3 tak beraturan yang sering dipakai
| Dasar | V3 | Dasar | V3 |
|---|---|---|---|
| pay | **paid** | write | **written** |
| send | **sent** | take | **taken** |
| build | **built** | give | **given** |
| make | **made** | steal | **stolen** |

Dalam percakapan, *get* kadang menggantikan *be*: *I get paid on Fridays.* Di tulisan formal, pakai *be*.

~~~contoh
My wages are paid every Friday. | Gajiku dibayar setiap hari Jumat.
The letter was written in German. | Surat itu ditulis dalam bahasa Jerman.
Two laptops were stolen from the office. | Dua laptop dicuri dari kantor.
~~~

### Kapan memakai passive
- **Pelaku tidak diketahui**: *My bike was stolen.* (siapa pencurinya, kita tidak tahu)
- **Pelaku tidak penting atau sudah jelas**: *The bins are collected on Tuesdays.*
- **Fokus pada proses atau hasil**: *The parcels are checked, packed and sent the same day.*
- **Nada netral**, tidak menunjuk orang: *A mistake was made on my payslip.* (berguna di surat keluhan)

**by + pelaku** hanya dipakai bila pelakunya informasi yang penting atau baru. *by someone*, *by people*, *by them* biasanya tidak perlu karena tidak menambah apa-apa.

~~~contoh
My bike was stolen last night. | Sepedaku dicuri tadi malam.
The bins are collected on Tuesdays. | Tempat sampah diangkut setiap hari Selasa.
The new hospital was designed by a local architect. | Rumah sakit baru itu dirancang oleh arsitek lokal.
~~~

### Passive di Writing Task 2
Untuk memperkenalkan pendapat umum atau pendapat orang lain tanpa menyebut siapa:
- **It is widely believed that …** — banyak orang percaya bahwa …
- **It is often said that …** — sering dikatakan bahwa …
- **It has been argued that …** — ada yang berpendapat bahwa …
- **should be + V3** untuk solusi: *More money should be spent on …*

Jangan berlebihan. Tiga kalimat pasif berturut-turut terasa kabur, seolah kamu menghindar. Untuk **pendapatmu sendiri**, pakai kalimat aktif: *I believe …*, *In my view, …*

~~~contoh
It is widely believed that technology saves time. | Banyak orang percaya bahwa teknologi menghemat waktu.
It has been argued that working from home reduces stress. | Ada yang berpendapat bahwa bekerja dari rumah mengurangi stres.
More money should be spent on public transport. | Lebih banyak uang seharusnya dipakai untuk transportasi umum.
~~~

### "di-" tidak selalu passive
- Verba yang **tidak punya objek** (*happen, occur, arrive, die, appear, rise*) tidak bisa pasif, walaupun terjemahan Indonesianya terasa pasif atau berawalan *ter-*: "Kecelakaan itu terjadi" → *The accident happened.*
- Kalimat Indonesia seperti "Laporannya sudah saya kirim" lebih wajar diterjemahkan **aktif**: *I have already sent the report.*
- Sebaliknya, "lahir" dalam bahasa Inggris justru pasif: *I was born in …*

~~~contoh
The accident happened late at night. | Kecelakaan itu terjadi larut malam.
I have already sent the report. | Laporannya sudah saya kirim.
I was born in Surabaya. | Aku lahir di Surabaya.
~~~

### Kesalahan umum orang Indonesia
- ~~The car is make in Germany.~~ → The car is **made** in Germany. — pasif = *be* + V3, bukan *be* + bentuk dasar.
- ~~The hospital was build in 2010.~~ → The hospital was **built** in 2010. — build → built (tak beraturan).
- ~~The report written by Anna.~~ → The report **was written** by Anna. — tanpa *be*, kalimatnya tidak lengkap.
- ~~The windows have cleaned.~~ → The windows **have been cleaned**. — present perfect pasif butuh *been*.
- ~~The letters was sent yesterday.~~ → The letters **were** sent yesterday. — *be* ikut subjek jamak.
- ~~The accident was happened at night.~~ → The accident **happened** at night. — *happen* tidak bisa pasif.
- ~~I was borned in Bandung.~~ → I was **born** in Bandung. — V3-nya *born*, tanpa -ed.

### Untuk IELTS
- **Writing Task 2:** satu atau dua kalimat seperti *It is widely believed that …* atau *… should be encouraged* sudah cukup. Campur dengan kalimat aktif, dan nyatakan pendapatmu sendiri secara aktif.
- **Writing Task 1 (surat):** pasif membuat keluhan lebih netral: *The heating has not been repaired.* (frasa surat lainnya ada di topik Formal vs informal)
- **Speaking Part 2/3:** cocok untuk sejarah tempat atau proses: *It was built in the 19th century*, *My town is known for its market.*
- **Cek tiga hal:** apakah ada *be*? Apakah *be* sesuai tense dan subjek? Apakah V3-nya benar?
`

export const PRACTICE: TopicPractice = {
  sections: [
    { id: 'bentuk', label: 'Bentuk: be + V3' },
    { id: 'tense', label: 'Passive di tense lain' },
    { id: 'pakai', label: 'Kapan pakai passive & Task 2' },
    { id: 'kesalahan', label: 'Kesalahan umum' },
  ],
  items: [
    // bentuk
    { section: 'bentuk', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'English is ___ in many offices in the Netherlands.', options: ['spoken', 'speaking', 'speak', 'spoke'], answer: 'spoken', explain: 'Pasif = be + V3. V3 dari speak adalah spoken; spoke hanya bentuk past simple aktif.' },
    { section: 'bentuk', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'The warehouse ___ in 1998.', options: ['was built', 'was build', 'built', 'is built'], answer: 'was built', explain: 'Gudang tidak membangun dirinya sendiri → pasif. Tahun 1998 sudah lewat → was + V3 (built, bukan build).' },
    { section: 'bentuk', type: 'gap', sentence: 'In my new job, my wages ___ every Friday.', translation: 'Di pekerjaan baruku, gajiku dibayar setiap hari Jumat.', base: 'pay', answer: ['are paid', 'get paid'], explain: 'Rutinitas → present simple pasif: are + paid (wages jamak). get paid juga wajar dalam percakapan.' },
    { section: 'bentuk', type: 'gap', sentence: 'Two laptops ___ from the office last night.', translation: 'Dua laptop dicuri dari kantor tadi malam.', base: 'steal', answer: ['were stolen', 'got stolen'], explain: '"last night" → past simple pasif. Subjek jamak (two laptops) → were, lalu V3 stolen.' },
    { section: 'bentuk', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'The car is make in Germany.', answer: false, explain: 'Setelah be harus V3: The car is made in Germany. Bentuk dasar make tidak bisa dipakai di pasif.' },
    { section: 'bentuk', type: 'order', translation: 'Kantornya dibersihkan setiap sore.', tokens: ['the', 'office', 'is', 'cleaned', 'every', 'evening'], alt: [['every', 'evening', 'the', 'office', 'is', 'cleaned']], end: '.', explain: 'Subjek (the office) + is + V3 (cleaned). Keterangan waktu boleh di belakang atau di depan.' },
    { section: 'bentuk', type: 'match', q: 'Pasangkan verba dengan V3-nya', pairs: [['write', 'written'], ['take', 'taken'], ['give', 'given'], ['send', 'sent']], explain: 'V3 tak beraturan harus dihafal. Banyak yang berakhiran -en (written, taken, given).' },

    // tense
    { section: 'tense', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'The station ___ since Monday.', options: ['has been closed', 'was closed', 'is closed', 'has closed'], answer: 'has been closed', explain: '"since" → present perfect. Stasiun ditutup orang → pasif: has been + V3.' },
    { section: 'tense', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'Your new contract ___ to you by email tomorrow.', options: ['will be sent', 'will send', 'will be send', 'will sent'], answer: 'will be sent', explain: 'Future pasif = will be + V3. Kontrak tidak mengirim dirinya sendiri, jadi will send salah.' },
    { section: 'tense', type: 'gap', sentence: 'All the forms must ___ by Friday.', translation: 'Semua formulir harus ditandatangani paling lambat hari Jumat.', base: 'sign', answer: ['be signed'], explain: 'Modal + pasif = modal + be + V3: must be signed.' },
    { section: 'tense', type: 'gap', sentence: 'The windows ___ yet.', translation: 'Jendela-jendelanya belum dibersihkan.', base: 'not clean', answer: ["haven't been cleaned", 'have not been cleaned'], explain: '"yet" → present perfect. Pasifnya have + been + V3, dan negatifnya haven\'t been cleaned.' },
    { section: 'tense', type: 'tf', statement: 'Kalimat ini benar.', sentence: 'The heating is being repaired at the moment.', answer: true, explain: 'Benar. Present continuous pasif = is/are + being + V3: sedang diperbaiki.' },
    { section: 'tense', type: 'order', translation: 'Gajimu akan dibayar hari Jumat.', tokens: ['your', 'salary', 'will', 'be', 'paid', 'on', 'Friday'], alt: [['on', 'Friday,', 'your', 'salary', 'will', 'be', 'paid']], end: '.', explain: 'Future pasif: will + be + V3 (paid). on Friday boleh di depan atau di belakang.' },
    { section: 'tense', type: 'match', q: 'Pasangkan kalimat dengan tense-nya', pairs: [['The lift is checked every week.', 'present simple'], ['The lift was checked yesterday.', 'past simple'], ['The lift has been checked.', 'present perfect'], ['The lift will be checked tomorrow.', 'future (will)']], explain: 'V3-nya selalu checked; yang berubah hanya be: is, was, has been, will be.' },

    // pakai
    { section: 'pakai', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'It is often ___ that money cannot buy happiness.', options: ['said', 'say', 'saying', 'says'], answer: 'said', explain: 'Pola Task 2: It is + V3 + that … → It is often said that (sering dikatakan bahwa).' },
    { section: 'pakai', type: 'gap', sentence: 'It is widely ___ that remote work saves time.', translation: 'Banyak orang percaya bahwa kerja jarak jauh menghemat waktu.', base: 'believe', answer: ['believed'], explain: 'It is widely believed that … memperkenalkan pendapat umum tanpa menyebut siapa yang berpendapat.' },
    { section: 'pakai', type: 'gap', sentence: 'The new hospital was designed ___ a Danish architect.', translation: 'Rumah sakit baru itu dirancang oleh seorang arsitek Denmark.', base: 'by / with / from', answer: ['by'], explain: 'Pelaku dalam kalimat pasif memakai by. Di sini pelakunya informasi penting, jadi pantas disebut.' },
    { section: 'pakai', type: 'tf', statement: 'Kata "by someone" di kalimat ini perlu.', sentence: 'My wallet was stolen by someone.', answer: false, explain: 'by someone tidak menambah informasi. Cukup: My wallet was stolen. Sebut by + pelaku hanya bila penting.' },
    { section: 'pakai', type: 'tf', statement: 'Dalam esai Task 2, sebaiknya hampir semua kalimat dibuat pasif supaya terdengar akademis.', answer: false, explain: 'Terlalu banyak pasif membuat tulisan kabur dan seolah menghindar. Pakai pasif sesekali, dan nyatakan pendapatmu sendiri secara aktif.' },
    { section: 'pakai', type: 'order', translation: 'Banyak yang meyakini bahwa teknologi menghemat waktu.', tokens: ['it', 'is', 'believed', 'that', 'technology', 'saves', 'time'], end: '.', explain: 'Pola It + is + V3 + that + klausa, untuk pendapat umum dengan nada netral.' },
    { section: 'pakai', type: 'match', q: 'Pasangkan kalimat dengan alasan memakai passive', pairs: [['My bike was stolen.', 'pelaku tidak diketahui'], ['The bins are collected on Tuesdays.', 'pelaku sudah jelas'], ['It is widely believed that prices will rise.', 'nada objektif di Task 2'], ['The bridge was designed by Brunel.', 'pelaku penting, pakai by']], explain: 'Pasif dipakai ketika fokusnya pada kejadian atau hasil. Kalau pelakunya justru informasi penting, tambahkan by + pelaku.' },

    // kesalahan
    { section: 'kesalahan', type: 'mcq', q: 'Kalimat mana yang benar?', options: ['The accident happened at 6pm.', 'The accident was happened at 6pm.', 'The accident was happen at 6pm.'], answer: 'The accident happened at 6pm.', explain: 'happen tidak punya objek, jadi tidak bisa dibuat pasif, walaupun "terjadi" terasa pasif dalam bahasa Indonesia.' },
    { section: 'kesalahan', type: 'mcq', q: 'Pilih bentuk yang tepat', sentence: 'I ___ in Medan, but I grew up in Jakarta.', options: ['was born', 'born', 'was borned', 'am born'], answer: 'was born', explain: '"Lahir" dalam bahasa Inggris memakai pasif, dan untuk kelahiran seseorang bentuknya past: was born. V3-nya born, tanpa -ed.' },
    { section: 'kesalahan', type: 'gap', sentence: 'The report ___ by the night manager yesterday.', translation: 'Laporan itu ditulis oleh manajer shift malam kemarin.', base: 'write', answer: ['was written'], explain: 'Jangan lupa be: was + V3. write → written (bukan wrote).' },
    { section: 'kesalahan', type: 'gap', sentence: 'The letters ___ yesterday.', translation: 'Surat-surat itu dikirim kemarin.', base: 'send', answer: ['were sent', 'got sent'], explain: 'Subjek jamak (the letters) → were, bukan was. send → sent.' },
    { section: 'kesalahan', type: 'tf', statement: 'Ini kalimat yang lengkap.', sentence: 'The report written by Anna.', answer: false, explain: 'Tanpa be kalimatnya tidak lengkap. Yang benar: The report was written by Anna.' },
    { section: 'kesalahan', type: 'tf', statement: 'Kalimat "Laporannya sudah saya kirim" harus diterjemahkan dengan pasif.', answer: false, explain: 'Pelakunya disebut (saya), jadi kalimat aktif lebih wajar: I have already sent the report.' },
    { section: 'kesalahan', type: 'order', translation: 'Aku lahir di Surabaya.', tokens: ['I', 'was', 'born', 'in', 'Surabaya'], end: '.', explain: 'Lahir = was born (pasif, past). Jangan lupa was.' },
  ],
}
