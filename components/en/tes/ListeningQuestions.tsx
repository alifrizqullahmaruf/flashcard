'use client'
/**
 * The question side of an IELTS Listening part, laid out like the computer-delivered test:
 * gap fill (forms, notes, tables), multiple choice, choose two, matching and map labelling.
 * With `review`, every question shows its mark, the right answer and an explanation.
 */
import { Check, FileText, Headphones, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { limitText } from '@/lib/en/tes/check'
import { letter, type Answers, type QBase } from '@/lib/en/tes/listening/score'
import type { Group, MapSpec, Part, ScriptLine } from '@/lib/en/tes/listening/types'

export type Review = Record<number, QBase> | null
export interface Props {
  answers: Answers
  onAnswer: (n: number, v: string) => void
  review: Review
  /** review: play the recording from the line that holds this answer (Reading: show it in the text) */
  onListen?: (n: number) => void
  /** Reading: the review button says "Lihat di teks" instead of "Dengar bagian ini" */
  source?: 'audio' | 'text'
}

const card = 'bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-3'

export function Num({ n, r }: { n: number; r?: QBase }) {
  const tone = !r ? 'bg-ink text-white' : r.mark === 'correct' ? 'bg-mint text-white' : 'bg-coral text-white'
  return <span className={`inline-flex items-center justify-center min-w-6 h-6 px-1 rounded-md text-[12px] font-bold tabular-nums ${tone}`}>{n}</span>
}

export function Feedback({ r, onListen, label, source = 'audio' }: { r: QBase; onListen?: (n: number) => void; label?: string; source?: 'audio' | 'text' }) {
  const ok = r.mark === 'correct'
  return (
    <div className={`text-sm rounded-btn px-3 py-2 flex flex-col gap-1 ${ok ? 'bg-mint-soft' : 'bg-coral-soft'}`}>
      <p>
        <b>{label ?? r.n}. {ok ? 'Benar' : r.mark === 'blank' ? 'Kosong' : r.mark === 'over-limit' ? 'Melebihi batas kata' : 'Salah'}</b>
        {!ok && (
          <>
            {' '}· jawaban: <b>{r.expected}</b>
          </>
        )}
        {!ok && r.given && <span className="text-ink-muted"> (kamu: {r.given})</span>}
      </p>
      <p>{r.explain}</p>
      {onListen && (
        <button type="button" onClick={() => onListen(r.n)} className="self-start text-[13px] font-bold text-ink-muted flex items-center gap-1">
          {source === 'text' ? <FileText size={14} /> : <Headphones size={14} />}
          {source === 'text' ? 'Lihat di teks' : 'Dengar bagian ini'}
        </button>
      )}
    </div>
  )
}

/* ── gap fill ─────────────────────────────────────── */

function GapInput({ n, value, onChange, r }: { n: number; value: string; onChange: (v: string) => void; r?: QBase }) {
  const tone = !r ? 'border-ink-subtle' : r.mark === 'correct' ? 'border-mint bg-mint-soft' : 'border-coral bg-coral-soft'
  return (
    <span className="inline-flex items-center gap-1 align-middle my-0.5">
      <Num n={n} r={r} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={!!r}
        aria-label={`Jawaban nomor ${n}`}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        className={`w-32 h-8 px-2 rounded-md border-2 bg-surface text-[15px] font-medium outline-none focus:border-ink ${tone}`}
      />
    </span>
  )
}

function withGaps(text: string, p: Props, review: Review): ReactNode[] {
  return text.split(/(\{\{\d+\}\})/).map((part, i) => {
    const m = /^\{\{(\d+)\}\}$/.exec(part)
    if (!m) return <span key={i}>{part}</span>
    const n = Number(m[1])
    return <GapInput key={i} n={n} value={p.answers[n] ?? ''} onChange={(v) => p.onAnswer(n, v)} r={review?.[n]} />
  })
}

export function GapGroup({ g, ...p }: Props & { g: Extract<Group, { kind: 'gap' }> }) {
  const blocks: ReactNode[] = []
  let table: string[][] = []
  const flush = () => {
    if (!table.length) return
    const [head, ...rows] = table
    blocks.push(
      <div key={`t${blocks.length}`} className="overflow-x-auto -mx-1">
        <table className="w-full text-[14px] border-collapse">
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i} className="text-left font-semibold border border-ink-faint bg-bg-soft px-2 py-1.5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td key={ci} className="border border-ink-faint px-2 py-1.5 align-top">
                    {withGaps(c, p, p.review)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>,
    )
    table = []
  }
  g.lines.forEach((line, i) => {
    if (line.includes(' | ')) return void table.push(line.split(' | '))
    flush()
    if (line.startsWith('# ')) blocks.push(<p key={i} className="font-semibold mt-1">{line.slice(2)}</p>)
    else if (line.startsWith('- '))
      blocks.push(
        <p key={i} className="pl-4 -indent-3 leading-9">
          • {withGaps(line.slice(2), p, p.review)}
        </p>,
      )
    else blocks.push(<p key={i} className="leading-9">{withGaps(line, p, p.review)}</p>)
  })
  flush()
  return (
    <>
      <p className="text-[13px] text-ink-muted">
        Write <b>{limitText(g.limit)}</b> for each answer.
      </p>
      {g.title && <p className="font-bold text-center">{g.title}</p>}
      <div className="text-[15px]">{blocks}</div>
      {p.review && g.items.map((it) => p.review![it.n] && <Feedback key={it.n} r={p.review![it.n]} onListen={p.onListen} source={p.source} />)}
    </>
  )
}

/* ── choices ──────────────────────────────────────── */

function Option({ label, text, selected, onClick, disabled, tone }: { label: string; text: string; selected: boolean; onClick: () => void; disabled: boolean; tone?: 'ok' | 'bad' }) {
  const cls = tone === 'ok' ? 'border-mint bg-mint-soft' : tone === 'bad' ? 'border-coral bg-coral-soft' : selected ? 'border-ink bg-ink text-white' : 'border-ink-faint bg-surface'
  return (
    <button type="button" disabled={disabled} onClick={onClick} className={`w-full text-left px-3 py-2.5 rounded-btn border-2 text-[15px] btn-press transition flex gap-2 ${cls}`}>
      <b className="w-4 shrink-0">{label}</b>
      <span className="flex-1">{text}</span>
      {tone === 'ok' && <Check size={18} className="text-mint-deep shrink-0" />}
      {tone === 'bad' && <X size={18} className="text-coral-deep shrink-0" />}
    </button>
  )
}

export function McqGroup({ g, ...p }: Props & { g: Extract<Group, { kind: 'mcq' }> }) {
  return (
    <>
      {g.items.map((it) => {
        const r = p.review?.[it.n]
        return (
          <div key={it.n} className="flex flex-col gap-2">
            <p className="font-medium flex gap-2">
              <Num n={it.n} r={r} />
              <span className="flex-1">{it.text}</span>
            </p>
            {it.options.map((o, i) => {
              const L = letter(i)
              const sel = p.answers[it.n] === L
              const tone = r ? (L === it.answer ? 'ok' : sel ? 'bad' : undefined) : undefined
              return <Option key={L} label={L} text={o} selected={sel} disabled={!!r} tone={tone} onClick={() => p.onAnswer(it.n, L)} />
            })}
            {r && <Feedback r={r} onListen={p.onListen} source={p.source} />}
          </div>
        )
      })}
    </>
  )
}

export function MultiGroup({ g, ...p }: Props & { g: Extract<Group, { kind: 'multi' }> }) {
  const chosen = [p.answers[g.n[0]], p.answers[g.n[1]]].filter(Boolean) as string[]
  const r = p.review?.[g.n[0]]
  const toggle = (L: string) => {
    const next = chosen.includes(L) ? chosen.filter((x) => x !== L) : chosen.length < 2 ? [...chosen, L] : [chosen[1], L]
    p.onAnswer(g.n[0], next[0] ?? '')
    p.onAnswer(g.n[1], next[1] ?? '')
  }
  return (
    <div className="flex flex-col gap-2">
      <p className="font-medium flex gap-2">
        <span className="flex gap-1">
          <Num n={g.n[0]} r={r} />
          <Num n={g.n[1]} r={p.review?.[g.n[1]]} />
        </span>
        <span className="flex-1">{g.text}</span>
      </p>
      {g.options.map((o, i) => {
        const L = letter(i)
        const sel = chosen.includes(L)
        const tone = r ? (g.answer.includes(L) ? 'ok' : sel ? 'bad' : undefined) : undefined
        return <Option key={L} label={L} text={o} selected={sel} disabled={!!r} tone={tone} onClick={() => toggle(L)} />
      })}
      {r && (
        <Feedback
          label={`${g.n[0]}–${g.n[1]}`}
          r={{ ...r, mark: r.mark === 'correct' && p.review?.[g.n[1]]?.mark === 'correct' ? 'correct' : r.mark === 'blank' ? 'blank' : 'wrong' }}
          onListen={p.onListen}
          source={p.source}
        />
      )}
    </div>
  )
}

/** One row per question with letter buttons (matching and map labelling). */
export function LetterRows({ items, letters, ...p }: Props & { items: { n: number; text: string; answer: string }[]; letters: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((it) => {
        const r = p.review?.[it.n]
        return (
          <div key={it.n} className="flex flex-col gap-1.5">
            <p className="font-medium flex gap-2">
              <Num n={it.n} r={r} />
              <span className="flex-1">{it.text}</span>
            </p>
            <div className="flex flex-wrap gap-1.5 pl-8">
              {letters.map((L) => {
                const sel = p.answers[it.n] === L
                const cls = r
                  ? L === it.answer
                    ? 'border-mint bg-mint-soft'
                    : sel
                      ? 'border-coral bg-coral-soft'
                      : 'border-ink-faint opacity-50'
                  : sel
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink-faint bg-surface'
                return (
                  <button key={L} type="button" disabled={!!r} onClick={() => p.onAnswer(it.n, L)} className={`w-9 h-9 rounded-btn border-2 font-bold btn-press ${cls}`}>
                    {L}
                  </button>
                )
              })}
            </div>
            {r && <Feedback r={r} onListen={p.onListen} source={p.source} />}
          </div>
        )
      })}
    </div>
  )
}

