# Rencana — Persiapan IELTS General Training untuk kerja

- Versi 2 (30 Nov 2026), disusun ulang dari riset [01-riset-ielts.md](01-riset-ielts.md). Semua angka & aturan di sini bersumber dari dokumen itu.
- Status:
- **Fase 0 selesai & live** (`7e09b3b`).
- **Fase 1 selesai** (belum di-push).
- Fase 2 berikutnya.
- K1–K3 memakai default (Academic opsional · "Klar English" di `/en` · data kata CC BY-SA).

## Tujuan
Pekerja Indonesia mencapai **band yang disyaratkan negara tujuannya** lewat modul bahasa Inggris di aplikasi yang sama dengan Klar.

Kenapa penting:
- Rata-rata resmi peserta GT Indonesia **5,83** (Listening 5,59 · Reading 5,95 · Writing 5,80 · Speaking 5,74).
- Angka itu di bawah syarat Australia (6 tiap skill), Kanada CLB 7 (6,0 tiap skill), dan Selandia Baru (6,5 overall).

**Target terukur:**
- Kosakata ±3.000 kata inti (fase awal) → ±5.000 kata (band 7).
- Latihan 4 modul format komputer.
- Simulasi penuh dengan **perkiraan band** per skill, dibandingkan dengan target negara tujuan.

## Keputusan

**Sudah diputuskan user:**
- Modul baru di aplikasi ini.
- General Training (tujuan kerja).
- Penilaian Writing/Speaking bertahap: nilai sendiri + rubrik dulu, AI menyusul.

**Harus diputuskan sebelum Fase 1** (default yang dipakai kalau tidak ada jawaban ditulis tebal):

| # | Keputusan | Pilihan | Default |
|---|---|---|---|
| K1 | Tenaga kesehatan (perawat, dokter) wajib **Academic** ±band 7 (NMC, AHPRA, NMBI, GMC) | Academic ikut prioritas / tetap opsional | **Opsional (Fase 7)**, tapi arsitektur sudah mendukung jenis tes `gt` & `academic` |
| K2 | Merek IELTS tidak boleh dipakai "in any way" untuk komersial | Nama produk & rute URL | **"Klar English"**, rute **`/en`**, deskripsi "persiapan IELTS General Training · tidak berafiliasi dengan IELTS" (⚠️ bukan nasihat hukum) |
| K3 | Daftar kata NGSL/BSL = CC BY-SA 4.0 | Data kata turunan dirilis CC BY-SA / minta izin penulis | **Terima CC BY-SA untuk data kata** (kode tetap tertutup) |

Rencana di bawah memakai default K2: rute `/en`, prefix data `en:`. Kalau user memilih lain, cukup ganti nama.

---

## Aturan konten, lisensi & hak cipta
- **Soal ditulis sendiri** mengikuti format resmi. Tidak menyalin buku/situs Cambridge, British Council, atau IDP.
- **Band descriptors resmi tidak disalin atau dimodifikasi** (hanya untuk pemakaian pribadi non-komersial). Rubrik aplikasi = daftar fitur yang bisa dicek, dengan **kata-kata sendiri**, plus tautan ke PDF resmi ielts.org.
- **Kosakata:**
  - Pakai NGSL 1.2, BSL 1.2, NGSL-Spoken, NGSL-GR (CC BY-SA 4.0) dan level CEFR dari CEFR-J 1.6 (komersial boleh dengan kutipan).
  - **Jangan pakai:** Oxford 3000/5000, English Vocabulary Profile, Academic Word List.
  - Teks kredit lengkap ada di riset §5. Kirim email sopan ke tim CEFR-J (disarankan riset).
- **Suara Piper:**
  - Boleh: `en_GB-alba`, `en_GB-northern_english_male`, `en_GB-southern_english_female` (CC BY/BY-SA), `en_GB-cori` (domain publik), `en_US-libritts_r` (CC BY).
  - Jangan: `en_US-ryan` (non-komersial).
  - Cek dulu sebelum dipakai: `alan`, `amy`, `lessac`.
  - Belum ada aksen Australia → keterbatasan yang ditulis di aplikasi.

