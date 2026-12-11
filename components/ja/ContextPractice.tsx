'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Headphones, PencilLine, Trophy, Volume2 } from 'lucide-react'
import { BottomSheet, Confetti, IconBadge, haptic } from '@/components/de/WordFaces'
import { useCourse } from '@/components/learn/course'
import { useProgress } from '@/lib/de/useProgress'
import { readingOf } from '@/lib/ja/content'
import {
  buildJaPool,
  checkJaCloze,
  checkJaDikte,
  jaTodayKind,
  makeJaSession,
  sentenceReading,
  type JaCtxItem,
  type JaCtxKind,
} from '@/lib/ja/context'
import { studiedWords, totalWords } from '@/lib/ja/progress'
import { typedToKana } from '@/lib/ja/text'
import { recordEvent } from '@/lib/learn/engagement'
import { playUi } from '@/lib/learn/sound'

const MIN_WORDS = 5 // below this, the sentence pool is too thin to be useful
const KINDS: { id: JaCtxKind; label: string; hint: string; Icon: typeof PencilLine }[] = [
  { id: 'cloze', label: 'Kalimat rumpang', hint: 'Lengkapi kata yang hilang, ketik dalam kana', Icon: PencilLine },
  { id: 'dikte', label: 'Dikte', hint: 'Dengar kalimat, lalu ketik', Icon: Headphones },
]

export default function JaContextPractice() {
  const { base } = useCourse()
  const info = useProgress(() => ({ studied: buildJaPool(studiedWords).length, total: totalWords(), today: jaTodayKind() }))
  const [picked, setPicked] = useState<JaCtxKind | null>(null)
  const [items, setItems] = useState<JaCtxItem[] | null>(null)
  const [run, setRun] = useState(0)

  if (!info) return <div className="skeleton h-72 rounded-card-lg" />
  const kind = picked ?? info.today

  if (items)
    return (
      <Session
        key={run}
        items={items}
        onAgain={() => {
          setItems(makeJaSession(buildJaPool(studiedWords), kind))
          setRun((r) => r + 1)
        }}
        onExit={() => setItems(null)}
      />
    )

  const enough = info.studied >= MIN_WORDS
  return (
    <div className="flex flex-col gap-5">
      <Link href={base} className="text-sm font-medium text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} />
        Beranda
      </Link>

      <div className="grid grid-cols-2 gap-2">
        {KINDS.map((k) => {
          const active = kind === k.id
          return (
            <button
              key={k.id}
              onClick={() => setPicked(k.id)}
              className={`rounded-card-lg border p-3 text-left flex flex-col gap-2 transition ${active ? 'bg-ink text-white border-ink' : 'bg-surface border-ink-faint'}`}
            >
              <k.Icon size={18} />
              <span>
                <span className="block font-medium leading-tight">{k.label}</span>
                <span className={`block text-[12px] leading-snug ${active ? 'text-white/70' : 'text-ink-subtle'}`}>{k.hint}</span>
              </span>
              {info.today === k.id && <span className={`de-label ${active ? '!text-white/70' : ''}`}>Jadwal hari ini</span>}
            </button>
          )
        })}
      </div>

      <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
        <p className="text-sm text-ink-muted">
          Soal dibuat dari kalimat contoh kata yang <b className="text-ink font-medium">sudah kamu pelajari</b>: {info.studied} dari {info.total} kata.
        </p>
        {kind === 'cloze' ? (
          <p className="text-sm text-ink-muted">Ketik bacaan kana kata yang hilang. Jawaban kanji juga diterima.</p>
        ) : (
          <p className="text-sm text-ink-muted">Dengarkan berulang kali kalau perlu. Katakana = hiragana, tanda baca tidak dinilai.</p>
        )}
      </div>

      {enough ? (
        <button
          onClick={() => setItems(makeJaSession(buildJaPool(studiedWords), kind))}
          className="h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5"
        >
          Mulai · 10 soal <ArrowRight size={17} />
        </button>
      ) : (
        <div className="bg-bg-soft rounded-card-lg p-4 text-sm text-ink-muted flex flex-col gap-3">
          Pelajari minimal {MIN_WORDS} kata dulu supaya soalnya memakai kata yang kamu kenal.
          <Link href={`${base}/hari-ini`} className="h-11 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center">
            Belajar di Hari ini
          </Link>
        </div>
      )}
    </div>
  )
}

