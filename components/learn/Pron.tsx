'use client'
/**
 * How a headword is pronounced: a respelling Indonesians can read aloud (BAAN-hoof) and
 * the IPA, from lib/<course>/pron.json (scripts/pron). Loaded lazily, once per course.
 * Conventions: lib/learn/pron.ts; the learner's key to them is <PronKey> below.
 */
import { useEffect, useState } from 'react'
import { HelpCircle } from 'lucide-react'
import type { Word } from '@/lib/de/content'
import type { PronEntry } from '@/lib/learn/pron'
import { spoken } from '@/lib/de/speech-texts'
import { useCourse } from '@/components/learn/course'

const loaded = new Map<string, Promise<Record<string, PronEntry>>>()

/** Pronunciation of a word card (null while loading or when the word has none). */
export function usePron(w: Word): PronEntry | null {
  const course = useCourse()
  const key = spoken(w).trim().replace(/\s+/g, ' ')
  const [pron, setPron] = useState<{ key: string; p: PronEntry | null } | null>(null)
  useEffect(() => {
    let alive = true
    if (!loaded.has(course.course)) loaded.set(course.course, course.loadPron())
    loaded
      .get(course.course)!
      .then((all) => alive && setPron({ key, p: all[key] ?? null }))
      .catch(() => {}) // offline before the file was saved: no pronunciation line
    return () => {
      alive = false
    }
  }, [course, key])
  return pron?.key === key ? pron.p : null
}

/** One muted line under the word on the front of a card. */
export function PronLine({ w, className = '' }: { w: Word; className?: string }) {
  const p = usePron(w)
  return <p className={`text-[15px] text-ink-muted tracking-wide min-h-[1.4em] ${className}`}>{p ? p[0] : ' '}</p>
}

/** Back of a card: respelling, IPA and a "?" that opens the key to the respelling. */
export function PronRow({ w }: { w: Word }) {
  const { course } = useCourse()
  const p = usePron(w)
  const [open, setOpen] = useState(false)
  if (!p) return null
  return (
    <div className="py-2 border-t border-ink-faint">
      <div className="grid grid-cols-[4.5rem_1fr_auto] gap-3 items-baseline">
        <span className="de-label">{course === 'ja' ? 'Romaji' : 'Ucapan'}</span>
        <span className="text-[15px] min-w-0">
          <span className="block font-semibold tracking-wide break-words">{p[0]}</span>
          <span className="block text-ink-subtle text-sm break-words">{p[1]}</span>
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setOpen((o) => !o)
          }}
          aria-expanded={open}
          aria-label="Cara membaca ejaan ucapan"
          className="text-ink-subtle self-center"
        >
          <HelpCircle size={16} strokeWidth={2} />
        </button>
      </div>
      {open && <PronKey />}
    </div>
  )
}

const KEY_COMMON: [string, string][] = [
  ['HURUF BESAR', 'suku kata yang ditekan (diucapkan lebih keras & panjang)'],
  ['aa, ii, uu, oo', 'huruf vokal ganda = dibaca panjang'],
  ['e', 'e pepet, seperti pada "emas"'],
  ['é / éé', 'e seperti pada "sate"'],
  ['è / èè', 'e seperti pada "bebek"'],
  ['sy', 'seperti "sy" pada "syarat"'],
  ['c', 'seperti "c" pada "cari"'],
  ['v', 'v sungguhan: gigi atas menyentuh bibir bawah (beda dengan f)'],
  ['z', 'z bersuara, seperti "zebra"'],
]
const KEY: Record<string, [string, string][]> = {
  de: [
    ...KEY_COMMON,
    ['ü / üü', 'bibir bulat seperti "u", lidah mengucap "i"'],
    ['ö / öö', 'bibir bulat seperti "o", lidah mengucap "é"'],
    ['kh', 'seperti "kh" pada "khusus" (ch setelah a, o, u: Buch)'],
    ['ch', 'desis lembut di langit-langit, antara "h" dan "sy" (ich, Milch)'],
    ['r', 'r tenggorokan, tidak digetarkan seperti r Indonesia'],
    ['a di akhir', '-er & r setelah vokal panjang dibaca "a" ringan: Vater → FAA-ta'],
    ['ts', 'satu bunyi rapat: z pada Zeit, Pizza'],
  ],
  en: [
    ...KEY_COMMON,
    ['öö', 'e pepet yang panjang, bibir rileks (nurse, work, bird)'],
    ['th', 'ujung lidah di antara gigi, tanpa suara (think)'],
    ['dh', 'ujung lidah di antara gigi, bersuara (this, mother)'],
    ['j', 'seperti "j" pada "jalan"'],
    ['zy', 'seperti s pada "television"'],
    ['r', 'r tidak digetarkan; di akhir kata (aksen British) tidak diucapkan'],
  ],
  ja: [
    ['romaji', 'huruf Latin (sistem Hepburn), dibaca hampir seperti bahasa Indonesia'],
    ['aa, ii, uu, ee, ou', 'vokal panjang: tahan dua ketukan (okaasan, kuukou)'],
    ['shi, chi, tsu', 'si, ci, tsu (ts rapat), bukan "syi" yang tebal'],
    ['fu', 'antara f dan h, bibir tidak menyentuh gigi'],
    ['r', 'r ringan, setengah jalan ke l; tidak digetarkan'],
    ['huruf ganda', 'jeda sebentar sebelum konsonan: kitte, zasshi'],
    ['n', 'ん berdiri sendiri, satu ketukan penuh'],
    ['u, i lemah', 'sering hampir hilang: desu ≈ "des", shita ≈ "shta"'],
  ],
}

export function PronKey() {
  const { course } = useCourse()
  return (
    <div className="mt-2 rounded-card bg-bg-soft p-3 text-[13px] leading-snug">
      <p className="font-semibold mb-1.5">Cara membaca ejaan ucapan</p>
      <dl className="grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1">
        {(KEY[course] ?? KEY_COMMON).map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-semibold">{k}</dt>
            <dd className="text-ink-muted">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="text-ink-subtle mt-2">
        {course === 'ja'
          ? 'Romaji hanya bantuan, jadi tetap dengarkan audionya. Baris kedua adalah cara baca dalam hiragana. Di simulasi JFT romaji disembunyikan, seperti di tes asli.'
          : 'Ejaan ini hanya bantuan, jadi tetap dengarkan audionya. IPA (di dalam /…/) adalah standar kamus.'}
      </p>
    </div>
  )
}
