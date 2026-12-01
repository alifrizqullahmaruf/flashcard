# Fase 4a — Spesifikasi tes Listening Klar English

Tujuan: 2 set tes Listening lengkap (2 × 40 soal) dengan format **IELTS versi komputer**: 4 part × 10 soal, audio diputar **sekali**, ±30 menit, tanpa waktu memindah jawaban (2 menit cek di akhir). Semua naskah & soal **ditulis sendiri** — jangan menyalin/memparafrasekan buku Cambridge IELTS, British Council, IDP, atau ielts.org.

Riset format & skor: `01-riset-ielts.md` §1–3. Tipe data: `lib/en/tes/listening/types.ts`. Pemeriksa jawaban: `lib/en/tes/check.ts`.

## File

| Set | Part | File | Ekspor |
|---|---|---|---|
| s1 | 1–4 | `lib/en/tes/listening/s1p1.ts` … `s1p4.ts` | `export const PART: Part` |
| s2 | 1–4 | `lib/en/tes/listening/s2p1.ts` … `s2p4.ts` | `export const PART: Part` |

`lib/en/tes/listening/index.ts` menyusun set. Nomor soal: Part 1 = 1–10, Part 2 = 11–20, Part 3 = 21–30, Part 4 = 31–40.

## Format per part (seperti tes asli)

| Part | Isi | Pembicara | Panjang naskah | Jenis soal (disarankan) |
|---|---|---|---|---|
| 1 | Percakapan sehari-hari, transaksi (sewa flat, daftar dokter umum/GP, agen kerja, kursus malam, asuransi) | 2 orang | 600–750 kata | 10 isian formulir/catatan/tabel; boleh 1 grup mcq kecil |
| 2 | Monolog sehari-hari (induksi kerja di gudang/rumah sakit, tur fasilitas, info komunitas) | 1 orang (boleh 1 penanya singkat di awal) | 650–800 kata | **peta/denah (4–6)** + mcq atau match atau multi |
| 3 | Diskusi pendidikan/pelatihan (2 peserta kursus + tutor: tugas, proyek, presentasi) | 2–3 orang | 700–850 kata | mcq + match + multi (choose TWO) |
| 4 | Ceramah akademik ringan (topik umum: kebiasaan tidur pekerja shift, sejarah transportasi kota, kebun kota, desain kantor) | 1 orang | 750–900 kata | 10 isian catatan, **ONE WORD ONLY** |

Konteks: hidup & kerja di UK/Eropa. Tingkat kesulitan naik: Part 1 paling mudah, Part 4 paling sulit. Target: pelajar band 5,5–7.

## Naskah (`script`)

- Urutan: narator membuka part, jeda baca, percakapan, (narator + jeda di tengah bila ada grup kedua), narator menutup.
- Narator (selalu `who: 'narrator'`), templat:
  - `Part 1. You will hear a woman phoning a letting agency about a flat. First, you have some time to look at questions 1 to 6.` → `{ pause: 20 }` → `Now listen carefully and answer questions 1 to 6.`
  - Tengah: `Before the conversation continues, you have some time to look at questions 7 to 10.` → `{ pause: 20 }` → `Now listen and answer questions 7 to 10.`
  - Akhir: `That is the end of Part 1. You now have some time to check your answers.` → `{ pause: 10 }`
- **Jawaban muncul berurutan** sesuai nomor soal dalam satu grup.
- Setiap baris yang berisi jawaban diberi `q: [n]`. Baris dengan pengecoh tidak diberi `q`.
- **Pengecoh wajib**, seperti tes asli: pembicara mengoreksi diri (*"It's on the 14th — oh no, sorry, the 15th"*), semua opsi mcq disebut tapi hanya satu yang cocok, angka/nama yang mirip, parafrase (jawaban tidak memakai kata yang sama persis dengan soal mcq/match).
- Part 1 wajib punya: satu nama yang **dieja** huruf demi huruf, satu angka (harga/telepon/tanggal/waktu).
- Teks dibacakan TTS (Piper, aksen British). Tulis angka sebagaimana diucapkan agar tidak salah baca:
  - telepon/kode: kata per digit, *"oh seven nine three, double four…"*
  - harga: *"four hundred and fifty pounds"*; waktu: *"half past seven"*, *"seven thirty"*; tanggal: *"the fifteenth of March"*
  - ejaan nama: huruf dengan koma, *"That's B, A, R, N, E, S."*
  - Hindari singkatan yang bisa dibaca aneh (*Dr*, *St*, *approx.*, *e.g.*): tulis *Doctor*, *Street*.
