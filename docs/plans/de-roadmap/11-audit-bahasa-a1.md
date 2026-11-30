# Audit bahasa Jerman — Klar A1 (2026-11-30)

Cakupan: 932 kata (25 kategori), 14 materi grammar, semua latihan & Latihan konteks, 8 set ujian (Lesen/Hören/Schreiben/Sprechen), teks UI & judul topik A1–C2, pemetaan Wortliste resmi, audio.
Metode: validator Wiktionary (genus & jamak), cek otomatis (ejaan ae/oe/ue/ss, spasi, tanda baca, sinkron audio), lalu review bahasa dua putaran independen + cek silang antar-file.

Status awal: **0 salah genus/jamak**, semua 932 kata & 57 klip ujian punya audio yang cocok dengan teksnya, 78 tes lulus.
Hasil: **19 kesalahan** + **±80 hal kecil**. Belum ada yang diperbaiki.

> Catatan: kalimat contoh / teks Hören yang diubah harus dibuat ulang audionya (`scripts/de-audio`).

## Status perbaikan (2026-11-30)
- **Bagian A (19 kesalahan): selesai.** Termasuk 29 kata Wortgruppen baru → 961 kata A1, cakupan resmi **786/786**. Deutschland & Europa disimpan sebagai nama diri (tanpa artikel di kartu). Validator diberi daftar kata sifat-jadi-benda (Wiktionary menaruhnya di halaman feminin).
- Audio kata (2226) & ujian (57 klip) dibuat ulang; validator 0 mismatch; 79 tes lulus (tes baru: salam penutup Schreiben, cakupan resmi 100%).
- UI kesiapan menghitung **787 kartu** resmi: *Morgen* (pagi) dan *morgen* (besok) dua kartu untuk satu headword resmi.
- **Bagian B (hal kecil): selesai**, dengan tiga keputusan:
  - *viel / wenig / mehr*: jenis kata dibiarkan (pengelompokan saja, tidak memengaruhi latihan).
  - Possessif *sein*: tidak dibuat kartu terpisah (bentrok dengan kata kerja *sein*); dijelaskan di hint *dein*.
  - "ihr" huruf kecil di latihan *Ihr*: tetap diterima (pemeriksa jawaban mengabaikan huruf besar), penjelasannya kini menekankan bedanya.
- Kode: suara Jerman tidak lagi membaca glos Indonesia (`stripGloss`, `pairSpeech`; soal "Apa arti…" membacakan kalimat Jermannya); jawaban ketik mengabaikan tanda baca akhir; kartu konteks memilih kata persis (*frei* bukan *Freitag*); formulir Schreiben menerima nomor telepon dengan "/" atau "-".
- Audio dibuat ulang (2216 teks, 57 klip ujian), 29 file audio yatim dihapus; 83 tes lulus.

---

## A. Kesalahan (harus diperbaiki)

### Kosakata
| # | Lokasi | Sekarang | Perbaikan | Alasan |
|---|---|---|---|---|
| 1 | `vocab/a1/formular.ts:16` | "im ersten Stock" → "lantai satu" | "lantai dua" | *erster Stock* = 1 lantai di atas lantai dasar |
| 2 | `vocab/a1/koerper.ts:28` | "im ersten Stock" → "lantai satu" | "lantai dua" | idem |
| 3 | `vocab/a1/zahlen.ts:38` | "im zweiten Stock" → "lantai dua" | "lantai tiga" | idem |
| 4 | `vocab/a1/verben.ts:36` | "leben **in** Bali" | "leben **auf** Bali" | pulau memakai *auf* |
| 5 | `formular.ts:25–27`, `leute.ts:12–13` | Verwandte, Erwachsene, Jugendliche, Bekannte, Beamte = `die` + `Pl.` (tampil "die Verwandte · Plural") | `der` + jamak `die Verwandten` dst.; bentuk feminin di hint (*die Bekannte*, *die Beamtin*) | "die Verwandte" itu feminin tunggal, bukan jamak; "die Beamte" tidak ada |

### Latihan (jawaban benar ditolak / dua jawaban benar)
| # | Lokasi | Masalah | Perbaikan |
|---|---|---|---|
| 6 | `exercises.ts:58` | "Heute kocht der Vater." ditolak | tambah `alt` |
| 7 | `exercises-a1c.ts:42` | "Um sieben Uhr stehe ich auf." ditolak | tambah `alt` |
| 8 | `exercises-a1d.ts:45` | "Bitte warten Sie einen Moment." ditolak | tambah `alt` |
| 9 | `exercises.ts:134` | match: "Heute/Morgen … lerne ich" dua-duanya benar | buat pasangan unik |
| 10 | `exercises-a1b.ts:26` | match: "Ich habe keine Katze" juga benar | ganti item |
| 11 | `exercises-a1b.ts:21` | "Er sucht ___ Schlüssel" — *seine* (jamak) juga benar | ganti kata benda (Ball/Pass/Hund) |
| 12 | `exercises-a1d.ts:23` | "Anna sucht ___ Schlüssel" — *ihre* juga benar | terima `ihre` / ganti kata benda |
| 13 | `exercises-a1f.ts:31` | "Ich ___ leider keine Zeit." jawaban *hatte* — tanpa penanda lampau, *habe* juga benar | "Gestern ___ ich …" + terjemahan lampau |
| 14 | `exercises-a1f.ts:32` | "Wir ___ einen Termin" jawaban *hatten* — *haben* juga benar | "Letzte Woche ___ wir …" |

