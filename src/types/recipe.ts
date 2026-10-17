export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type Category =
  | 'Breakfast'
  | 'Main Dishes'
  | 'Street Food'
  | 'Desserts'
  | 'Drinks'

export type Region =
  | 'Zanzibar'
  | 'Dar es Salaam'
  | 'Kilimanjaro'
  | 'Serengeti'
  | 'Coastal'
  | 'Mainland'
  | 'Lake Victoria'

export type DietaryTag = 'Vegetarian' | 'Vegan' | 'Halal' | 'Gluten-Free'

export interface Bilingual {
  en: string
  sw: string
}

export interface Ingredient {
  n: Bilingual
  q: number
  u: Bilingual
  note?: Bilingual
}

export interface RecipeStep {
  text: Bilingual
  timer?: number
}

export interface NutritionInfo {
  calories: number
  protein: string
  carbs: string
  fat: string
}

export interface Recipe {
  id: string
  title: Bilingual
  description: Bilingual
  culturalStory: Bilingual
  category: Category
  region: Region
  difficulty: Difficulty
  prepTime: number
  cookTime: number
  servings: number
  ingredients: Ingredient[]
  steps: RecipeStep[]
  nutrition: NutritionInfo
  tips: Bilingual[]
  tags: DietaryTag[]
  emoji: string
  rating: number
  imageColor: string
}

export const CATEGORIES: Category[] = [
  'Breakfast',
  'Main Dishes',
  'Street Food',
  'Desserts',
  'Drinks',
]

export const CATEGORY_META: Record<Category, { emoji: string; color: string; sw: string }> = {
  Breakfast: { emoji: '🌅', color: 'from-amber-400 to-orange-500', sw: 'Kiamsha Kinywa' },
  'Main Dishes': { emoji: '🍽️', color: 'from-terracotta to-deepBrown', sw: 'Chakula Kikuu' },
  'Street Food': { emoji: '🛍️', color: 'from-ochre to-amber-600', sw: 'Chakula cha Mtaani' },
  Desserts: { emoji: '🍯', color: 'from-yellow-400 to-ochre', sw: 'Vitafunio' },
  Drinks: { emoji: '🥤', color: 'from-emerald-400 to-teal-500', sw: 'Vinywaji' },
}

export const REGIONS: Region[] = [
  'Zanzibar',
  'Dar es Salaam',
  'Kilimanjaro',
  'Serengeti',
  'Coastal',
  'Mainland',
  'Lake Victoria',
]

export const REGION_SW: Record<Region, string> = {
  Zanzibar: 'Zanzibar',
  'Dar es Salaam': 'Dar es Salaam',
  Kilimanjaro: 'Kilimanjaro',
  Serengeti: 'Serengeti',
  Coastal: 'Pwani',
  Mainland: 'Bara',
  'Lake Victoria': 'Ziwa Victoria',
}
