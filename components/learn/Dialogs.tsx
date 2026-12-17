'use client'
/**
 * "Dialog" tab of a deck page: short conversations that use the deck's words.
 * Tap a line to hear it, tap a highlighted word for its meaning, show or hide the
 * translation, play the whole dialog, or take one role (your lines stay hidden and
 * the app pauses for you to say them). Content + types: lib/learn/dialog.ts.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Eye, EyeOff, MessagesSquare, Pause, Play, Volume2 } from 'lucide-react'
import type { Category, Word } from '@/lib/de/content'
import { lineKey, markWords, wordsUsed, type Dialog, type DialogLang, type DialogSet } from '@/lib/learn/dialog'
import { playToEnd, stopAudio } from '@/components/learn/audio'
import { useCourse } from '@/components/learn/course'
import { recordEvent } from '@/lib/learn/engagement'
import { IconBadge, spoken } from '@/components/de/WordFaces'

const loaded = new Map<string, Promise<DialogSet>>()

function useDialogs(): DialogSet | null | 'error' {
  const course = useCourse()
  const [set, setSet] = useState<DialogSet | null | 'error'>(null)
  useEffect(() => {
    if (!course.loadDialogs) return
    let alive = true
    if (!loaded.has(course.course)) loaded.set(course.course, course.loadDialogs())
    loaded
      .get(course.course)!
      .then((s) => alive && setSet(s))
      .catch(() => {
        loaded.delete(course.course) // try again next time (was offline)
        if (alive) setSet('error')
      })
    return () => {
      alive = false
    }
  }, [course])
  return set
}

export default function Dialogs({ cat }: { cat: Category }) {
  const set = useDialogs()
  const [pick, setPick] = useState(0)

  if (set === 'error') return <p className="text-center text-ink-muted py-10">Dialog belum bisa dimuat. Periksa koneksi internetmu.</p>
  if (!set) return <div className="h-64 rounded-card-lg bg-bg-soft animate-pulse" />
  const list = set.dialogs[cat.slug] ?? []
  if (!list.length) return <p className="text-center text-ink-muted py-10">Belum ada dialog untuk kategori ini.</p>

  return (
    <div className="flex flex-col gap-3">
      {list.length > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
          {list.map((d, i) => (
            <button
              key={d.title}
              onClick={() => setPick(i)}
              className={`shrink-0 px-3.5 py-2 rounded-pill text-[13px] font-bold border-2 transition ${
                pick === i ? 'border-ink bg-ink text-white' : 'border-ink-faint text-ink-muted'
              }`}
            >
              {i + 1}. {d.title}
            </button>
          ))}
        </div>
      )}
      <DialogView key={`${cat.slug}-${pick}`} d={list[Math.min(pick, list.length - 1)]} words={cat.words} audio={set.audio} />
    </div>
  )
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

const DIALOG_SPEEDS = {
  slow: { rate: 0.6, gapMs: 1200 },
  normal: { rate: 1, gapMs: 350 },
} as const

function DialogView({ d, words, audio }: { d: Dialog; words: Word[]; audio: Record<string, string> }) {
  const { speaker, course } = useCourse()
  const [showId, setShowId] = useState(true)
  const [speed, setSpeed] = useState<keyof typeof DIALOG_SPEEDS>('slow')
  const [role, setRole] = useState<'a' | 'b' | null>(null)
  const [revealed, setRevealed] = useState<Set<number>>(new Set())
  const [playing, setPlaying] = useState(false)
  const [audioError, setAudioError] = useState(false)
  const [current, setCurrent] = useState<number | null>(null)
  const [open, setOpen] = useState<{ line: number; w: Word } | null>(null)
  const run = useRef(0) // bumped to cancel "play all"
  const awarded = useRef(false)
  // dialogs exist for every course that provides loadDialogs (de, en, ja)
  const lang: DialogLang = course === 'en' ? 'en' : course === 'ja' ? 'ja' : 'de'
  const lines = useMemo(() => d.lines.map((l) => ({ ...l, pieces: markWords(l.text, words, lang) })), [d, words, lang])
  const used = useMemo(() => wordsUsed(d, words, lang), [d, words, lang])

  function award() {
    if (awarded.current) return
    awarded.current = true
    recordEvent(course, 'dialog')
  }

  useEffect(() => {
    if (course === 'ja') window.speechSynthesis?.getVoices()
    const playback = run
    return () => {
      playback.current++
      stopAudio()
    }
  }, [course])

  function say(i: number) {
    const line = d.lines[i]
    const src = audio[lineKey(d[line.who].voice, line.text)]
    return playToEnd(src, line.speech ?? line.text, speaker.lang, DIALOG_SPEEDS[speed].rate)
  }

  function stop() {
    run.current++
    stopAudio()
    setPlaying(false)
    setCurrent(null)
  }

  async function playAll() {
    if (playing) return stop()
    setAudioError(false)
    award()
    const me = ++run.current
    setPlaying(true)
    if (role) setRevealed(new Set())
    for (let i = 0; i < d.lines.length; i++) {
      if (run.current !== me) return
      setCurrent(i)
      if (role && d.lines[i].who === role) {
        // your turn: time to say it yourself, then show the line
        await sleep(1400 + d.lines[i].text.length * 70)
        if (run.current !== me) return
        setRevealed((r) => new Set(r).add(i))
        await sleep(500)
      } else {
        const played = await say(i)
        if (run.current !== me) return
        if (!played) {
          stop()
          setAudioError(true)
          return
        }
        await sleep(DIALOG_SPEEDS[speed].gapMs)
      }
    }
    if (run.current === me) {
      setPlaying(false)
      setCurrent(null)
    }
  }

  function tapLine(i: number) {
    if (role && d.lines[i].who === role && !revealed.has(i)) {
      setRevealed((r) => new Set(r).add(i))
      return
    }
    award()
    const me = ++run.current
    setPlaying(false)
    setAudioError(false)
    setCurrent(i)
    void say(i).then((played) => {
      if (run.current !== me) return
      setCurrent(null)
      if (!played) setAudioError(true)
    })
  }

  function chooseRole(r: 'a' | 'b') {
    stop()
    setRevealed(new Set())
    setRole((cur) => (cur === r ? null : r))
  }

  return (
    <div className="paper-card border-2 border-ink-faint rounded-card-lg p-4 flex flex-col gap-4 tab-fade-in">
      <div className="flex gap-3 items-start">
        <IconBadge bg="var(--color-sky-soft)" color="var(--color-sky-dark)">
          <MessagesSquare size={22} />
        </IconBadge>
        <div className="min-w-0">
          <p className="font-display font-extrabold text-lg leading-tight">{d.title}</p>
          <p className="text-sm text-ink-muted mt-0.5">{d.scene}</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={playAll} className="flex-1 h-11 rounded-btn bg-ink text-white font-semibold text-sm btn-press flex items-center justify-center gap-1.5">
          {playing ? <Pause size={17} strokeWidth={2.6} /> : <Play size={17} strokeWidth={2.6} />}
          {playing ? 'Berhenti' : 'Putar dialog'}
        </button>
        <button
          onClick={() => setShowId((s) => !s)}
          aria-pressed={showId}
          className={`h-11 px-3.5 rounded-btn border-2 font-semibold text-sm flex items-center gap-1.5 transition ${
            showId ? 'border-ink text-ink' : 'border-ink-faint text-ink-muted'
          }`}
        >
          {showId ? <Eye size={17} /> : <EyeOff size={17} />}
          Terjemahan
        </button>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <span className="font-medium text-ink-muted">Kecepatan</span>
        <select
          value={speed}
          onChange={(event) => {
            stop()
            setSpeed(event.target.value === 'normal' ? 'normal' : 'slow')
          }}
          className="h-9 rounded-btn border border-ink-faint bg-surface px-2.5 text-sm font-medium"
        >
          <option value="slow">Pelan ({DIALOG_SPEEDS.slow.rate.toLocaleString('id-ID')}×)</option>
          <option value="normal">Normal ({DIALOG_SPEEDS.normal.rate.toLocaleString('id-ID')}×)</option>
        </select>
      </label>
      {audioError && (
        <p role="status" className="text-sm text-ink-muted">
          {course === 'ja'
            ? 'Audio dialog belum bisa diputar. Coba periksa koneksi atau suara bahasa Jepang di perangkatmu.'
            : 'Audio dialog belum bisa diputar.'}
        </p>
      )}

      <div className="flex items-center gap-2 flex-wrap text-[13px]">
        <span className="text-ink-muted font-semibold">Latihan peran:</span>
        {(['a', 'b'] as const).map((r) => (
          <button
            key={r}
            onClick={() => chooseRole(r)}
            aria-pressed={role === r}
            className={`px-3 py-1 rounded-pill font-bold border-2 transition ${role === r ? 'border-mint-deep bg-mint-soft text-mint-deep' : 'border-ink-faint text-ink-muted'}`}
          >
            Jadi {d[r].name}
          </button>
        ))}
      </div>
      {role && (
        <p className="-mt-2 text-[13px] text-ink-muted">
          Baris {d[role].name} disembunyikan. Ucapkan sendiri saat giliranmu, lalu ketuk untuk mengecek.
        </p>
      )}

      <ol className="flex flex-col gap-2.5">
        {lines.map((l, i) => {
          const right = l.who === 'b'
          const hidden = role === l.who && !revealed.has(i)
          return (
            <li key={i} className={`flex flex-col ${right ? 'items-end' : 'items-start'}`}>
              <span className="text-[11px] font-bold text-ink-subtle mb-0.5 px-1">{d[l.who].name}</span>
              <div
                role="button"
                tabIndex={0}
                onClick={() => tapLine(i)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tapLine(i))}
                className={`max-w-[88%] rounded-[18px] px-3.5 py-2.5 text-left cursor-pointer transition ${
                  right ? 'bg-sky-soft rounded-tr-md' : 'bg-bg-soft rounded-tl-md'
                } ${current === i ? 'ring-2 ring-sky' : ''}`}
              >
                {hidden ? (
                  <span className="block text-[15px] text-ink-muted italic">Giliranmu, ketuk untuk melihat</span>
                ) : (
                  <span lang={lang} className="block text-[16px] leading-snug">
                    {l.pieces.map((p, k) =>
                      p.w ? (
                        <button
                          key={k}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setOpen((o) => (o?.line === i && o.w === p.w ? null : { line: i, w: p.w! }))
                          }}
                          className="font-semibold text-mint-deep underline decoration-dotted decoration-2 underline-offset-[3px]"
                        >
                          {p.t}
                        </button>
                      ) : (
                        <span key={k}>{p.t}</span>
                      ),
                    )}
                    <Volume2 size={14} className="inline ml-1.5 -mt-0.5 text-ink-subtle" aria-hidden />
                  </span>
                )}
                {!hidden && l.romaji && (
                  <span lang="ja-Latn" className="mt-1.5 block text-sm font-medium leading-snug text-ink-muted">{l.romaji}</span>
                )}
                {showId && !hidden && <span className="mt-1.5 block text-sm leading-snug text-ink-muted">{l.id}</span>}
              </div>
              {open?.line === i && !hidden && <WordNote w={open.w} />}
            </li>
          )
        })}
      </ol>

      {used.length > 0 && (
        <div className="border-t border-ink-faint pt-3">
          <p className="de-label mb-2">Kata dari kartu ini ({used.length})</p>
          <div className="flex flex-wrap gap-1.5">
            {used.map((w) => (
              <button
                key={w.de}
                onClick={() => speaker.speak(spoken(w))}
                className="px-2.5 py-1 rounded-pill bg-mint-soft text-[13px] text-left"
              >
                <span className="font-semibold">{spoken(w)}</span> <span className="text-ink-muted">· {w.id}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function WordNote({ w }: { w: Word }) {
  const { speaker } = useCourse()
  return (
    <button
      type="button"
      onClick={() => speaker.speak(spoken(w))}
      className="mt-1 mx-1 px-3 py-1.5 rounded-btn bg-mint-soft text-[13px] flex items-center gap-1.5 bounce-in"
    >
      <Volume2 size={14} className="text-mint-deep" />
      <span className="font-semibold">{spoken(w)}</span>
      <span className="text-ink-muted">= {w.id}</span>
    </button>
  )
}
