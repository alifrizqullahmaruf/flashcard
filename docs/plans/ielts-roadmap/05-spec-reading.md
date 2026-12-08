# Fase 4b — Spesifikasi Reading General Training Klar English

Tujuan:
- **2 set tes Reading GT lengkap** (2 × 40 soal) dengan format **IELTS versi komputer**: 3 section, 40 soal, 60 menit (sudah termasuk menulis jawaban), teks dan soal berdampingan.
- **Latihan dasar** untuk pelajar B1: satu teks pendek per jenis soal, dengan tips strategi berbahasa Indonesia.

Semua teks & soal **ditulis sendiri**. Jangan menyalin atau memparafrasekan buku Cambridge IELTS, British Council, IDP, ielts.org, atau situs latihan lain.

Riset format & skor: `01-riset-ielts.md` §1–3 (GT Reading: 60 menit, 40 soal, 2.150–2.375 kata; tabel band `lib/en/score.ts` `READING_GT`). Tipe data: `lib/en/tes/reading/types.ts`. Pemeriksa isian: `lib/en/tes/check.ts` (sama dengan Listening).

## File

| Isi | File | Ekspor |
|---|---|---|
| Set 1, Section 1–3 | `lib/en/tes/reading/s1n1.ts`, `s1n2.ts`, `s1n3.ts` | `export const SECTION: Section` |
| Set 2, Section 1–3 | `lib/en/tes/reading/s2n1.ts`, `s2n2.ts`, `s2n3.ts` | `export const SECTION: Section` |
| Latihan dasar | `lib/en/tes/reading/drills/<id>.ts` | `export const DRILL: Drill` |

`lib/en/tes/reading/index.ts` menyusun set dan latihan dasar. Nomor soal: Section 1 = **1–14**, Section 2 = **15–27**, Section 3 = **28–40**. Latihan dasar: mulai dari 1, 5–7 soal.

## Format per section (seperti tes asli GT)

| Section | Isi | Blok | Panjang teks | Jenis soal (disarankan) |
|---|---|---|---|---|
| 1 | Teks sehari-hari, faktual: iklan/pengumuman pendek A–E, jadwal, info layanan (pusat olahraga, bus kota, kursus komunitas, toko, perpustakaan) | 2 blok, masing-masing 1 teks | total 550–700 kata | blok 1: menjodohkan ke teks pendek A–E (`para`) atau `tfng`; blok 2: `gap` (kalimat/catatan) atau `mcq` |
| 2 | Teks kerja: deskripsi pekerjaan, kebijakan cuti, panduan keselamatan, pelatihan staf baru, kontrak, tunjangan | 2 blok, masing-masing 1 teks | total 600–750 kata | `tfng`, `headings`, `gap` (ringkasan/catatan/tabel), `multi` |
| 3 | Satu teks panjang minat umum, deskriptif/naratif (sejarah sebuah kanal, cara lebah berkomunikasi, kebiasaan tidur, desain kota ramah pejalan kaki) | 1 blok | 750–950 kata, 5–7 paragraf berlabel A–G | `headings` atau `para`, + `mcq`/`match` (menjodohkan fitur, mis. orang ↔ pendapat), + `gap` ringkasan |

- **Satu set (S1–S3) harus memuat ketujuh jenis**: `tfng`, `headings`, `para`, `match`, `mcq`, `multi`, `gap` (termasuk minimal satu grup **jawaban singkat**: `lines` berupa pertanyaan, mis. `"What must staff wear in the loading area? {{20}}"`).
- Total kata 3 section: **2.150–2.375**.
- Konteks hidup & kerja di UK/Eropa (Inggris British). Tingkat kesulitan naik: S1 paling mudah, S3 paling sulit. Target: pelajar band 5–7.
- Tanpa merek nyata, tanpa orang terkenal, tanpa topik sensitif (politik, agama, kekerasan).

## Teks (`passage`)

- `title` wajib; `subtitle` opsional (mis. *"Information for new members"*).
- `paragraphs`: setiap paragraf satu `text`. Paragraf boleh punya `heading` (judul kecil iklan/bagian) dan `label` (`A`, `B`, … berurutan).
  - **Label wajib** bila blok punya soal `headings` atau `para`. Label A–E dipakai juga untuk kumpulan iklan/pengumuman pendek di Section 1.
- Jangan menaruh judul paragraf di `heading` bila blok punya soal `headings` (itu membocorkan jawaban).
- Tanpa karakter `{`, `}`, `|` di teks. Boleh angka, £, %, tanggal.

## Soal (`groups`)