## Format yang ditiru (format **komputer**; tes kertas di Indonesia berhenti pertengahan 2026)

| Modul | Di aplikasi |
|---|---|
| Listening ±30 mnt | 4 bagian × 10 soal; audio **sekali**; tanpa waktu pindah jawaban, 2 mnt cek ulang di akhir |
| Reading GT 60 mnt | S1 teks sehari-hari · S2 dua teks kerja · S3 satu teks panjang; 40 soal; teks & soal berdampingan (HP: tab), highlight |
| Writing GT 60 mnt | Task 1 surat ≥150 kata (±20 mnt) · Task 2 esai ≥250 kata (±40 mnt); penghitung kata di layar |
| Speaking 11–14 mnt | P1 4–5 mnt · P2 1 mnt persiapan + ≤2 mnt bicara (boleh catat) · P3 4–5 mnt |

Jenis soal yang harus ada:
- **Listening:** pilihan ganda, menjodohkan, label peta/denah, isian formulir/catatan/tabel/flow-chart, melengkapi kalimat, jawaban singkat.
- **Reading:** pilihan ganda, True/False/Not Given, menjodohkan informasi, menjodohkan judul, menjodohkan fitur, melengkapi ringkasan/catatan/tabel, label diagram, jawaban singkat.

## Aturan skor (semua ditampilkan sebagai **perkiraan**)
- **Listening & Reading GT:** 40 soal → band dengan tabel indikatif IDP (riset §2). Batas band 7 Reading GT = **35** (versi ielts.org yang lebih ketat).
- **Writing:** rata-rata 4 kriteria per task. Band Writing = (T1 + 2×T2) / 3, dibulatkan ke 0,5 (rumus pasti tidak dipublikasikan).
- **Speaking:** rata-rata 4 kriteria.
- **Band keseluruhan:** rata-rata 4 skill, dibulatkan ke 0,5 terdekat, dengan x,25 → x,5 dan x,75 → naik. Tes wajib memuat 3 contoh resmi: 6,25→6,5 · 3,875→4,0 · 6,125→6,0.
- **Pemeriksa jawaban Listening/Reading:**
  - ejaan UK & US diterima
  - huruf besar diabaikan
  - lebih dari batas kata = salah
  - kata bertanda hubung = 1 kata
  - dua jawaban = salah
  - angka & tulisan angka diterima ("15" = "fifteen")

---

## Arsitektur
Inti bersama `lib/learn/*` (Fase 0) dipakai Klar (`de`) dan Klar English (`en`). Kunci data Klar `de:*` tidak pernah berubah.

| Bagian | Lokasi |
|---|---|
| Kunci sinkron (klien = server) | `lib/learn/keys.ts` — tambah `en` ke `COURSES` |
| Penyimpanan, FSRS, streak | `lib/learn/storage.ts`, `lib/learn/srs.ts` |
| Konten & logika bahasa Inggris | `lib/en/*` (kosakata, tata bahasa, soal, skor band) |
| Komponen umum (audio, gambar kartu, rekam, timer) | dipindah ke `components/learn/` saat pertama dibutuhkan |
| Halaman | `app/en/*`; navigasi: Hari ini · Kartu · Latihan · Tes · Progress |
| Jenis tes | `TestType = 'gt' \| 'academic'` di profil; hanya Reading & Writing Task 1 yang berbeda |

---

## Fase & tugas

Setiap tugas: tsc, lint, tes, uji browser lebar HP. Setiap fase: build, commit, push, cek deploy.

### Fokus Eropa + "sama seperti Klar Deutsch" (keputusan user, 30 Nov 2026)
- **Klar English = struktur Klar Deutsch, topik IELTS, tujuan kerja di Eropa.**
  - Navigasi sama: Beranda · Materi · Kartu · Tes · Progress.
  - Level CEFR B1 → B2 → C1, ditampilkan dengan band IELTS (B2 ≈ 5,5–6,5, C1 ≈ 7–8; `lib/en/levels.ts`).
