/** "Siap JFT" numbers shared by Home, Tes and Progress. */
import { getTopicStatus, topicStage } from '@/lib/learn/topics'
import { getExamResults, levelsUpTo } from './exam'
import { JA_GRAMMAR } from './grammar'
import { JA_LEVELS, type JaLevelId } from './levels'
import { getJaProfile } from './profile'
import { levelProgress } from './progress'

const C = 'ja' as const

/**
 * Same mix as Klar Deutsch's progress card: 50% grammar mastered + 50% words mature.
 * Pure so the weights can be tested without storage.
 */
export function readinessPct(vocabRatio: number, grammarRatio: number): number {
  const clamp = (x: number) => Math.max(0, Math.min(1, x))
  return Math.round(50 * clamp(vocabRatio) + 50 * clamp(grammarRatio))
}

export function readiness() {
  const target: JaLevelId = getJaProfile()?.target ?? 'a22'
  const levels = levelProgress()
  // Exam readiness counts the JFT levels only: kana is a foundation, not a scored section.
  const scope: Set<JaLevelId> = new Set(levelsUpTo(target).filter((l) => l !== 'kana'))
  const inScope = levels.filter((l) => scope.has(l.level))
  const total = inScope.reduce((n, l) => n + l.total, 0)
  const mature = inScope.reduce((n, l) => n + l.mature, 0)
  const seen = inScope.reduce((n, l) => n + l.seen, 0)

  const grammarTopics = JA_GRAMMAR.filter((lv) => scope.has(lv.id as JaLevelId)).flatMap((lv) =>
    lv.topics.map((t) => ({ level: lv.id, slug: t.slug })),
  )
  const grammarMastered = grammarTopics.filter((t) => topicStage(getTopicStatus(C, t.level, t.slug)) === 'dikuasai').length

  const sims = getExamResults().sims
  const scopedSims = sims.filter((s) => scope.has(s.level))
  return {
    target,
    targetLabel: JA_LEVELS.find((l) => l.id === target)!.label,
    levels,
    total,
    seen,
    mature,
    vocabPct: total ? Math.round((mature / total) * 100) : 0,
    grammarPct: grammarTopics.length ? Math.round((grammarMastered / grammarTopics.length) * 100) : 0,
    grammarMastered,
    grammarTotal: grammarTopics.length,
    bestSimPct: scopedSims.length ? Math.max(...scopedSims.map((s) => s.pct)) : null,
    pct: readinessPct(total ? mature / total : 0, grammarTopics.length ? grammarMastered / grammarTopics.length : 0),
    lastSim: sims[0] ?? null,
    simCount: sims.length,
  }
}