Instruksi dalam **bahasa Inggris persis gaya ujian**. Contoh:
- `tfng`: *"Do the following statements agree with the information given in the text? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this."*
- `headings`: *"The text has five paragraphs, A–E. Choose the correct heading for each paragraph from the list of headings below."*
- `para`: *"The text has six sections, A–F. Which section contains the following information? Write the correct letter, A–F."* (Boleh: *"You may use any letter more than once."*)
- `match`: *"Look at the following statements and the list of people below. Match each statement with the correct person, A–D."*
- `mcq`: *"Choose the correct letter, A, B, C or D."*
- `multi`: *"Choose TWO letters, A–E."*
- `gap`: *"Complete the sentences below. Choose NO MORE THAN TWO WORDS from the text for each answer."* / *"Complete the notes below. Choose ONE WORD ONLY from the text for each answer."* / *"Answer the questions below. Choose NO MORE THAN THREE WORDS from the text for each answer."*

Aturan:
- **Jawaban muncul berurutan di teks** untuk `gap`, `tfng`, `mcq` dalam satu grup (seperti tes asli). `headings`, `para`, `match` tidak harus berurutan.
- **Parafrase**: soal tidak memakai kata yang sama persis dengan kalimat di teks (kecuali nama/angka). Itu inti Reading IELTS.
- **`quote` wajib** di setiap item (kecuali `tfng` NOT GIVEN): **potongan persis** (huruf besar/kecil & tanda baca sama) dari satu paragraf di teks blok itu, 4–30 kata, berisi bukti jawabannya. `multi` memakai `quotes` (satu per jawaban benar). Validator mengecek kutipan ada di teks.
- **`tfng`**:
  - Tiap grup 4–7 pernyataan, berisi minimal satu TRUE, satu FALSE, satu NOT GIVEN.
  - FALSE = teks menyatakan **kebalikannya** (bisa ditunjuk kalimatnya). NOT GIVEN = topiknya disebut, tapi informasi spesifik itu **tidak ada** sama sekali. Ini yang paling sering salah; periksa dua kali.
  - `explain` untuk NOT GIVEN menjelaskan apa yang disebut teks dan apa yang tidak.
- **`headings`**: daftar judul lebih banyak dari paragraf yang ditanya (minimal +2), setiap judul dipakai paling banyak sekali, `answer` angka Romawi kecil (`i`, `ii`, …). Pengecoh: judul yang cocok dengan satu detail paragraf, bukan ide utamanya.
- **`para`**: `answer` = label paragraf di blok itu. `text` menggambarkan informasi dengan parafrase (*"a reason why the scheme was stopped"*).
- **`match`**: opsi A–… (orang, tempat, layanan), soal lebih sedikit atau sama dengan opsi, tiap soal satu jawaban benar.
- **`mcq`**: 4 opsi (A–D), pengecoh masuk akal (disebut di teks tapi tidak menjawab soal).
- **`multi`**: 5 opsi, 2 jawaban, `n: [a, a+1]`.
- **`gap`**: `limit` sesuai instruksi (`{ words: 2, number: true }` = "NO MORE THAN TWO WORDS AND/OR A NUMBER"). Jawaban **diambil persis dari teks** (validator mengecek `answer[0]` ada di teks), muat batas kata, dan kalimat soal gramatikal setelah diisi. `answer` memuat semua bentuk sah (`['3', 'three']`).
- `explain` (wajib, **bahasa Indonesia**, 1–2 kalimat): di mana buktinya dan kenapa pengecoh salah. Mis. *"Paragraf C bilang kartu bisa dipakai di semua cabang; pernyataan bilang hanya di cabang utama, jadi FALSE."*
- `context` section (bahasa Indonesia, 1 kalimat).

## Latihan dasar (`drills/`)

Untuk pelajar B1: teks pendek **200–320 kata**, bahasa lebih sederhana (kosakata B1), **5–7 soal satu jenis**, `tips` 3–5 butir strategi berbahasa Indonesia yang konkret (apa yang dicari, jebakan umum).

| id | Jenis | Judul |
|---|---|---|
| `tfng` | `tfng` | True / False / Not Given |
| `headings` | `headings` | Menjodohkan judul paragraf |
| `para` | `para` | Mencari informasi di paragraf |
| `match` | `match` | Menjodohkan fitur (orang/tempat) |
| `gap` | `gap` | Melengkapi kalimat & ringkasan |
| `short` | `gap` (pertanyaan) | Jawaban singkat |
| `mcq` | `mcq` | Pilihan ganda |

## Pemeriksaan

`npx tsx scripts/en-reading/validate.ts`: nomor lengkap & urut per section (14/13/13), jenis soal per set lengkap, kutipan ada di teks, jawaban `gap` ada di teks & muat batas kata, huruf/angka Romawi/label paragraf valid, `tfng` punya ketiga jawaban, panjang teks sesuai tabel. Lalu audit bahasa & kunci jawaban oleh reviewer terpisah. Unit test: `tests/unit/en-reading.test.ts`.
