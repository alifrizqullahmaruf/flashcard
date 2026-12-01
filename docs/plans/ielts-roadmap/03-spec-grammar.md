# Fase 3 — Spesifikasi materi grammar Klar English

Tujuan: 7 topik grammar yang paling menurunkan band pelajar Indonesia (riset `01-riset-ielts.md` §7),
dengan tampilan dan latihan **persis seperti Materi Klar Deutsch** (lesson markdown + 5 jenis latihan).

## Topik & file

| Grup (level) | Slug | File | Judul |
|---|---|---|---|
| b1 | `plural` | `lib/en/grammar/plural.ts` | Jamak -s & countable/uncountable |
| b1 | `tenses` | `lib/en/grammar/tenses.ts` | Tenses: present, past, present perfect, future |
| b1 | `articles` | `lib/en/grammar/articles.ts` | Articles a / an / the |
| b1 | `agreement` | `lib/en/grammar/agreement.ts` | Subject–verb agreement |
| b1 | `prepositions` | `lib/en/grammar/prepositions.ts` | Preposisi & kolokasi |
| b2 | `complex` | `lib/en/grammar/complex.ts` | Kalimat kompleks & kata penghubung |
| b2 | `formal` | `lib/en/grammar/formal.ts` | Formal vs informal (surat Writing Task 1) |

Setiap file mengekspor:

```ts
import type { TopicPractice } from '@/lib/de/exercises'
export const TOPIC = { slug: 'plural', title: '…', summary: '…' }   // summary ≤ 60 karakter
export const LESSON = `…markdown…`
export const PRACTICE: TopicPractice = { sections: [...], items: [...] }
```

## Lesson (markdown, bahasa Indonesia)

Gaya sama dengan `lib/de/lessons*.ts` (baca `lib/de/lessons.ts` dan `lib/de/lessons-a1f.ts` sebagai contoh):
- Paragraf pembuka: **kenapa ini sulit bagi orang Indonesia** (bahasa Indonesia tidak punya jamak wajib / artikel / perubahan verba) dan kenapa penting di IELTS (kriteria *Grammatical Range & Accuracy* — tulis dengan kata-kata sendiri, jangan menyalin descriptor resmi).
- 3–6 bagian `### Judul`, masing-masing: penjelasan singkat, daftar/tabel bila perlu, lalu blok contoh:

  ```
  ~~~contoh
  English sentence. | Terjemahan bahasa Indonesia.
  ~~~
  ```
  - 2–4 baris per blok. Baris contoh **dibacakan suara bahasa Inggris**, jadi: hanya kalimat **benar**, tanpa `|` di dalam kalimat, tanpa teks Indonesia di sisi kiri, tanpa tanda kurung penjelas di sisi kiri.
  - Panah `→` boleh di sisi kiri untuk perubahan bentuk (dibaca sebagai jeda): `one job → two jobs | satu pekerjaan → dua pekerjaan`.
- Bagian `### Kesalahan umum orang Indonesia`: daftar `~~salah~~ → benar` + alasan singkat (contoh salah HANYA di sini, dengan `~~ ~~`, tidak pernah di blok contoh).
- Bagian penutup `### Untuk IELTS`: 2–4 poin praktis (Writing Task 1 surat / Task 2 / Speaking).
- Panjang lesson: ±80–160 baris. Tabel markdown boleh (`| a | b |`) — tabel di luar blok contoh.
- **Bahasa Inggris British** (organise, colour, travelled, flat, CV, holiday) — sebut versi US bila relevan.
- Konteks: hidup & kerja di Eropa/UK (kantor, gudang, rumah sakit, sewa flat, wawancara kerja, email ke manajer). Kalimat contoh pendek (≤ 14 kata), wajar dipakai orang Inggris.
- Teks ditulis sendiri. Jangan menyalin dari Cambridge, British Council, IELTS.org, buku teks.

## Latihan (`TopicPractice`)

Tipe dan bentuk data: lihat `lib/de/exercises.ts` (tipe `Exercise`) dan contoh `lib/de/exercises-a1f.ts`.

- **3–4 section** per topik, **22–28 soal**, setiap section memakai **minimal 4 dari 5 tipe** (mcq, gap, order, tf, match). Tiap topik total punya semua 5 tipe.
- `explain` (wajib, bahasa Indonesia, 1–2 kalimat): kenapa jawabannya begitu, bukan sekadar mengulang jawaban.
- **mcq**: `q` (instruksi Indonesia), `sentence` opsional dengan `___`, `options` 3–4 (bahasa Inggris), `answer` persis salah satu `options`. Hanya **satu** jawaban yang benar — hindari opsi yang juga benar di British English.
  - Jika tanpa `sentence` berisi `___`, opsi sebaiknya kalimat bahasa Inggris lengkap (jawaban dibacakan).
  - Jangan pakai opsi `der/die/das`.
