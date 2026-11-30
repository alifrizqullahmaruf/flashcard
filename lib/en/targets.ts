/**
 * Work destinations in Europe and what they ask for in English. Checked 2026-11-30
 * against the official pages listed (docs/plans/ielts-roadmap/01-riset-ielts.md §6–8).
 * Visa rules change: re-check every ~6 months and update `CHECKED`.
 *
 * Key finding: in Europe only the UK requires an English test for a work visa.
 * EU/EEA work permits list no English test; employers (and regulators for
 * professions like nursing) set their own rules.
 */
import type { Bands } from './score'

export const CHECKED = '2026-11-30'

export type DestinationId = 'uk' | 'de-chancenkarte' | 'eu-employer' | 'nurse' | 'lainnya'

export type Destination = {
  id: DestinationId
  label: string
  detail: string
  /** Minimum per skill used as the target; null = the rule is an overall band only. */
  perSkill: Bands | null
  /** Minimum overall band, when the rule sets one. */
  overall: number | null
  /** true = the state requires an English test; false = employer/regulator dependent or optional. */
  required: boolean
  note?: string
  source: string
}

const each = (b: number): Bands => ({ listening: b, reading: b, writing: b, speaking: b })

export const DESTINATIONS: Destination[] = [
  {
    id: 'uk',
    label: 'Inggris (UK)',
    detail: 'Visa Skilled Worker · wajib B2',
    perSkill: each(5.5),
    overall: null,
    required: true,
    note: 'Harus tes "IELTS for UKVI" di pusat tes yang disetujui (General Training boleh). Sejak 22 Juli 2025, visa care worker / senior care worker tertutup untuk pelamar dari luar UK.',
    source: 'https://www.gov.uk/skilled-worker-visa/knowledge-of-english',
  },
  {
    id: 'de-chancenkarte',
    label: 'Jerman · Chancenkarte',
    detail: 'Kartu peluang kerja · Inggris B2 atau Jerman A1',
    perSkill: each(5.5),
    overall: null,
    required: true,
    note: 'Bukti bahasa bisa bahasa Inggris B2 (IELTS/TOEFL) atau bahasa Jerman A1 — untuk Jerman A1, pakai Klar Deutsch. EU Blue Card Jerman tidak mensyaratkan tes bahasa.',
    source: 'https://uk.diplo.de/uk-en/chancenkarte/2659588',
  },
  {
    id: 'eu-employer',
    label: 'Negara EU lain',
    detail: 'Belanda, Irlandia, Polandia, Ceko, Skandinavia, Spanyol, Portugal …',
    perSkill: each(5.5),
    overall: null,
    required: false,
    note: 'Izin kerja di negara-negara ini tidak mensyaratkan tes bahasa Inggris; yang menentukan adalah pemberi kerja. Target B2 (5,5) dipakai sebagai patokan — ubah sesuai permintaan lowongan.',
    source: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant',
  },
  {
    id: 'nurse',
    label: 'Perawat (UK, Irlandia, Malta)',
    detail: 'Wajib IELTS Academic, bukan General Training',
    perSkill: { listening: 7, reading: 7, writing: 6.5, speaking: 7 },
    overall: null,
    required: true,
    note: 'UK (NMC) & Irlandia (NMBI): sekitar 7,0 tiap skill (satu skill boleh 6,5). Malta: rata-rata 6,0. Tes yang diterima: IELTS Academic atau OET. Latihan Academic di Klar English menyusul; kosakata, grammar, Listening & Speaking tetap berguna.',
    source: 'https://www.nmc.org.uk/registration/joining-the-register/english-language-requirements/accepted-tests/',
  },
  {
    id: 'lainnya',
    label: 'Lainnya / tentukan sendiri',
    detail: 'Atur target band per skill',
    perSkill: each(5.5),
    overall: null,
    required: false,
    source: '',
  },
]

export const destination = (id: DestinationId) => DESTINATIONS.find((d) => d.id === id) ?? DESTINATIONS[DESTINATIONS.length - 1]

/** Per-skill target used by the app: per-skill minimum, or the overall band spread evenly. */
export function targetBands(d: Destination): Bands {
  return d.perSkill ?? each(d.overall ?? 5.5)
}

/** Shown on the destination step. */
export const EUROPE_NOTE =
  'Di Eropa, hanya visa kerja UK yang mewajibkan tes bahasa Inggris. Di negara EU lain, pemberi kerja yang menentukan bukti bahasa — cek syarat di lowongannya.'
