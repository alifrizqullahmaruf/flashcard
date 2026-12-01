# Spesifikasi dek kosakata Klar English (Fase 2c)

Target: ±3.100 kata dalam 31 dek. Pemakai: pelajar Indonesia untuk IELTS General Training, kerja di Eropa (terutama UK). Level CEFR B1–B2.

## Format file
Satu dek per file: `lib/en/vocab/<slug>.ts`:

```ts
import type { Category } from '@/lib/de/content'

const deck: Category = {
  slug: 'housing',
  title: 'Tempat tinggal & sewa',   // judul Indonesia
  titleDe: 'Housing and renting',   // judul bahasa Inggris (nama field warisan Klar Deutsch)
  words: [
    { de: 'landlord', id: 'pemilik rumah sewa', kind: 'noun', example: 'I phoned the landlord about the broken heating.', exampleId: 'Saya menelepon pemilik rumah soal pemanas yang rusak.', hint: 'Kolokasi: contact / pay the landlord. Perempuan: landlady.' },
    { de: 'apply', id: 'melamar; mengajukan', kind: 'verb', forms: 'applied · applied', example: 'She applied for a job at the hospital.', exampleId: 'Dia melamar pekerjaan di rumah sakit itu.', hint: 'apply FOR a job, apply TO a company.' },
  ],
}
export default deck
```

## Aturan per kata
| Field | Aturan |
|---|---|
| `de` | Kata dasar bahasa Inggris, huruf kecil (kecuali nama diri). Frasa kerja/kolokasi boleh (`fill in`, `take part in`). Ejaan **UK**. |
| `id` | Arti Indonesia yang tepat & alami; 1–3 arti dipisah `;` atau `,`. Jangan arti sempit yang menyesatkan. |
| `kind` | `noun`, `verb`, `adj` (kata sifat), `num` (angka), `other` (adverb, preposisi, konjungsi, frasa, ungkapan). |
| `forms` | **Hanya** untuk verb: `past · past participle` (mis. `went · gone`, `applied · applied`). |
| `plural` | Hanya untuk jamak tidak beraturan (`children`), atau `'–'` untuk uncountable yang sering salah (`advice`, `information`, `furniture`, `equipment`, `luggage`). |
| `example` | 1 kalimat bahasa Inggris alami, 6–16 kata, konteks dunia nyata **dewasa/kerja/IELTS GT** (sewa, kantor, layanan, perjalanan). Memuat kata itu (boleh bentuk berubah: applied, rents). Ejaan UK. Diakhiri tanda baca. |
| `exampleId` | Terjemahan Indonesia yang alami, makna sama persis (tense, negasi, subjek). Pakai **saya/Anda** untuk konteks formal, **aku/kamu** untuk obrolan santai. |
| `hint` (opsional, disarankan) | Bahasa Indonesia, singkat. Isi yang paling berguna: kolokasi (`make a complaint`, bukan `do a complaint`), preposisi yang menyertai, ejaan US bila beda (`US: apartment`), jebakan terjemahan langsung, kata yang sering tertukar (`borrow` vs `lend`). |

Larangan:
- **Jangan menyalin** kalimat dari buku/situs IELTS atau Cambridge. Tulis sendiri.
- Tidak ada kata kasar, topik sensitif, atau nama merek.
- Tidak ada duplikat di dalam dek. Hindari kata yang jelas milik dek lain (lihat daftar).

## Sumber kata
- Utamakan kata dari `lib/en/wordlist.ts` (NGSL / BSL / NGSL-Spoken, peringkat frekuensi; makin kecil = makin sering).
- Kata di luar daftar boleh jika penting untuk topik GT (mis. `plumber`, `deposit`).

## Daftar dek (31)