- **gap**: `sentence` dengan tepat satu `___`, `translation` (Indonesia), `base` (petunjuk: verba dasar / pilihan "a/an/the" / "in/on/at"), `answer`: SEMUA jawaban yang sah (mis. `["doesn't", "does not"]`, `["has worked", "has been working"]` bila keduanya benar). Pakai apostrof lurus `'`.
- **order**: `tokens` = kata-kata kalimat benar dalam urutan benar (huruf kecil kecuali `I`, nama diri, singkatan; koma menempel pada token: `'Monday,'`), `end` `.`/`?`/`!`, `translation` (Indonesia), `alt` untuk urutan lain yang juga benar (wajib dicek: keterangan waktu sering bisa di depan/belakang). Maks 9 token. Opsional `start`.
- **tf**: `statement` (Indonesia, mis. "Kalimat ini benar.") + `sentence` opsional (bahasa Inggris) + `answer`. Kalimat **salah** boleh di sini (hanya dibacakan bila `answer: true`).
- **match**: `q` (Indonesia), 3–4 `pairs`; **kolom kiri bahasa Inggris** (dibacakan), kolom kanan Indonesia atau bentuk lain. Semua sisi kanan harus unik.
- Kunci jawaban harus benar tanpa keraguan; bila ada 2 bentuk wajar, masukkan keduanya (gap) atau ubah soal (mcq).
- Tidak ada soal yang jawabannya bergantung pada US vs UK, kecuali topiknya memang itu.

## Fokus per topik