### Ujian
| # | Lokasi | Masalah | Perbaikan |
|---|---|---|---|
| 15 | `pruefung/a1/hoeren.ts:73` | "…nicht vor dem Kino, treffen wir uns lieber im Café…" tidak gramatikal (juga di audio) | "…nicht vor dem Kino, **sondern** lieber im Café…" + buat ulang audio |
| 16 | `pruefung/a1/hoeren.ts:89` | penjelasan "Kaffee ist ihm zu spät am Abend" tidak gramatikal | "Am Abend trinkt er keinen Kaffee; er nimmt einen Tee." |
| 17 | `pruefung/a1/lesen.ts:26` | "Das Essen ist schon fertig" = richtig, padahal pizza masih harus dipanaskan | "Jonas muss heute nicht kochen." |
| 18 | `pruefung/score.ts:64` (CLOSING) | penutup surat sah tidak terdeteksi: "Gruß" (`\b` tidak bekerja setelah ß), "Schöne/Freundliche Grüße", "Alles Liebe", "Bis Samstag", "Tschüs" → kehilangan 0,5 poin | regex dengan flag `u` + varian di atas; `\blg\b`/`\bvg\b` (sekarang "Erfolg" terhitung penutup) |

### Data resmi
| # | Lokasi | Masalah | Perbaikan |
|---|---|---|---|
| 19 | `official.ts` / dokumen plan / UI | Klaim "679/679 = 100%" hanya daftar alfabetis. Daftar resmi = 679 + Wortgruppen → **786 kata unik**; tercakup **757 (96,3%)**. UI menampilkan 758 (Morgen & morgen terhitung dua). Tiga angka berbeda: 679, 758, "±650" (`content.ts:60`) | Tambah 29 kata Wortgruppen yang hilang: vierzehn, fünfzehn, achtzehn, neunzehn, Milliarde, vierte, halb, Viertel, Sekunde, Wochentag, Sonnabend, Frühjahr, Meter, Zentimeter, Kilometer, Prozent, Gramm, Pfund, Kilogramm, Deutschland, Europa, Deutsche, deutsch, Europäer, europäisch, Norden, Süden, Westen, Osten; samakan angka |

---

## B. Hal kecil (disarankan)

### Aturan grammar yang terlalu mutlak
- `lessons.ts:60` -um/-ment/-ma → das: pengecualian **die Firma, die Oma, der Moment**.
- `lessons-a1c.ts:12, 26` -er/-el jamak tidak berubah: hanya maskulin/netral; feminin +n (*Schwestern, Kartoffeln*).
- `lessons-a1d.ts:58` imperatif "tanpa -st": gagal untuk *lies!, iss!* → "tanpa akhiran -(s)t".
- `lessons-a1e.ts:56`, `exercises-a1e.ts:32` bilangan urutan: tambah pengecualian **achte**.
- `exercises.ts:57` "cuaca semuanya der" → hanya Regen/Schnee/Wind (*das Wetter, die Sonne*).
- `exercises.ts:66` -ik/-ion "selalu die" → "hampir selalu".
- `exercises.ts:159` *kein Hund* di "Das ist kein Hund" = pelengkap setelah *sein*, bukan subjek.
- `vocab/a1/essen.ts:12` hint minuman der: pengecualian juga *die Milch, die Cola, die Limonade*.
- `vocab/a1/alltag.ts:12` *ausziehen* (pindah keluar) = **ist** ausgezogen.
- `content.ts:109` (B1) "keine Lust, zu …" → "keine Lust, … zu machen".

### Terjemahan / arti Indonesia
- `zeit.ts:57` *spät* ≠ "terlambat" (terlambat = *zu spät*).
- `pronomen.ts:20` "kakakku" & `familie.ts:12` "Adik perempuanku" → "saudara laki-laki/perempuanku".
- `verben.ts:12`, `lessons-a1b.ts:75` *sollen* = "disuruh/harus", bukan "sebaiknya" (= *sollte*).
- `lessons.ts:285` *sondern* diterjemahkan "tetapi" → "melainkan".
- `pronomen.ts:13` *ihr* juga "milik mereka".
- `reisen.ts:14` Rezeption = meja resepsionis (bukan orangnya).
- `reisen.ts:22`, `wetter.ts:26` *ans/am Meer* = ke/di pantai, bukan "ke laut".
- `koerper.ts:21` Fuß = seluruh kaki bawah, bukan telapak.
- `arbeit.ts:33` Friseur = penata rambut (bukan hanya tukang cukur); `arbeit.ts:9` Job "santai" → "informal".
- `wohnen.ts:25` "pemilik sewaan" → "pemilik rumah sewa / induk semang".
- EYD: `einkaufen.ts:28` kaos → **kaus**; `kommunikation.ts:15` perangko → **prangko**; `leute.ts:30` barbeque → **barbekyu**.
- `exercises-a1f.ts:85` "Yang paling aku suka minum air." → "Aku paling suka minum air."
- Gloss kembar di mode Indonesia→Jerman (hanya satu jawaban diterima): toko (Geschäft/Laden), buka (offen/geöffnet), di atas (oben/auf), di bawah (unten/unter), tidak (nein/nicht), membayar (zahlen/bezahlen), akhir (Ende/Schluss), jawaban (Antwort/Lösung), anak perempuan/laki-laki (Mädchen/Tochter, Junge/Sohn) → beri penanda pembeda.

