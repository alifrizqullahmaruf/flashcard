/**
 * Klar English vocabulary decks, same shape as Klar Deutsch's categories
 * (`titleDe` holds the title in the target language, here English).
 * Decks: lib/en/vocab (31 topics, ±3.000 words).
 */
import type { Category } from '@/lib/de/content'
import type { EnLevelId } from './levels'
import { B1_DECKS, B2_DECKS } from './vocab'

export const EN_CATEGORIES: Record<EnLevelId, Category[]> = {
  b1: B1_DECKS,
  b2: B2_DECKS,
  c1: [],
}

export function getEnCategory(level: string, slug: string): Category | undefined {
  return EN_CATEGORIES[level as EnLevelId]?.find((c) => c.slug === slug)
}
