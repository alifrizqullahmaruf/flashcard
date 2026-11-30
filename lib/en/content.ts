/**
 * Klar English vocabulary decks, same shape as Klar Deutsch's categories
 * (`titleDe` holds the title in the target language, here English).
 * Decks are added per topic in Fase 2c (lib/en/vocab/*).
 */
import type { Category } from '@/lib/de/content'
import type { EnLevelId } from './levels'

export const EN_CATEGORIES: Record<EnLevelId, Category[]> = {
  b1: [],
  b2: [],
  c1: [],
}

export function getEnCategory(level: string, slug: string): Category | undefined {
  return EN_CATEGORIES[level as EnLevelId]?.find((c) => c.slug === slug)
}
