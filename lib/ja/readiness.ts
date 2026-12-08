/** "Siap JFT" numbers shared by Home, Tes and Progress. */
import { JA_LEVELS, type JaLevelId } from './levels'
import { getJaProfile } from './profile'
import { levelProgress } from './progress'
import { getExamResults, levelsUpTo } from './exam'

export function readiness() {
  const target: JaLevelId = getJaProfile()?.target ?? 'a22'
  const levels = levelProgress()
  const scope = new Set(levelsUpTo(target))
  const inScope = levels.filter((l) => scope.has(l.level))
  const total = inScope.reduce((n, l) => n + l.total, 0)
  const mature = inScope.reduce((n, l) => n + l.mature, 0)
  const seen = inScope.reduce((n, l) => n + l.seen, 0)
  const sims = getExamResults().sims
  return {
    target,
    targetLabel: JA_LEVELS.find((l) => l.id === target)!.label,
    levels,
    total,
    seen,
    mature,
    /** Share of the target's words that are "mature" (interval ≥ 21 days). */
    pct: total ? Math.round((mature / total) * 100) : 0,
    lastSim: sims[0] ?? null,
    simCount: sims.length,
  }
}