### Kalimat Jerman kurang baku
- Koma setelah salam penutup: `pronomen.ts:42`, `formular.ts:19`, `lessons-a1f.ts:273` (contoh surat Schreiben!) → tanpa koma, nama di baris baru.
- `adverbien.ts:21` "Die Tür öffnet **sich** automatisch."
- `schule.ts:39` "ein Beispiel **geben/nennen**".
- `alltag.ts:25` "Klicken Sie hier an." → "Klicken Sie das Feld an."
- `dinge.ts:19` "Das Gewicht vom Koffer" → "Der Koffer wiegt 20 Kilo."
- `formular.ts:21` "Er hat eine ausländische Firma" (= dia memiliki) → "Er arbeitet bei einer ausländischen Firma."
- `dinge.ts:34` lantai tiga → empat (hint sudah menjelaskan, terjemahan belum).

### Data kata
- `leute.ts:41` freuen → **sich freuen**; `formular.ts:15` anmelden → "er meldet (sich) an".
- `adverbien.ts:24` lieber `adj` → `other`; `farben.ts:29–30` viel/wenig vs mehr: samakan jenis kata.
- Kata kerja pisah tanpa hint "Terpisah": kennenlernen, mitbringen, mitmachen, anbieten, umsteigen, abfliegen, anmachen, ausmachen, vorstellen.
- Possessif *sein* ("miliknya") belum punya kartu (kemungkinan).
- `context.ts:31` kartu *frei*: yang dikosongkan "Freitag", bukan "frei".

### Ujian
- `lesen.ts:16` "andere Straße" → "Maria ist umgezogen."; `lesen.ts:73` "Im August" → "Vom 3. bis 14. August"; `lesen.ts:153` "Am Kino" → "Vor dem Kino".
- `hoeren.ts:59` "bereit zum Einsteigen" → "Wir beginnen jetzt mit dem Einsteigen."; `:113` "Herr Hausmeister" → nama keluarga; `:134` "gibt es heute Schuhe billiger" → "sind heute die Schuhe billiger"; `:135` "vom Kurs A1" → "im Kurs A1".
- `schreiben.ts` accept kurang varian: "Doppelzimmer mit Frühstück", "2/zwei Personen", tanggal dengan tahun/"am", nomor telepon dengan "/" "-", "vierundzwanzig Jahre".
- `schreiben.ts:51` cue "tag" cocok dengan "Guten Tag"; `schreiben.ts:25` cue "zeit" cocok dengan "keine Zeit".

### Latihan lain
- `exercises-a1b.ts:59` "Hier ___ man nicht rauchen": *kann* juga idiomatis → beri "(larangan)".
- `exercises-a1d.ts:10` "Tom und ___ Schwester": *deine* juga gramatikal → beri konteks.
- `exercises-a1d.ts:13` "ihr" huruf kecil diterima tanpa catatan (pelajaran justru soal huruf besar *Ihr*).
- `alt` urutan kata: `exercises-a1c.ts:31`, `exercises-a1f.ts:65`, `exercises-a1f.ts:81`.
- `answer.ts:13` jawaban ketik dengan titik ("der Tisch.") dianggap salah → buang tanda baca.

### UI & audio
- `components/de/WordFaces.tsx:20` "Maskulin/Feminin/Neutrum" → **Maskulinum/Femininum/Neutrum**.
- Teks Indonesia ikut dibacakan suara Jerman: "Kamu tidak perlu datang.", "ihr (kalian)", "(Anda)", "(aku)", "(dia pr)", "die (tunggal/jamak)" (`speech-texts.ts` `solution()` / `matchSpeakable()`) → buang glos Indonesia sebelum TTS.

---

## C. Sudah dicek & benar
Genus & jamak semua kata benda · semua bentuk Perfekt & haben/sein · kata kerja pisah/tak terpisah · kasus setelah preposisi · tabel konjugasi & Dativ · materi Perfekt/Dativ/Sopan · register aku/kamu vs saya/Anda konsisten · semua soal Sprechen & jawaban Hören didukung teksnya · format & durasi ujian, batas lulus 60 / tertulis 35, skala nilai · istilah resmi (Start Deutsch 1, Teil, Richtig/Falsch, Bestanden) · semua alias Wortliste benar & tidak ada homograf salah cocok · ejaan 1.567 kata unik di teks audio.