- **Negara tujuan diganti ke Eropa** (riset §6b):
  - UK (wajib IELTS for UKVI, 5,5 tiap skill)
  - Jerman Chancenkarte (Inggris B2 atau Jerman A1 → tautan ke Klar Deutsch)
  - Negara EU lain (tidak ada tes dari negara; pemberi kerja menentukan; target 5,5 bisa diubah)
  - Perawat UK/Irlandia/Malta (Academic ±7)
  - Lainnya
  - Australia/Kanada/Selandia Baru dihapus; profil lama jatuh ke "Lainnya" tanpa error.
- Visa **care worker UK tertutup** untuk pelamar dari luar UK sejak 22 Jul 2025 → disebut di aplikasi.
- **K1 diperbarui:** perawat jadi pilihan tujuan (profil `testType = 'academic'`), latihan Academic menyusul (Fase 7). Kosakata, grammar, Listening & Speaking tetap berlaku untuk mereka.

### Fase 2 — kosakata, dipecah per langkah
| Langkah | Isi | Status |
|---|---|---|
| 2a | Daftar kata resmi: `scripts/en-vocab/import.ts` → `lib/en/wordlist.ts` (NGSL 2.809 · BSL 1.744 · NGSL-Spoken 720 = **4.577 headword unik** + peringkat frekuensi, kredit CC BY-SA di header) | ✅ 30 Nov |
| 2b | Layar kartu dibuat **per kursus** lewat `components/learn/course.tsx` (Klar Deutsch = default) + mesin audio `components/learn/audio.ts`. Klar Deutsch identik (3 mode kartu dibandingkan dengan kode lama: struktur sama). English: `lib/en/progress.ts` (kunci `en:`), `components/en/course.tsx` (suara en-GB, label "Noun/Verb", "Indonesia → Inggris", tanpa mode Artikel), rute `/en/kartu/[level]/[cat]`. Diuji ujung-ke-ujung dengan dek uji sementara | ✅ 30 Nov |
| 2b-sisa | "Hari ini" (`/en/hari-ini`) & Latihan konteks (`/en/konteks`) memakai layar Klar Deutsch lewat konteks kursus; Klar Deutsch identik (Latihan konteks dibandingkan dengan kode lama) | ✅ 30 Nov |
| 2c | **31 dek, 3.047 kata** (`lib/en/vocab/*`, spesifikasi `02-spec-kosakata.md`). Ditulis 11 penulis paralel → validator (`scripts/en-vocab/validate.ts`) → duplikat antar-dek diselesaikan (`dedupe.ts`; 25 homograf beda arti sengaja dipertahankan, `homographs.ts`) → kata penting yang hilang ditambah → **audit bahasa 8 pemeriksa: 108 koreksi** (terjemahan, kolokasi, ejaan UK, fakta UK dicek ke gov.uk/acas/hse: upah minimum 2026, visa care worker, fit note, UK GDPR, dll.). Urutan belajar Listening-first: angka & tanggal → data diri → tempat tinggal → … → dek kerja B2 | ✅ 30 Nov |
| 2d | Audio suara Piper **Cori** (en_GB, dataset LibriVox domain publik) untuk 6.066 teks (`build.py --course en`); gambar kartu Fluent Flat dipilih per kata (`scripts/en-visual`), kunci kata+arti agar homograf punya gambar sendiri | selesai (6.066 audio · 433 gambar) |
| 2e | Dikte/kalimat rumpang menerima **ejaan UK & US** (`lib/en/spelling.ts`, aturan resmi IELTS); kolokasi & jebakan terjemahan langsung ada di hint setiap kartu | ✅ 30 Nov |
| 2f | Halaman `/en/kredit`: NGSL/BSL/NGSL-Spoken CC BY-SA 4.0 (data turunan ikut CC BY-SA), suara Cori, Fluent Emoji | ✅ 30 Nov |

