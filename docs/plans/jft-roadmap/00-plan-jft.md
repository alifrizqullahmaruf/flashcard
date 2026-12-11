# Rencana — Klar 日本語: persiapan JFT-Basic A2 untuk kerja

- Versi 1 (9 Des 2026). Rute `/ja`, prefix data `ja:`.
- Status: **Fase 1 selesai & sudah di `main`** (commit `7a955e5`).
- Fase 1.5 (paritas dengan Klar Deutsch/English): unduh offline (`/ja/offline` + tombol di Progress), readiness 50% kata matang + 50% pola dikuasai, manifest PWA netral untuk semua kursus.
- Fase 2 (selesai): contoh kalimat + furigana untuk seluruh 198 kata, Latihan konteks (`/ja/konteks`: rumpang & dikte), Dialog per deck (12 deck), latihan JFT per bagian (`/ja/tes/latihan/[section]`), tanggal tes & hitung mundur.

## Tujuan
Pekerja Indonesia lulus **JFT-Basic A2.2 (skor 200+)**, syarat bahasa visa kerja SSW (Tokutei Ginou).

## Fakta tes (sumber: situs resmi JFT-Basic, jpf.go.jp/jft-basic)
- Tes komputer dari The Japan Foundation, ±60 menit, diadakan berkali-kali dalam setahun; hasil langsung keluar.
- 4 bagian: Huruf & Kosakata · Percakapan & Ekspresi · Mendengar · Membaca.
- Skor 10–250. Sejak Agustus 2026: A1 = 145–174 · A2.1 = 175–199 · A2.2 = 200–250.
- Irodori: Starter → A1, Elementary 1 → A2.1, Elementary 1+2 → A2.2.
- JLPT N4 juga diterima untuk SSW, tapi hanya 2× setahun (Juli & Desember).

## Keputusan (dari user)
- Jalur `/ja` di Klar, mengikuti pola `/de` dan `/en` (lib/learn bersama, CourseApi).
- Label target: "JFT-Basic A2 · untuk kerja".
- Romaji **selalu tampil** saat belajar; **disembunyikan** di simulasi (juga furigana).
- Ketik jawaban: romaji otomatis jadi kana, dicek dalam kana (katakana = hiragana, ー = vokal panjang, ou = oo).
- Suara: suara perangkat (ja-JP) dulu.
- Skor simulasi = persen per bagian, bukan konversi 10–250 (rumus resmi tidak dipublikasikan).
- Hasil simulasi tidak mengubah jadwal FSRS.

## Aturan konten
- Kosakata, kalimat, dan soal **ditulis sendiri**. Tidak menyalin buku Irodori atau soal resmi.
- Urutan goresan: KanjiVG (CC BY-SA 3.0), dimuat per huruf, kredit di `/ja/kredit`.
- Romaji ↔ kana: WanaKana (MIT).

## Fase 1 (selesai)
| Bagian | Isi |
|---|---|
| Inti | `COURSES` + `'ja'`; `lib/ja/text.ts` (furigana `漢字[かんじ]`, cloze `{{は}}`, romaji, normalisasi kana); `Word.ruby` |
| Kartu | 4 deck kana + 12 deck A1/A2.1/A2.2 (406 kartu), furigana di judul kartu, baris romaji, mode ketik kana; kanji per deck + urutan goresan; contoh kalimat + furigana untuk seluruh 198 kata; tab Dialog (12 deck) |
| Materi | 10 topik: partikel & kata sifat (A1); izin, keinginan/urutan, bentuk biasa, perbandingan (A2.1); syarat/bantuan, ungkapan kerja, potensial, penghitung (A2.2) |
| Konteks | `/ja/konteks`: kalimat rumpang & dikte dari kalimat contoh kata yang sudah dipelajari |
| Tes | Simulasi 4 bagian (32 soal, 45 dtk/soal) + latihan per bagian dengan skor terbaik, level materi A1/A2.1/A2.2, riwayat `ja:exam:jft` |
| Lainnya | Onboarding (target, mulai dari kana/A1, kecepatan, tanggal tes + hitung mundur), Beranda, Hari ini, Progress (siap = 50% kata matang + 50% pola), tabel kana, kredit, unduh offline |
| Kode bersama | `CourseApi.typed` (penilaian ketik per kursus), tombol huruf khusus dari `grammar.typingKeys`, `CourseApi.loadDialogs`, marka kata dialog Jepang |

## Fase berikutnya (usulan)
1. ~~Kalimat contoh per kata~~ (selesai) dan ~~Dialog~~ (selesai, masih memakai suara perangkat).
2. Audio rekaman (Piper/VOICEVOX dengan lisensi yang cocok) menggantikan suara perangkat, termasuk dialog.
3. Konten lanjutan: lebih banyak deck A2.1/A2.2 (±1.000 kata), teks bacaan panjang (pengumuman, jadwal, papan tanda).
4. Listening berbentuk percakapan pendek bernaik audio, bukan hanya kata.
5. Latihan menulis kanji (trace).