1. **plural** — jamak -s/-es/-ies, ejaan & pengucapan -s, jamak tak beraturan (people, children, women, staff), countable vs uncountable kantor (information, advice, equipment, furniture, luggage, feedback, research, accommodation, money), *much/many, a few/a little, a lot of*, *a piece of*, angka + jamak (*three years' experience*, *a two-year contract* — tanpa -s pada adjektiva majemuk).
2. **tenses** — present simple (rutinitas, -s orang ketiga) vs continuous (sekarang/sementara, rencana pasti), past simple (kemarin, last week, ago; verba tak beraturan umum), **present perfect vs past simple** (pengalaman/hasil sekarang, *for/since*, *already/yet/just*, vs waktu selesai yang disebut), future (*will* keputusan spontan/janji, *going to* rencana, present continuous jadwal pribadi). Penanda waktu sebagai kunci.
3. **articles** — a/an (bunyi, bukan huruf: *an hour, a university, an MBA*), a/an untuk pekerjaan (*She is a nurse*), the (sudah jelas/unik/kedua kali), tanpa artikel (jamak & uncountable umum, *at work, go to bed, by bus*, nama negara kecuali *the UK, the Netherlands*), *the* + superlatif.
4. **agreement** — he/she/it + -s, *does/doesn't*, *has*, *is/are* & *was/were*, subjek panjang (*The list of tasks is…*), *everyone/each/every + singular*, *there is/there are*, *one of the + plural noun + singular verb*, kata kolektif (*staff*, *team*, *police*) — sebut bahwa UK menerima *the team is/are*, jangan dijadikan soal mcq.
5. **prepositions** — waktu (*at 9am, on Monday, in June, at the weekend* (UK)), tempat (*at work, in the office, on the second floor*), kolokasi verba + preposisi (*depend on, apply for, responsible for, interested in, good at, arrive at/in, listen to, wait for, pay for*), dan **tanpa** preposisi (*discuss* ~~about~~, *contact* ~~to~~, *enter* ~~into~~ the room, *call* ~~to~~ me, *marry*), *by/until*, *for/during*, jebakan terjemahan langsung dari Indonesia.
6. **complex** — relative clauses (*who/which/that/where/whose*), conditionals 0/1/2 (dan 3 sekilas), penghubung kontras/sebab/akibat (*although, even though, whereas, however, because, because of, so, therefore, as a result*), tanda baca (*However,* di awal kalimat; ~~Although…, but…~~), menghindari kalimat terpotong. Ini pembeda band 6 → 7.
7. **formal** — surat GT Task 1: formal / semi-formal / informal; pembuka ↔ penutup (*Dear Sir or Madam → Yours faithfully*, *Dear Mr Smith → Yours sincerely*, *Dear Tom → Best wishes / Cheers*), tujuan surat di kalimat pertama, frasa sopan (*I would be grateful if…*, *Could you…?*, *I am writing to…*), tanpa singkatan (*I'm → I am*) dan slang di surat formal, passive untuk nada netral (*Mistakes were made*, *The heating has not been repaired*), meminta maaf / mengeluh / meminta dengan sopan.

## Pemeriksaan

`npx tsx scripts/en-grammar/validate.ts` (bentuk data, kunci jawaban ada di opsi, jumlah soal, blok contoh) dan `tests/unit/en-grammar.test.ts`. Setelah itu audit bahasa terpisah sebelum rilis (seperti Klar Deutsch).

---

## Fase 3b — 4 topik B2 tambahan (1 Des 2026)

Dasar: riset ulang (descriptor GRA Mei 2023; daftar kesalahan umum IDP; contoh *range* British Council Speaking; studi kesalahan mahasiswa Indonesia — passive peringkat 6). Format, aturan lesson & latihan **sama persis** dengan di atas.

| Grup | Slug | File | Judul |
|---|---|---|---|
| b2 | `passive` | `lib/en/grammar/passive.ts` | Passive voice |
| b2 | `modals` | `lib/en/grammar/modals.ts` | Modal verbs: should, must, might, could |
| b2 | `verbpatterns` | `lib/en/grammar/verbpatterns.ts` | Gerund vs to-infinitive |
| b2 | `comparatives` | `lib/en/grammar/comparatives.ts` | Comparatives & superlatives |

Urutan B2: complex → passive → modals → verbpatterns → comparatives → formal (formal terakhir karena memakai passive & modal).
Label level: B1 = "Fondasi · akurasi dasar".

### Fokus per topik

8. **passive** — be + V3 di present simple, past simple, present perfect, future/modal (*is made, was built, has been closed, will be sent, must be signed*); kapan dipakai (pelaku tidak penting/tidak diketahui; proses; nada netral & objektif di Task 2: *It is widely believed that…*, *It has been argued that…*); *by* + pelaku hanya bila penting; V3 tak beraturan umum (*paid, sent, written, taken, given, built*); kesalahan Indonesia: ~~is make~~, ~~was build~~, lupa *be* (~~The report written~~), passive untuk verba intransitif (~~The accident was happened~~), "di-" ≠ selalu passive. Jangan berlebihan (tiga passive berturut-turut terasa menghindar).
9. **modals** — kewajiban & saran: *must / have to / should / ought to*, *don't have to* ≠ *mustn't*; kemungkinan & *hedging* untuk Task 2/Speaking P3: *may, might, could* (*This may lead to…*, *It could be argued that…*), *will probably*; permintaan & izin sopan: *Could you…?*, *Would you mind + -ing?*, *May I…?*; kemampuan: *can / could / be able to*; bentuk: modal + verba dasar (~~must to go~~, ~~can goes~~, ~~should went~~). Perfect modal (*should have done*) sekilas saja.
10. **verbpatterns** — verba + -ing (*enjoy, avoid, finish, suggest, consider, mind, keep, admit, risk*), verba + to (*want, decide, hope, plan, refuse, afford, agree, offer, manage, need*), verba + objek + to (*ask/allow/advise someone to*), preposisi + -ing (*interested in working, good at solving, instead of driving, before starting*), **to sebagai preposisi**: *look forward to hearing*, *be used to working*; *stop/remember/try* + -ing vs to (beda makna); *suggest* tidak pernah + objek + to (~~suggest me to go~~ → *suggest going* / *suggest that I go*); *let/make* + verba dasar.
11. **comparatives** — -er/-est (1 suku kata; -y → -ier), *more/most* (2+ suku kata), tak beraturan (*good/better/best, bad/worse/worst, far/further*), *than*, *as … as*, *not as … as*, *the + superlatif* (*the most expensive city*), penguat (*much/far/a lot + comparative*, *slightly, a bit*), *the more…, the more…* sekilas; kesalahan Indonesia: ~~more cheaper~~, ~~more better~~, ~~the most cheapest~~, ~~than me~~ boleh (informal), *more … from* (~~bigger from~~ → *bigger than*, terjemahan "lebih … dari"). Untuk IELTS: membandingkan pilihan di Task 2 & Speaking (*Living in the city is more convenient than…*).

### Perbaikan kecil topik lama
- `plural`: soal *years' experience* — terima juga bentuk tanpa apostrof? **Tidak**; tetap kunci `years'` tapi `explain` menyebut bahwa *five years experience* tanpa apostrof sering terlihat namun tidak baku.
- `formal`: catatan bahwa *Dear Mr/Ms + nama keluarga*; banyak orang Indonesia tidak punya nama keluarga → pakai nama yang biasa dipakai orang itu, atau *Dear Sir or Madam* bila nama tak diketahui.
- `complex`: tambah 2–3 contoh bergaya Writing Task 2 (opini/argumen), karena Task 2 berbobot 2× Task 1.
