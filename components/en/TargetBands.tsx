'use client'
import { SKILLS, SKILL_LABEL, gaps, type Bands } from '@/lib/en/score'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

/**
 * Target band per skill next to the current estimate (from practice and mock tests).
 * Until there is data, the estimate shows "–" rather than a made-up number.
 */
export function TargetBands({ target, current = {} }: { target: Bands; current?: Partial<Bands> }) {
  const gap = gaps(current, target)
  return (
    <div className="bg-surface border border-ink-faint rounded-card-lg overflow-hidden">
      <div className="grid grid-cols-[1fr_4.5rem_4.5rem] px-4 py-2 border-b border-ink-faint">
        <span className="de-label">Skill</span>
        <span className="de-label text-right">Perkiraan</span>
        <span className="de-label text-right">Target</span>
      </div>
      {SKILLS.map((s) => {
        const cur = current[s]
        const missing = gap[s]
        return (
          <div key={s} className="grid grid-cols-[1fr_4.5rem_4.5rem] items-center px-4 py-3 border-b last:border-b-0 border-ink-faint">
            <span className="font-medium">{SKILL_LABEL[s]}</span>
            <span className={`text-right tabular-nums ${cur == null ? 'text-ink-subtle' : missing ? 'text-coral-deep font-semibold' : 'text-mint-deep font-semibold'}`}>
              {cur == null ? '–' : fmt(cur)}
            </span>
            <span className="text-right text-lg font-semibold tabular-nums">{fmt(target[s])}</span>
          </div>
        )
      })}
    </div>
  )
}