### UI bersama (30 Nov 2026) — Klar English = tampilan Klar Deutsch
Komponen di `components/learn/` dipakai **kedua** kursus. Ubah satu tempat → keduanya ikut berubah.
- `BottomNav`: tab bar.
- `OnboardingGate`: sinkron + arahkan pengguna baru ke onboarding.
- `Logo`: bentuk "Klar" yang sama untuk semua kursus; Deutsch pakai warna gender, English pakai bar netral + nama bahasa.
- `ui.tsx`:
  - `Heading`, `Section`, `CourseSwitcher`, `StreakChip`
  - `RowLink`, `ProgressRow`, `CountsCard`, `StatHero`, `ListCard`
  - `OnboardingFrame`, `ChoiceList`, `StepTitle`, `DailyPacePicker`

Klar Deutsch dipindah ke komponen ini **tanpa perubahan tampilan**: 5 halaman dibandingkan sebelum/sesudah (teks + posisi setiap elemen di 390 px), hasilnya identik.

Pola halaman Klar English mengikuti Klar Deutsch:
- label kecil dalam bahasa target + judul Indonesia: Today/Hari ini, Vocabulary/Kartu, Grammar/Materi, Test/Tes IELTS
- urutan beranda sama: Hari ini → Target tes → Lanjut grammar → Kosakata
- Progress diawali kartu kesiapan besar

### Fase 1 — hasil ✅ (30 Nov 2026)
- `lib/en/score.ts`: tabel Listening & Reading GT, band Writing (T1 + 2×T2)/3, pembulatan overall dengan 3 contoh resmi, selisih ke target.
- `lib/en/targets.ts`: tujuan kerja di Eropa (lihat di atas), masing-masing dengan sumber resmi & tanggal cek.
- `lib/en/profile.ts` (`en:profile`, tersinkron).
- Halaman:
  - onboarding `/en/mulai-belajar` (tujuan → target → tanggal tes & kata per hari)
  - beranda `/en` (hitung mundur, target vs perkiraan)
  - `/en/progress` (target, sumber, tautan dokumen resmi)
  - Kartu/Latihan/Tes = halaman "segera hadir" yang jujur
  - pilihan bahasa `/mulai` membuka Klar English
- Logo "Klar ENGLISH" tanpa merek IELTS; pernyataan tidak berafiliasi di setiap halaman.
- 101 tes lulus (11 baru), build OK.
- Uji browser 390 px (profil incognito): alur pilih bahasa → onboarding → beranda, tidak ada scroll ke samping. Klar Deutsch tidak terpengaruh (profil & onboarding terpisah).

### Fase 0 — Inti bersama ✅ (30 Nov 2026, live di `7e09b3b`)
- [x] `lib/learn/keys.ts`: satu aturan kunci sinkron untuk klien & server. Ini memperbaiki **bug produksi**: server menolak `de:exam:a1` sehingga sinkron berhenti.
- [x] `lib/learn/storage.ts`, `lib/learn/srs.ts`. `lib/de/progress.ts` jadi lapisan tipis tanpa mengubah ekspor.
- [x] Aturan merge sinkron berlaku untuk semua kursus.
- [x] Rute terlindungi login (`/ielts` → **diganti `/en`** di Fase 1 sesuai K2).
- [x] 90 tes lulus (6 baru), build OK.

### Fase 1 — Kerangka + onboarding berbasis negara tujuan (1 sesi)
**Tugas:**
1. `COURSES` + `en`; proxy melindungi `/en`; hapus `/ielts` dari proxy.
2. `lib/en/targets.ts`: target per tujuan (riset §6).

   | Tujuan | Target | Catatan |
   |---|---|---|
   | UK (IELTS for UKVI) | 5,5 tiap skill | |
   | Australia Competent / Proficient | 6 / 7 tiap skill | |
   | Kanada | CLB 7 = 6,0 tiap skill; CLB 9 = L8 R7 W7 S7 | GT saja, tanpa One Skill Retake |
   | Selandia Baru | 6,5 overall | |
   | Tenaga kesehatan | — | mengarahkan ke catatan Academic (K1) |
   | Lainnya | isi sendiri | |
