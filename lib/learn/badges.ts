/**
 * Badges for every course: six goals × four tiers. Values come from real progress
 * (streak, mature words, total reviews, accuracy, active days, exam practices),
 * so a badge can never be bought or ground without studying.
 * The UI uses Lucide icons (components/learn/ProgressExtras.tsx), not emoji.
 */
export type Tier = 'bronze' | 'silver' | 'gold' | 'diamond'
export type BadgeId = 'streak' | 'words' | 'reviews' | 'accuracy' | 'days' | 'exams'

export type BadgeDef = {
  id: BadgeId
  name: string
  description: string
  unit: string
  thresholds: Record<Tier, number>
}

export const BADGES: BadgeDef[] = [
  { id: 'streak', name: 'Streak Master', description: 'Belajar setiap hari', unit: 'hari', thresholds: { bronze: 7, silver: 30, gold: 100, diamond: 365 } },
  { id: 'words', name: 'Sang Cendekia', description: 'Kata yang sudah matang', unit: 'kata', thresholds: { bronze: 25, silver: 75, gold: 150, diamond: 250 } },
  { id: 'reviews', name: 'Pelari Maraton', description: 'Total review yang dilakukan', unit: 'review', thresholds: { bronze: 50, silver: 500, gold: 5000, diamond: 25000 } },
  { id: 'accuracy', name: 'Penembak Jitu', description: 'Tingkat ingatan review', unit: '% ingat', thresholds: { bronze: 70, silver: 80, gold: 90, diamond: 95 } },
  { id: 'days', name: 'Kebiasaan Harian', description: 'Hari aktif belajar', unit: 'hari', thresholds: { bronze: 10, silver: 50, gold: 200, diamond: 500 } },
  { id: 'exams', name: 'Siap Tes', description: 'Latihan bagian & simulasi', unit: 'sesi', thresholds: { bronze: 1, silver: 5, gold: 10, diamond: 25 } },
]

export type BadgeMetrics = { streak: number; words: number; reviews: number; accuracy: number; days: number; exams: number }

export type BadgeProgress = {
  def: BadgeDef
  value: number
  tier: Tier | null
  next: Tier | null
  nextValue: number | null
  pct: number
}

const TIERS: Tier[] = ['bronze', 'silver', 'gold', 'diamond']

export function badgeProgress(def: BadgeDef, value: number): BadgeProgress {
  let tier: Tier | null = null
  for (const t of TIERS) if (value >= def.thresholds[t]) tier = t
  const idx = tier ? TIERS.indexOf(tier) : -1
  const next = idx < TIERS.length - 1 ? TIERS[idx + 1] : null
  const nextValue = next ? def.thresholds[next] : null
  const base = tier ? def.thresholds[tier] : 0
  const pct = nextValue ? Math.max(0, Math.min(1, (value - base) / Math.max(1, nextValue - base))) : 1
  return { def, value, tier, next, nextValue, pct }
}

const VALUE: Record<BadgeId, (m: BadgeMetrics) => number> = {
  streak: (m) => m.streak,
  words: (m) => m.words,
  reviews: (m) => m.reviews,
  accuracy: (m) => m.accuracy,
  days: (m) => m.days,
  exams: (m) => m.exams,
}

export function allBadges(metrics: BadgeMetrics): BadgeProgress[] {
  return BADGES.map((def) => badgeProgress(def, VALUE[def.id](metrics)))
}

export const TIER_STYLE: Record<Tier, { color: string; soft: string; label: string }> = {
  bronze: { color: '#B87333', soft: '#FBE5D6', label: 'Perunggu' },
  silver: { color: '#6B7280', soft: '#EEF2F6', label: 'Perak' },
  gold: { color: '#B45309', soft: '#FFF7D6', label: 'Emas' },
  diamond: { color: '#1E96E0', soft: '#E5F4FF', label: 'Diamond' },
}
