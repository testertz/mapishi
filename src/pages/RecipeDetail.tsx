import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import {
  ChefHat,
  ChevronRight,
  Clock,
  Flame,
  Heart,
  Info,
  Lightbulb,
  ListOrdered,
  Minus,
  Plus,
  Salad,
  Star,
  Timer,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { RECIPES } from '@/data/recipes'

import { formatIngredient, formatTime } from '@/lib/recipe-utils'
import { useFavorites } from '@/hooks/useFavorites'
import { useLanguage } from '@/i18n/LanguageContext'
import { REGION_SW } from '@/types/recipe'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const recipe = RECIPES.find((r) => r.id === id)
  const { toggle, isFavorite } = useFavorites()
  const [servings, setServings] = useState(recipe?.servings ?? 2)
  const [checked, setChecked] = useState<Set<number>>(new Set())

  if (!recipe) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="text-6xl">🍽️</span>
        <h1 className="font-display text-3xl font-bold text-espresso">{t('cook.recipeNotFound')}</h1>
        <Button asChild>
          <Link to="/recipes">{t('nav.recipes')}</Link>
        </Button>
      </div>
    )
  }

  const ratio = servings / recipe.servings
  const timerSteps = recipe.steps.filter((s) => s.timer).length
  const fav = isFavorite(recipe.id)
  const regionName = language === 'sw' ? REGION_SW[recipe.region] : recipe.region

  const toggleCheck = (i: number) =>
    setChecked((c) => {
      const next = new Set(c)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  const handleFav = () => {
    toggle(recipe.id)
    toast(fav ? t('recipe.saved') : t('recipe.save'), {
      description: recipe.title[language],
    })
  }

  return (
    <div className="animate-fade-in">
      {/* Photo hero */}
      <div className="relative h-[420px] overflow-hidden sm:h-[480px]">
        <div className={cn('absolute inset-0 bg-gradient-to-br', recipe.imageColor)}>
          <div className="flex h-full items-center justify-center">
            <span className="text-[140px] drop-shadow-2xl sm:text-[200px]">{recipe.emoji}</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
            <nav className="mb-3 flex items-center gap-1 text-xs font-medium text-white/70">
              <Link to="/" className="hover:text-white">{t('nav.home')}</Link>
              <ChevronRight className="h-3 w-3" />
              <Link to="/recipes" className="hover:text-white">{t('nav.recipes')}</Link>
              <ChevronRight className="h-3 w-3" />
              <Link
                to={`/recipes?category=${encodeURIComponent(recipe.category)}`}
                className="hover:text-white"
              >
                {t(`categories.${recipe.category}` as never)}
              </Link>
            </nav>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-white/20 bg-white/15 text-white backdrop-blur hover:bg-white/15">
                {regionName}
              </Badge>
              <Badge className="border-white/20 bg-white/15 text-white backdrop-blur hover:bg-white/15">
                {t(`difficulty.${recipe.difficulty}` as never)}
              </Badge>
              <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-semibold text-ochre-light backdrop-blur">
                <Star className="h-3 w-3 fill-current" /> {recipe.rating.toFixed(1)}
              </span>
            </div>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              {recipe.title[language]}
            </h1>
            <p className="text-lg font-medium text-ochre-light">
              {language === 'en' ? recipe.title.sw : recipe.title.en}
            </p>
            <p className="mt-2 max-w-xl text-white/85">{recipe.description[language]}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Meta + actions card */}
        <div className="relative -mt-6 rounded-2xl border border-border/70 bg-card p-4 shadow-warm-lg">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {[
              { icon: Clock, label: t('recipe.prep'), value: formatTime(recipe.prepTime) },
              { icon: Flame, label: t('recipe.cook'), value: formatTime(recipe.cookTime) },
              { icon: Users, label: t('recipe.serves'), value: `${recipe.servings}` },
              { icon: Timer, label: t('recipe.timedSteps'), value: `${timerSteps}` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
                  <div className="text-sm font-semibold text-espresso">{value}</div>
                </div>
              </div>
            ))}
            <div className="ml-auto flex gap-2.5">
              <Button
                variant="outline"
                className={cn('gap-2 rounded-full bg-card', fav && 'border-terracotta/40 text-terracotta')}
                onClick={handleFav}
              >
                <Heart className={cn('h-4.5 w-4.5', fav && 'fill-current')} />
                {fav ? t('recipe.saved') : t('recipe.save')}
              </Button>
              <Button
                className="gap-2 rounded-full bg-terracotta px-6 text-white hover:bg-terracotta-dark"
                onClick={() => navigate(`/recipe/${recipe.id}/cook`)}
              >
                <ChefHat className="h-4.5 w-4.5" /> {t('recipe.startCooking')}
              </Button>
            </div>
          </div>
        </div>

        {/* Cultural Story */}
        <div className="mt-6 rounded-2xl border border-ochre/20 bg-ochre/5 p-6">
          <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-bold text-espresso">
            <Info className="h-4 w-4 text-ochre" /> {t('recipe.culturalStory')}
          </h3>
          <p className="leading-relaxed text-muted-foreground">{recipe.culturalStory[language]}</p>
        </div>

        {/* Tabs */}
        <div className="mt-8 pb-16">
          <Tabs defaultValue="ingredients">
            <TabsList className="flex w-full flex-wrap gap-1 rounded-2xl bg-secondary p-1.5">
              <TabsTrigger value="ingredients" className="flex-1 gap-1.5 rounded-xl text-sm">
                <Salad className="h-4 w-4" /> {t('recipe.ingredients')}
              </TabsTrigger>
              <TabsTrigger value="instructions" className="flex-1 gap-1.5 rounded-xl text-sm">
                <ListOrdered className="h-4 w-4" /> {t('recipe.instructions')}
              </TabsTrigger>
              <TabsTrigger value="nutrition" className="flex-1 gap-1.5 rounded-xl text-sm">
                <Info className="h-4 w-4" /> {t('recipe.nutrition')}
              </TabsTrigger>
              <TabsTrigger value="tips" className="flex-1 gap-1.5 rounded-xl text-sm">
                <Lightbulb className="h-4 w-4" /> {t('recipe.tips')}
              </TabsTrigger>
            </TabsList>

            {/* Ingredients Tab */}
            <TabsContent value="ingredients" className="mt-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-espresso">{t('recipe.ingredients')}</h2>
                <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
                  <button
                    className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-40"
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    disabled={servings <= 1}
                    aria-label="Fewer servings"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-16 text-center text-sm font-semibold text-espresso">
                    {servings} {servings === 1 ? t('recipe.serving') : t('recipe.servings')}
                  </span>
                  <button
                    className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary disabled:opacity-40"
                    onClick={() => setServings((s) => Math.min(24, s + 1))}
                    disabled={servings >= 24}
                    aria-label="More servings"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {ratio !== 1 && (
                <p className="mb-3 text-xs font-medium text-terracotta">
                  {t('recipe.scaled')} ×{ratio.toFixed(2)} {t('recipe.servingsFrom')} {recipe.servings} {t('recipe.servingsWord')}.
                </p>
              )}
              <ul className="divide-y divide-border/70 rounded-2xl border border-border/70 bg-card">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-3 px-4 py-3">
                    <Checkbox
                      checked={checked.has(i)}
                      onCheckedChange={() => toggleCheck(i)}
                      id={`ing-${i}`}
                    />
                    <label
                      htmlFor={`ing-${i}`}
                      className={cn(
                        'flex flex-1 cursor-pointer items-baseline justify-between gap-3 text-sm',
                        checked.has(i) && 'text-muted-foreground line-through'
                      )}
                    >
                      <span className="capitalize text-espresso">{ing.n[language]}</span>
                      <span className="shrink-0 text-right font-medium text-muted-foreground">
                        {formatIngredient(ing.q, ing.u[language], ratio)}
                        {ing.note ? ` · ${ing.note[language]}` : ''}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {recipe.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-earthyGreen/10 px-2.5 py-1 text-[11px] font-medium text-earthyGreen"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </TabsContent>

            {/* Instructions Tab */}
            <TabsContent value="instructions" className="mt-6">
              <h2 className="mb-4 font-display text-2xl font-bold text-espresso">{t('recipe.method')}</h2>
              <ol className="space-y-3">
                {recipe.steps.map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-4 rounded-2xl border border-border/70 bg-card p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta/10 font-display text-sm font-bold text-terracotta">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm leading-relaxed text-espresso">{step.text[language]}</p>
                      {step.timer && (
                        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-ochre/15 px-2 py-0.5 text-xs font-medium text-ochre dark:text-ochre-light">
                          <Timer className="h-3 w-3" /> ~{formatTime(step.timer)}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              <Button
                size="lg"
                className="mt-6 w-full gap-2 rounded-full bg-terracotta text-white hover:bg-terracotta-dark"
                onClick={() => navigate(`/recipe/${recipe.id}/cook`)}
              >
                <ChefHat className="h-5 w-5" /> {t('recipe.cookStepByStep')}
              </Button>
            </TabsContent>

            {/* Nutrition Tab */}
            <TabsContent value="nutrition" className="mt-6">
              <h2 className="mb-4 font-display text-2xl font-bold text-espresso">{t('recipe.nutrition')}</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: t('recipe.nutritionCalories'), value: `${recipe.nutrition.calories}`, unit: 'kcal', color: 'text-terracotta', bg: 'bg-terracotta/10' },
                  { label: t('recipe.nutritionProtein'), value: recipe.nutrition.protein, unit: '', color: 'text-earthyGreen', bg: 'bg-earthyGreen/10' },
                  { label: t('recipe.nutritionCarbs'), value: recipe.nutrition.carbs, unit: '', color: 'text-ochre', bg: 'bg-ochre/10' },
                  { label: t('recipe.nutritionFat'), value: recipe.nutrition.fat, unit: '', color: 'text-deepBrown', bg: 'bg-deepBrown/10' },
                ].map(({ label, value, unit, color, bg }) => (
                  <div key={label} className="rounded-2xl border border-border/70 bg-card p-5 text-center">
                    <div className={cn('mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full', bg, color)}>
                      <span className="font-display text-lg font-bold">{value}</span>
                    </div>
                    <div className="text-sm font-semibold text-espresso">{label}</div>
                    {unit && <div className="text-xs text-muted-foreground">{unit}</div>}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                {language === 'en'
                  ? 'Values are approximate and per serving.'
                  : 'Thamani ni takriban na kwa kila mtu.'}
              </p>
            </TabsContent>

            {/* Tips Tab */}
            <TabsContent value="tips" className="mt-6">
              <h2 className="mb-4 font-display text-2xl font-bold text-espresso">{t('recipe.tips')}</h2>
              <ul className="space-y-3">
                {recipe.tips.map((tip, i) => (
                  <li
                    key={i}
                    className="flex gap-3 rounded-2xl border border-ochre/20 bg-ochre/5 p-4"
                  >
                    <Lightbulb className="h-5 w-5 shrink-0 text-ochre" />
                    <p className="text-sm leading-relaxed text-espresso">{tip[language]}</p>
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