3. Onboarding `app/en/mulai`: tujuan → target, tanggal ujian, kata baru per hari.
4. `lib/en/score.ts`: konversi skor → band (tabel), band Writing, pembulatan overall, "selisih ke target" per skill.
5. Halaman Hari ini & Progress: band perkiraan vs target per skill (masih kosong sampai ada latihan).
6. Navigasi & layout `app/en/*`; pilihan kursus di `/mulai` (Klar Deutsch / Klar English).

**Tes:**
- pembulatan overall (3 contoh resmi + .375/.625/.875)
- tabel Listening & Reading GT (batas 30→6, 35→7 untuk Reading)
- target per negara
- kunci `en:` tersinkron

**Selesai jika:** user baru bisa memilih tujuan dan melihat target per skill; Klar Deutsch tidak berubah.

### Fase 2 — Kosakata kerja ±3.000 kata (3 sesi)
**Tugas:**
1. `scripts/en-vocab/import.ts`: impor NGSL 1.2 + BSL 1.2 + NGSL-Spoken, beri level CEFR dari CEFR-J. Simpan sumber + versi + tanggal unduh. Kredit lengkap di halaman Kredit.
2. Data kata `lib/en/vocab/*` per topik GT (riset §5):
   - perumahan & sewa, perbaikan, transportasi, pemesanan, belanja & keluhan, bank, kesehatan, keanggotaan, fasilitas komunitas, kursus
   - lowongan & melamar, CV & wawancara, kontrak & gaji, kebijakan kantor, K3, pelatihan, rapat & cuti, arah & peta, acara

   Isi tiap kartu:
   - kata, arti Indonesia, kelas kata, level CEFR
   - **kolokasi** (*make a complaint*, *apply for a position*)
   - contoh + terjemahan
   - ejaan UK/US bila beda
3. Urutan belajar: NGSL-Spoken & topik Listening P1–2 dulu (Listening paling lemah), lalu topik kerja (Reading S2, surat).
4. Mode **ejaan/dikte**: dengar → ketik; UK/US diterima; kesalahan ejaan berulang jadi kartu ulang.
5. Kartu kolokasi khusus kesalahan terjemahan langsung (*make a conclusion* ✗ → *draw/reach a conclusion*).
6. Audio Piper (suara "Boleh" saja); gambar kartu lewat `scripts/de-visual` yang dibuat umum (label emoji bahasa Inggris).
7. `scripts/en-vocab/validate.ts`: duplikat, field kosong, contoh memuat kata, kelas kata (Wiktionary EN), level CEFR ada.
8. Lisensi K3: data kata ditandai CC BY-SA 4.0 di halaman Kredit.

**Tes:** integritas konten, semua kartu punya audio, urutan prioritas, pemeriksa ejaan UK/US.

**Selesai jika:** ±3.000 kata dengan audio & arti; validator 0 kesalahan.

### Fase 3 — Tata bahasa yang paling menurunkan band pelajar Indonesia ✅ (1 Des 2026)
**Hasil:** 7 topik (`lib/en/grammar`, spesifikasi `03-spec-grammar.md`), 195 soal, audit bahasa 2 reviewer, 325 audio baru (Piper Cori). Layar Materi dipakai bersama Klar Deutsch (`components/learn/Materi.tsx`, HTML Jerman identik), progres topik di `lib/learn/topics.ts`, soal grammar masuk Hari ini. Cek: `npx tsx scripts/en-grammar/validate.ts` + `tests/unit/en-grammar.test.ts`.
Materi singkat berbahasa Indonesia + ±20 latihan per topik. Urutan sesuai data kesalahan (riset §7):
1. Jamak **-s** & countable/uncountable
2. **Tenses** (present simple/continuous, past, present perfect vs past simple, future)
3. **Articles** a/an/the
4. **Subject–verb agreement**
5. **Preposisi & kolokasi** (verba/nomina + preposisi; jebakan terjemahan langsung)
6. Kalimat kompleks: relative clauses, conditionals, kata penghubung (*although, whereas, therefore*). Ini pembeda band 6 → 7: "campuran sederhana-kompleks" → "beragam struktur kompleks, sering bebas salah".
7. Register formal vs informal untuk surat (passive, frasa sopan)