export function MatchGroup({ g, ...p }: Props & { g: Extract<Group, { kind: 'match' }> }) {
  const letters = g.options.map((_, i) => letter(i))
  return (
    <>
      {g.prompt && <p className="font-medium">{g.prompt}</p>}
      <div className="border-2 border-ink-faint rounded-btn px-3 py-2 text-[14px] flex flex-col gap-1">
        {g.options.map((o, i) => (
          <p key={i}>
            <b className="inline-block w-5">{letter(i)}</b>
            {o}
          </p>
        ))}
      </div>
      <LetterRows items={g.items} letters={letters} {...p} />
    </>
  )
}

const FILL: Record<MapSpec['shapes'][number]['kind'], string> = {
  building: 'var(--color-surface)',
  room: 'var(--color-surface)',
  green: 'var(--color-mint-soft)',
  water: 'var(--color-sky-soft)',
  path: 'var(--color-bg-soft)',
  parking: 'var(--color-bg-soft)',
}

export function MapView({ map, title }: { map: MapSpec; title?: string }) {
  // background shapes (green, water, paths) first, so buildings sit on top
  const order = (k: string) => (k === 'green' || k === 'water' || k === 'path' || k === 'parking' ? 0 : 1)
  const shapes = [...map.shapes].sort((a, b) => order(a.kind) - order(b.kind))
  return (
    <figure className="flex flex-col gap-1">
      {title && <figcaption className="font-bold text-center">{title}</figcaption>}
      <svg viewBox={`0 0 ${map.w} ${map.h}`} className="w-full h-auto rounded-btn border-2 border-ink-faint bg-bg" role="img" aria-label={title ?? 'Denah'}>
        {shapes.map((s, i) => {
          const cx = s.x + s.w / 2
          const cy = s.y + s.h / 2
          const soft = order(s.kind) === 0
          return (
            <g key={i}>
              <rect
                x={s.x}
                y={s.y}
                width={s.w}
                height={s.h}
                rx={s.kind === 'green' ? 8 : 2}
                fill={FILL[s.kind]}
                stroke={soft ? 'none' : 'var(--color-ink)'}
                strokeWidth={soft ? 0 : 1.2}
                strokeDasharray={s.kind === 'parking' ? '4 3' : undefined}
              />
              {s.letter && (
                <>
                  <circle cx={cx} cy={s.label ? cy - 8 : cy} r={10} fill="var(--color-ink)" />
                  <text x={cx} y={(s.label ? cy - 8 : cy) + 4.3} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fff">
                    {s.letter}
                  </text>
                </>
              )}
              {s.label && (
                <text x={cx} y={s.letter ? cy + 14 : cy + 4} textAnchor="middle" fontSize={10.5} fill="var(--color-ink)">
                  {s.label}
                </text>
              )}
            </g>
          )
        })}
        {map.labels?.map((l, i) => (
          <text key={i} x={l.x} y={l.y} textAnchor="middle" fontSize={10} fontWeight={l.bold ? 700 : 400} fill="var(--color-ink-muted)">
            {l.text}
          </text>
        ))}
      </svg>
    </figure>
  )
}

