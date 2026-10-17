import { RECIPES } from '@/data/recipes'
import type { Recipe } from '@/types/recipe'
import type { Language } from '@/i18n/translations'

export const totalTime = (r: Recipe) => r.prepTime + r.cookTime

export function formatTime(mins: number): string {
  if (mins <= 0) return '0 min'
  if (mins < 60) return `${mins} min`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m === 0 ? `${h} hr` : `${h} hr ${m} min`
}

const FRACTIONS: [number, string][] = [
  [0.125, '⅛'],
  [0.25, '¼'],
  [0.33, '⅓'],
  [0.5, '½'],
  [0.66, '⅔'],
  [0.75, '¾'],
]

export function formatQty(q: number): string {
  if (!isFinite(q)) return ''
  const rounded = Math.round(q * 100) / 100
  const whole = Math.floor(rounded)
  const frac = rounded - whole
  for (const [val, sym] of FRACTIONS) {
    if (Math.abs(frac - val) < 0.04) {
      return whole > 0 ? `${whole}${sym}` : sym
    }
  }
  if (frac < 0.04) return `${whole}`
  return `${Math.round(rounded * 10) / 10}`
}

export function formatIngredient(q: number, u: string, ratio = 1): string {
  const scaled = q * ratio
  const qty = formatQty(scaled)
  if (!u) return qty
  return `${qty} ${u}`
}

// ─── Ingredient index ──────────────────────────────────────────

export interface PantryEntry {
  name: string
  nameSw: string
  count: number
}

let pantryCache: PantryEntry[] | null = null

export function pantryIndex(): PantryEntry[] {
  if (pantryCache) return pantryCache
  const map = new Map<string, { nameSw: string; count: number }>()
  for (const r of RECIPES) {
    const seen = new Set<string>()
    for (const ing of r.ingredients) {
      const key = ing.n.en.toLowerCase()
      if (!seen.has(key)) {
        const existing = map.get(key)
        if (existing) {
          existing.count++
        } else {
          map.set(key, { nameSw: ing.n.sw, count: 1 })
        }
        seen.add(key)
      }
    }
  }
  pantryCache = [...map.entries()]
    .map(([name, { nameSw, count }]) => ({ name, nameSw, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
  return pantryCache
}

// ─── Pantry matching ───────────────────────────────────────────

export interface PantryMatch {
  recipe: Recipe
  matched: string[]
  missing: { en: string; sw: string }[]
  score: number
}

const ALIASES: Record<string, string> = {
  'maize flour': 'maize flour',
  'corn flour': 'maize flour',
  'cornmeal': 'maize flour',
  'coconut milk': 'coconut milk',
  'coconut cream': 'coconut milk',
  'basmati rice': 'basmati rice',
  'rice': 'basmati rice',
  'goat meat': 'goat meat',
  'mutton': 'goat meat',
  'chicken': 'chicken pieces',
  'chicken pieces': 'chicken pieces',
}

function canon(name: string): string {
  const n = name.trim().toLowerCase()
  return ALIASES[n] ?? n
}

export function matchByPantry(have: string[]): PantryMatch[] {
  const haveSet = new Set(have.map(canon))
  const results: PantryMatch[] = []
  for (const r of RECIPES) {
    const matched: string[] = []
    const missing: { en: string; sw: string }[] = []
    const seen = new Set<string>()
    for (const ing of r.ingredients) {
      const key = canon(ing.n.en)
      if (seen.has(key)) continue
      seen.add(key)
      const hit =
        haveSet.has(key) ||
        [...haveSet].some((h) => h.length >= 4 && key.includes(h))
      if (hit) matched.push(ing.n.en)
      else missing.push({ en: ing.n.en, sw: ing.n.sw })
    }
    const total = matched.length + missing.length
    results.push({
      recipe: r,
      matched,
      missing,
      score: total === 0 ? 0 : matched.length / total,
    })
  }
  return results
    .filter((m) => m.matched.length > 0)
    .sort((a, b) => b.score - a.score || b.recipe.rating - a.recipe.rating)
}

// ─── Text search ───────────────────────────────────────────────

export function searchRecipes(query: string): Recipe[] {
  const q = query.trim().toLowerCase()
  if (!q) return RECIPES
  return RECIPES.filter((r) => {
    const hay = [
      r.title.en,
      r.title.sw,
      r.description.en,
      r.description.sw,
      r.region,
      r.category,
      ...r.tags,
      ...r.ingredients.map((i) => `${i.n.en} ${i.n.sw}`),
    ]
      .join(' ')
      .toLowerCase()
    return q.split(/\s+/).every((word) => hay.includes(word))
  })
}

export const ALL_REGIONS = [...new Set(RECIPES.map((r) => r.region))].sort()

// ─── Bilingual helpers ─────────────────────────────────────────

export function getRecipeTitle(r: Recipe, lang: Language): string {
  return r.title[lang]
}

export function getRecipeDescription(r: Recipe, lang: Language): string {
  return r.description[lang]
}