| # | slug | level | title | titleDe | Isi |
|---|---|---|---|---|---|
| 1 | personal | b1 | Data diri & orang | Personal details and people | data formulir (surname, date of birth, nationality, marital status), keluarga, menggambarkan orang |
| 2 | housing | b1 | Tempat tinggal & sewa | Housing and renting | flat, landlord, tenant, deposit, lease, furnished, bills included |
| 3 | repairs | b1 | Rumah & perbaikan | Home and repairs | heating, leak, broken, plumber, electricity, appliance, maintenance |
| 4 | transport | b1 | Transportasi & arah | Transport and directions | ticket, platform, delay, return, timetable, turn left, opposite, roundabout |
| 5 | travel | b1 | Perjalanan & pemesanan | Travel and bookings | booking, reservation, check in, luggage, single/double room |
| 6 | shopping | b1 | Belanja & keluhan | Shopping and complaints | receipt, refund, faulty, exchange, discount, delivery, out of stock |
| 7 | money | b1 | Bank & pembayaran | Banking and payments | account, transfer, fee, cash, card, statement, balance, budget |
| 8 | health | b1 | Kesehatan & janji temu | Health and appointments | appointment, GP, symptom, prescription, pharmacy, injury |
| 9 | leisure | b1 | Waktu luang & keanggotaan | Leisure and membership | gym, membership, club, instructor, facility, session |
| 10 | community | b1 | Fasilitas umum & lingkungan | Community and local services | council, library, neighbour, recycling, parking permit |
| 11 | courses | b1 | Kursus & pendaftaran | Courses and enrolment | enrol, course, tuition fee, certificate, timetable, assessment |
| 12 | food | b1 | Makanan & restoran | Food and eating out | menu, order, bill, vegetarian, ingredients, takeaway |
| 13 | events | b1 | Acara & undangan | Events and invitations | invite, celebrate, venue, guest, attend, cancel |
| 14 | time-numbers | b1 | Waktu, tanggal & ukuran | Time, dates and measurements | bulan, hari, ordinal, jam, ukuran (kilogram, metre), istilah formulir & ejaan angka |
| 15 | environment | b1 | Cuaca & lingkungan | Weather and environment | forecast, temperature, pollution, recycle, climate |
| 16 | technology | b1 | Teknologi & komunikasi | Technology and communication | email, password, website, download, account, signal |
| 17 | jobs | b2 | Lowongan & melamar kerja | Job adverts and applications | vacancy, apply, applicant, requirement, deadline, reference |
| 18 | interview | b2 | CV & wawancara | CVs and interviews | CV (US: résumé), experience, qualification, skill, strength |
| 19 | contracts | b2 | Kontrak, gaji & kondisi | Contracts, pay and conditions | contract, salary, wage, overtime, shift, holiday entitlement, notice period |
| 20 | workplace | b2 | Kantor & kebijakan | Workplace and policies | policy, staff, department, manager, colleague, procedure |
| 21 | safety | b2 | K3 & keselamatan kerja | Health and safety at work | hazard, protective equipment, fire exit, report, injury, risk |
| 22 | training | b2 | Pelatihan & pengembangan | Training and development | induction, workshop, mentor, progress, appraisal, promotion |
| 23 | meetings | b2 | Rapat, jadwal & cuti | Meetings, schedules and leave | agenda, schedule, minutes, annual leave, sick leave, postpone |
| 24 | customers | b2 | Layanan pelanggan | Customer service | customer, enquiry, complaint, satisfaction, apologise, resolve |
| 25 | business | b2 | Bisnis & perusahaan | Business and companies | company, profit, market, product, supplier, budget, client |
| 26 | letters | b2 | Surat & email | Letters and emails | ungkapan surat formal/informal: I am writing to, enclose, regards, look forward to |
| 27 | opinions | b2 | Opini & esai | Opinions and essays | advantage, disadvantage, argue, in my view, evidence, solution (Writing Task 2) |
| 28 | society | b2 | Masyarakat & isu umum | Society and public issues | government, crime, education system, population, public transport (Task 2 & Reading S3) |
| 29 | verbs | b1 | Kata kerja umum | Common verbs | kata kerja frekuensi tinggi NGSL yang belum ada di dek topik (provide, require, include, manage, suggest …) |
| 30 | describing | b1 | Kata sifat & keterangan | Describing words | kata sifat/keterangan umum (available, necessary, recent, quite, especially …) |
| 31 | linking | b2 | Kata penghubung & ungkapan | Linking words and phrases | although, however, therefore, in addition, as a result, unless, whereas … |