function MapGroup({ g, ...p }: Props & { g: Extract<Group, { kind: 'map' }> }) {
  const letters = (g.map.shapes.map((s) => s.letter).filter(Boolean) as string[]).sort()
  return (
    <>
      <MapView map={g.map} title={g.title} />
      <LetterRows items={g.items} letters={letters} {...p} />
    </>
  )
}

/** Question numbers of a group, e.g. "Questions 1–6". */
function range(g: Group) {
  const ns = g.kind === 'multi' ? g.n : g.items.map((x) => x.n)
  return ns.length > 1 ? `Questions ${ns[0]}–${ns[ns.length - 1]}` : `Question ${ns[0]}`
}

export function PartQuestions({ part, ...p }: Props & { part: Part }) {
  return (
    <div className="flex flex-col gap-4">
      {part.groups.map((g, i) => (
        <section key={i} className={card}>
          <p className="de-label">{range(g)}</p>
          <p className="font-semibold">{g.instruction}</p>
          {g.kind === 'gap' && <GapGroup g={g} {...p} />}
          {g.kind === 'mcq' && <McqGroup g={g} {...p} />}
          {g.kind === 'multi' && <MultiGroup g={g} {...p} />}
          {g.kind === 'match' && <MatchGroup g={g} {...p} />}
          {g.kind === 'map' && <MapGroup g={g} {...p} />}
        </section>
      ))}
    </div>
  )
}

/** Transcript with the lines that hold answers marked; tap a line to play from there. */
export function Transcript({ part, active, onPlayLine }: { part: Part; active?: number; onPlayLine?: (i: number) => void }) {
  return (
    <div className={`${card} text-[14px]`}>
      <p className="de-label">Transkrip</p>
      {part.script.map((l: ScriptLine, i) => {
        if ('pause' in l) return null
        const name = l.who === 'narrator' ? 'Narrator' : part.speakers[l.who]?.name
        return (
          <button
            key={i}
            type="button"
            onClick={() => onPlayLine?.(i)}
            className={`text-left rounded-md px-2 py-1 -mx-2 transition ${i === active ? 'bg-sun-soft' : ''} ${l.who === 'narrator' ? 'text-ink-muted italic' : ''}`}
          >
            <b className="not-italic">{name}: </b>
            {l.text}
            {l.q?.map((n) => (
              <span key={n} className="ml-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded bg-sun text-[11px] font-bold not-italic align-middle">
                {n}
              </span>
            ))}
          </button>
        )
      })}
    </div>
  )
}
