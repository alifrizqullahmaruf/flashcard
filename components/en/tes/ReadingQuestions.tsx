'use client'
/**
 * The question side of a Reading text, laid out like the computer-delivered test. Gap fill,
 * multiple choice, choose two and matching reuse the Listening question UI; Reading adds
 * True/False/Not Given, matching headings and "which paragraph". In review, "Lihat di teks"
 * shows the sentence that holds the answer.
 */
import { GapGroup, LetterRows, MatchGroup, McqGroup, MultiGroup, Num, Feedback, type Props } from './ListeningQuestions'
import { roman } from '@/lib/en/tes/reading/shared'
import type { Block, RGroup, Tfng } from '@/lib/en/tes/reading/types'

const card = 'bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-3'
const TFNG: Tfng[] = ['TRUE', 'FALSE', 'NOT GIVEN']

function TfngGroup({ g, ...p }: Props & { g: Extract<RGroup, { kind: 'tfng' }> }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-[13px] text-ink-muted border-2 border-ink-faint rounded-btn px-3 py-2 flex flex-col gap-0.5">
        <p>
          <b>TRUE</b> · sesuai dengan informasi di teks
        </p>
        <p>
          <b>FALSE</b> · bertentangan dengan informasi di teks
        </p>
        <p>
          <b>NOT GIVEN</b> · teks tidak memberi informasi tentang ini
        </p>
      </div>
      {g.items.map((it) => {
        const r = p.review?.[it.n]
        return (
          <div key={it.n} className="flex flex-col gap-2">
            <p className="font-medium flex gap-2">
              <Num n={it.n} r={r} />
              <span className="flex-1">{it.text}</span>
            </p>
            <div className="grid grid-cols-3 gap-1.5 pl-8">
              {TFNG.map((v) => {
                const sel = p.answers[it.n] === v
                const cls = r
                  ? v === it.answer
                    ? 'border-mint bg-mint-soft'
                    : sel
                      ? 'border-coral bg-coral-soft'
                      : 'border-ink-faint opacity-50'
                  : sel
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink-faint bg-surface'
                return (
                  <button key={v} type="button" disabled={!!r} onClick={() => p.onAnswer(it.n, v)} className={`h-10 rounded-btn border-2 text-[12px] font-bold btn-press ${cls}`}>
                    {v}
                  </button>
                )
              })}
            </div>
            {r && <Feedback r={r} onListen={p.onListen} source="text" />}
          </div>
        )
      })}
    </div>
  )
}

function HeadingsGroup({ g, ...p }: Props & { g: Extract<RGroup, { kind: 'headings' }> }) {
  const letters = g.headings.map((_, i) => roman(i))
  return (
    <>
      <div className="border-2 border-ink-faint rounded-btn px-3 py-2 text-[14px] flex flex-col gap-1">
        <p className="font-semibold">List of Headings</p>
        {g.headings.map((h, i) => (
          <p key={i} className="flex gap-2">
            <b className="w-7 shrink-0">{roman(i)}</b>
            <span>{h}</span>
          </p>
        ))}
      </div>
      <LetterRows items={g.items} letters={letters} {...p} source="text" />
    </>
  )
}

function ParaGroup({ g, block, ...p }: Props & { g: Extract<RGroup, { kind: 'para' }>; block: Block }) {
  const letters = block.passage.paragraphs.map((x) => x.label).filter(Boolean) as string[]
  return <LetterRows items={g.items} letters={letters} {...p} source="text" />
}

/** "Questions 1–7" */
function range(g: RGroup) {
  const ns = g.kind === 'multi' ? g.n : g.items.map((x) => x.n)
  return ns.length > 1 ? `Questions ${ns[0]}–${ns[ns.length - 1]}` : `Question ${ns[0]}`
}

export function BlockQuestions({ block, ...p }: Props & { block: Block }) {
  const q = { ...p, source: 'text' as const }
  return (
    <div className="flex flex-col gap-4">
      {block.groups.map((g, i) => (
        <section key={i} className={card}>
          <p className="de-label">{range(g)}</p>
          <p className="font-semibold">{g.instruction}</p>
          {g.kind === 'gap' && <GapGroup g={g} {...q} />}
          {g.kind === 'mcq' && <McqGroup g={g} {...q} />}
          {g.kind === 'multi' && <MultiGroup g={g} {...q} />}
          {g.kind === 'match' && <MatchGroup g={g} {...q} />}
          {g.kind === 'tfng' && <TfngGroup g={g} {...q} />}
          {g.kind === 'headings' && <HeadingsGroup g={g} {...q} />}
          {g.kind === 'para' && <ParaGroup g={g} block={block} {...q} />}
        </section>
      ))}
    </div>
  )
}