function Session({ items, onAgain, onExit }: { items: JaCtxItem[]; onAgain: () => void; onExit: () => void }) {
  const { speaker, review, course } = useCourse()
  const [i, setI] = useState(0)
  const [value, setValue] = useState('')
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)
  const [score, setScore] = useState(0)
  const item = items[i]

  if (!item)
    return (
      <div className="paper-card border-2 border-ink-faint rounded-card-lg p-6 text-center flex flex-col gap-3 items-center bounce-in">
        {score === items.length && <Confetti />}
        <IconBadge>
          <Trophy size={30} />
        </IconBadge>
        <p className="font-display font-extrabold text-xl">
          Skor {score} / {items.length}
        </p>
        <p className="text-sm text-ink-muted">Latihan konteks memakai kata yang sudah kamu pelajari.</p>
        <div className="flex gap-2">
          <button onClick={onExit} className="h-12 px-4 rounded-btn bg-surface border border-ink-faint font-medium btn-press">
            Pilih jenis
          </button>
          <button onClick={onAgain} className="h-12 px-5 rounded-btn bg-ink text-white font-medium btn-press">
            Ulangi
          </button>
        </div>
      </div>
    )

  function submit() {
    if (feedback) {
      setValue('')
      setFeedback(null)
      setI((x) => x + 1)
      return
    }
    const ok = item!.kind === 'cloze' ? checkJaCloze(value, item!.w) : checkJaDikte(value, item!.w)
    const msg =
      item!.kind === 'cloze'
        ? `Jawaban: ${item!.w.de}（${readingOf(item!.w)}）`
        : `Kalimat: ${sentenceReading(item!.w)}`
    if (ok) setScore((s) => s + 1)
    else review(item!.level, item!.cat, item!.w.de, false)
    haptic(ok ? 12 : [30, 40, 30])
    playUi(course, ok ? 'good' : 'bad')
    recordEvent(course, 'context', { ok })
    setFeedback({ ok, msg })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm font-bold text-ink-muted">
        <span>
          {item.kind === 'cloze' ? 'Kalimat rumpang' : 'Dikte'} · {i + 1} / {items.length}
        </span>
        <span>Benar: {score}</span>
      </div>

      <div key={i} className="paper-card border-2 border-ink-faint rounded-card-lg p-5 min-h-[11rem] flex flex-col gap-3 justify-center slide-up">
        {item.kind === 'cloze' ? (
          <>
            <p className="text-2xl font-medium leading-relaxed break-words">
              {item.before}
              <span className="border-b-4 border-ink-faint px-3">{'＿＿'}</span>
              {item.after}
            </p>
            <p className="text-sm text-ink-subtle break-words">
              {item.readingBefore}
              <span className="px-2">{'＿＿'}</span>
              {item.readingAfter}
            </p>
            <p className="text-sm text-ink-muted">{item.w.exampleId}</p>
          </>
        ) : (
          <>
            <button
              onClick={() => speaker.speak(sentenceReading(item.w))}
              aria-label="Putar kalimat"
              className="w-20 h-20 rounded-pill bg-ink text-white flex items-center justify-center btn-press self-center"
            >
              <Volume2 size={34} />
            </button>
            <p className="text-sm text-ink-muted text-center">Ketuk untuk memutar ulang, lalu ketik kalimatnya.</p>
          </>
        )}
      </div>

      {feedback ? (
        <>
          <div className="h-32" aria-hidden />
          <BottomSheet ok={feedback.ok}>
            <p className={`font-semibold ${feedback.ok ? 'text-[#15803D]' : 'text-[#B91C1C]'} pop-in`}>{feedback.ok ? 'Tepat!' : 'Belum tepat'}</p>
            <p className="text-sm text-ink-muted break-words">{feedback.msg}</p>
            <button onClick={submit} className="h-11 rounded-btn bg-ink text-white font-medium btn-press">
              {i + 1 < items.length ? 'Lanjut' : 'Lihat skor'}
            </button>
          </BottomSheet>
        </>
      ) : (
        <input
          value={value}
          onChange={(e) => setValue(typedToKana(e.target.value))}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          autoFocus
          lang="ja"
          placeholder={item.kind === 'cloze' ? 'ketik romaji, otomatis jadi kana…' : 'ketik kalimat dalam kana…'}
          className="h-12 rounded-btn border-2 border-ink-faint bg-surface px-4 text-lg outline-none focus:border-ink"
        />
      )}
    </div>
  )
}