- Bahasa Inggris British yang wajar dan lisan (*Right, OK, so…*, *Hang on*), kalimat tidak terlalu panjang. Tanpa kata kasar, tanpa merek nyata, tanpa orang terkenal.
- Pembicara: `speakers: { agent: { name: 'Agent', voice: 'm1' }, caller: { name: 'Caller', voice: 'f1' } }`. Suara: `f1`, `f2` (perempuan), `m1`, `m2` (laki-laki); `narrator` sudah otomatis. Dalam satu part, setiap pembicara beda suara. Variasikan antar part.

## Soal (`groups`)

- Instruksi dalam **bahasa Inggris persis gaya ujian**: *"Complete the form below."*, *"Choose the correct letter, A, B or C."*, *"Choose TWO letters, A–E."*, *"Label the plan below. Write the correct letter, A–H, next to Questions 11–15."*, *"What does the speaker say about each …? Choose FOUR answers from the box and write the correct letter, A–F, next to Questions 17–20."*
- **gap**: `limit` mis. `{ words: 1, number: true }` = "ONE WORD AND/OR A NUMBER". `lines` berisi `{{n}}`. Baris `# ` = subjudul, `- ` = butir, baris dengan ` | ` = baris tabel (baris pertama = header).
  - `answer`: SEMUA bentuk yang sah: `['15 March', 'March 15', '15th March', 'March 15th', '15/3']`, `['450', '£450']` (simbol mata uang di soal biasanya sudah tertulis: `£{{3}}`), angka & kata (`['3', 'three']`). Kapital tidak penting; ejaan UK/US otomatis disamakan.
  - Jawaban harus berupa kata **persis yang terdengar** di audio, dan muat dalam batas kata (validator mengecek).
  - Kalimat di `lines` harus gramatikal setelah jawaban dimasukkan.
- **mcq**: 3 opsi (A–C), `answer` huruf.
- **multi**: 5 opsi (A–E), 2 jawaban, `n: [21, 22]`. Satu tanda benar = satu poin.
- **match**: daftar opsi A–F/G (lebih banyak dari soal), setiap soal satu huruf; opsi boleh tidak terpakai, tidak boleh ada dua jawaban benar untuk satu soal.
- **map**: `map` = denah sederhana (persegi panjang). Bangunan/ruangan yang **diketahui** diberi `label`, yang **ditanyakan** diberi `letter` (A–H; lebih banyak huruf daripada soal). Tambahkan `labels` seperti *"Main entrance"*, *"You are here"*, *"N"*. Rute di audio harus bisa diikuti dari denah: *"go through the main entrance, turn left, and it's the second room on your right, opposite the lifts"*. Ukuran viewBox ±360 × 260; jangan ada bentuk yang tumpang tindih kecuali `path`/`green` di bawah bangunan.
- `explain` (wajib, **bahasa Indonesia**, 1–2 kalimat): di mana jawabannya terdengar dan kenapa pengecohnya salah. Mis. *"Awalnya ia bilang tanggal 14, lalu mengoreksi jadi 15 Maret."*
- `context` (bahasa Indonesia, 1 kalimat): situasi rekaman, untuk mode latihan.

## Pemeriksaan

`npx tsx scripts/en-listening/validate.ts`: nomor 1–40 lengkap & urut, setiap soal punya baris `q`, jawaban gap muat batas kata, huruf jawaban ada di opsi/denah, pembicara terdaftar, panjang naskah sesuai tabel. Lalu audit bahasa oleh reviewer terpisah, lalu audio (`scripts/en-audio/listening.py`).