**Tes:** setiap soal punya jawaban benar dan alternatif yang sah; audit bahasa seperti Klar sebelum rilis.

### Fase 3b — Struktur band 7 ✅ (1 Des 2026)
Riset ulang (descriptor GRA Mei 2023, daftar kesalahan umum IDP, contoh *range* British Council, studi kesalahan mahasiswa Indonesia) → 4 topik B2 baru: **passive voice**, **modal verbs**, **gerund vs to-infinitive**, **comparatives & superlatives**. Urutan B2: complex → passive → modals → verbpatterns → comparatives → formal. Label B1 → "Fondasi · akurasi dasar". Perbaikan kecil: catatan nama tanpa nama keluarga (formal), contoh gaya Task 2 (complex). Total 11 topik, 307 soal. Spesifikasi: `03-spec-grammar.md` §Fase 3b.
Sengaja tidak: *word form* (masuk kosakata, Fase 6), struktur band 8+ (inversion, cleft).

### Fase 4 — Latihan format ujian, urutan sesuai kelemahan (5 sesi)
Dua set per modul. Konten: audit bahasa sebelum rilis.

1. **Listening (2 sesi)** ✅ (1 Des 2026)
   - **Hasil:** 2 set × 4 part × 10 soal (`lib/en/tes/listening`, spesifikasi `04-spec-listening.md`), naskah & soal ditulis sendiri, diaudit 2 reviewer. Audio multi-suara Piper (Cori + VCTK p228/p250/p243/p274, CC BY 4.0) dengan jeda baca seperti tes asli; manifest menyimpan waktu mulai tiap baris (`lib/en/listening-audio.json`).
   - Mode latihan per part (bisa jeda/ulang atau "seperti ujian"), simulasi penuh (diputar sekali, part otomatis berlanjut, 2 menit cek), pemeriksa jawaban sesuai aturan IELTS (`lib/en/tes/check.ts`: ejaan, batas kata, UK/US), rapor band + per part + per jenis soal, pembahasan dengan "dengar bagian ini" & transkrip. Hasil di `en:exam:listening` (tersinkron), tampil di Tes, Progress, Beranda. Cek: `npx tsx scripts/en-listening/validate.ts` + `tests/unit/en-listening.test.ts`.
   - 4 bagian sesuai format; dialog 2–3 suara.
   - Isian dengan batas kata, peta/denah, menjodohkan.
   - Mode ujian: putar 1×. Mode latihan: ulang + transkrip.
2. **Reading GT (1 sesi)** ✅ (9 Des 2026)
   - **Hasil:** 2 set × 3 section (14/13/13 soal, ±2.160 kata per set) + 7 latihan dasar B1 (satu jenis soal per teks pendek, tips bahasa Indonesia), `lib/en/tes/reading`, spesifikasi `05-spec-reading.md`. Setiap set memuat ketujuh jenis soal (TFNG, judul paragraf, informasi di paragraf, menjodohkan, pilihan ganda, pilih dua, isian/jawaban singkat). Diaudit reviewer terpisah.
   - Layar HP: tab Teks/Soal + tab per teks, ketuk kalimat untuk menandai, timer 60 menit (habis → langsung dinilai), rapor raw/40 → band GT + per section + per jenis soal, pembahasan dengan "Lihat di teks" yang menyorot kalimat bukti. Latihan per section tanpa waktu. Hasil di `en:exam:reading` (tersinkron), tampil di Tes, Progress, Beranda. Cek: `npx tsx scripts/en-reading/validate.ts` + `tests/unit/en-reading.test.ts`.
   - S1–S3 sesuai format; semua jenis soal resmi.
   - Panel teks + soal, highlight.
   - Penjelasan jawaban menunjuk kalimat di teks (terutama Not Given).
3. **Writing (1 sesi)**
   - Task 1 surat:
     - pemeriksa **3 poin wajib** (centang tiap poin)
     - **nada & format** (salam pembuka ↔ penutup, mis. *Dear Sir/Madam → Yours faithfully*)
     - penghitung kata
   - Task 2 esai.
   - Contoh jawaban band 6 & band 8 + catatan bedanya.
   - **Checklist grammar range** (conditional, passive, relative clause, konsesi, modal) dengan tautan ke topik Materi.
   - Nilai sendiri dengan **rubrik kata-kata sendiri** per kriteria; tautan ke descriptor resmi.
   - Peringatan: menghafal esai dipenalti.
4. **Speaking (1 sesi)**
   - P1 pertanyaan acak, P2 kartu topik (1 mnt siap + 2 mnt bicara, boleh catat), P3.
   - Rekam, dengar ulang, contoh jawaban bersuara.
   - Nilai sendiri per kriteria; latihan pelafalan khusus: konsonan akhir, /θ ð/, /v/, tekanan kata.
5. **Simulasi penuh**
   - 3 modul bertimer, Speaking terpisah.
   - Rapor: band per skill vs target negara, band overall, skill terlemah → masuk "Hari ini".

**Tes:**
- pemeriksa jawaban (aturan kata/ejaan/angka)
- jumlah soal per bagian = format
- skor → band
- semua klip punya audio
- sinkron hasil tes (`en:exam:*`)

### Fase 5 — Penilaian AI (setelah Fase 4 dipakai)
1. **Writing:** server action → Claude API (`claude-sonnet-5-5`), memakai **rubrik sendiri** (bukan teks descriptor).
   - Keluaran JSON: band per kriteria, 3 perbaikan utama, kalimat diperbaiki, cek 3 poin & nada surat.
   - Kunci API di Vercel env; batas harian per user; cache per esai.
2. **Speaking:** transkripsi dulu (Web Speech API gratis atau layanan STT — keputusan nanti), lalu nilai Fluency/Lexical/Grammar. **Pronunciation tetap nilai sendiri.**
3. Validasi: 20 esai contoh dengan band diketahui; rilis hanya jika selisih rata-rata ≤0,5 band.
4. Label "perkiraan AI, bukan nilai resmi". Jika API gagal → kembali ke nilai sendiri.

### Fase 6 — Kosakata band 7 (±5.000 kata)
NGSL-GR (perluasan ke 5.000) + NAWL opsional untuk Task 2 & Reading S3.

### Fase 7 — Opsional / sesuai K1
- **Academic:** Reading akademik + Writing Task 1 grafik/diagram, untuk tenaga kesehatan (target ±7).
- Aksen Australia/NZ.
- Riset negara Teluk, Taiwan, profesi non-kesehatan.

---

## Urutan sesi (±15)
| Sesi | Isi |
|---|---|
| 0 | ✅ Fase 0 |
| 1 | Fase 1 kerangka, onboarding negara tujuan, skor band |
| 2–4 | Fase 2 kosakata ±3.000 (Listening-first) |
| 5–6 | Fase 3 tata bahasa |
| 7–8 | Fase 4 Listening |
| 9 | Fase 4 Reading GT |
| 10 | Fase 4 Writing |
| 11 | Fase 4 Speaking + simulasi + rapor |
| 12+ | Fase 5 AI · Fase 6 · Fase 7 |

## Risiko
| Risiko | Penanganan |
|---|---|
| Prediksi band menyesatkan | Selalu "perkiraan"; tabel konversi diuji; minimal 2 set per modul |
| Hak cipta/merek IELTS | Soal & rubrik ditulis sendiri; nama produk tanpa "IELTS" (K2); tautan ke PDF resmi |
| Lisensi kosakata/suara | Hanya sumber "boleh" di atas; kredit lengkap; K3 |
| Data Klar rusak karena inti bersama | Kunci `de:*` tetap; tes sinkron & progres wajib lulus |
| Konten banyak & ditulis sendiri | 2 set per modul dulu; audit bahasa tiap fase |
| Biaya/akurasi AI | Fase terpisah, batas harian, validasi 20 esai |
| Aturan visa berubah | Tabel target di satu file (`lib/en/targets.ts`) dengan tanggal & sumber; cek ulang tiap 6 bulan |
