import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowRight, Clock, Flame, Search, Sparkles, Timer, UtensilsCrossed } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RecipeCard } from '@/components/RecipeCard'
import { RECIPES } from '@/data/recipes'
import { CATEGORIES, CATEGORY_META, REGION_SW } from '@/types/recipe'
import { pantryIndex } from '@/lib/recipe-utils'
import { useLanguage } from '@/i18n/LanguageContext'
import { AfricanDivider, AfricanPatternOverlay, KangaBorder } from '@/components/AfricanPatterns'
import { RecipeImage } from '@/components/RecipeImage'

export default function Home() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const ingredientCount = pantryIndex().length

  const featured = [...RECIPES].sort((a, b) => b.rating - a.rating).slice(0, 6)
  const recipeOfDay = RECIPES.sort((a, b) => b.rating - a.rating)[0]
  const dayRegion = language === 'sw' ? REGION_SW[recipeOfDay.region] : recipeOfDay.region

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate(q.trim() ? `/recipes?q=${encodeURIComponent(q.trim())}` : '/recipes')
  }

  const popularTags = ['ugali', 'pilau', 'nyama choma', 'mandazi', 'biryani']

  const proverbs = [
    { text: t('home.proverb1'), author: t('home.proverb1Author') },
    { text: t('home.proverb2'), author: t('home.proverb2Author') },
    { text: t('home.proverb3'), author: t('home.proverb3Author') },
  ]

  return (
    <div className="animate-fade-in">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-terracotta via-terracotta-light to-ochre">
        <AfricanPatternOverlay />
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-ochre-light/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-deepBrown/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-2 lg:pt-20">
          {/* Copy */}
          <div className="text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> {RECIPES.length} {t('hero.stats.recipes')} · {t('nav.cookingMode')}
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl">
              {t('hero.welcome')}
            </h1>
            <p className="mt-3 font-display text-2xl italic text-ochre-light">
              {language === 'en' ? 'Karibu Jikoni!' : 'Welcome to the Kitchen!'}
            </p>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
              {t('hero.subtitle')}
            </p>

            <form onSubmit={submit} className="mt-8 flex max-w-md gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t('hero.searchPlaceholder')}
                  className="h-13 rounded-full border-transparent bg-white py-6 pl-11 text-base text-espresso shadow-lg placeholder:text-muted-foreground"
                />
              </div>
              <Button type="submit" size="lg" className="h-13 rounded-full bg-deepBrown px-7 text-base text-white hover:bg-deepBrown-dark">
                {t('hero.searchBtn')}
              </Button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wide text-white/70">
                {t('hero.popular')}
              </span>
              {popularTags.map((tag) => (
                <Link
                  key={tag}
                  to={`/recipes?q=${tag}`}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-sm text-white/90 backdrop-blur transition hover:bg-white/20"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/20 pt-6">
              {[
                { icon: UtensilsCrossed, value: `${RECIPES.length}`, label: t('hero.stats.recipes') },
                { icon: Search, value: `${ingredientCount}`, label: t('hero.stats.ingredients') },
                { icon: Timer, value: `${RECIPES.reduce((a, r) => a + r.steps.length, 0)}`, label: t('hero.stats.steps') },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label}>
                  <div className="flex items-center gap-1.5 font-display text-2xl font-bold text-white">
                    <Icon className="h-4 w-4 text-ochre-light" /> {value}
                  </div>
                  <div className="mt-0.5 text-xs text-white/70">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recipe of the Day card */}
          <div className="relative hidden lg:block">
            <Link to={`/recipe/${recipeOfDay.id}`} className="group block">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-4 ring-white/20">
                <RecipeImage
                  recipe={recipeOfDay}
                  className="aspect-[4/5] w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.06]"
                  emojiClassName="text-[120px] transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deepBrown/90 to-transparent p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ochre/90 px-3 py-1 text-xs font-bold text-espresso">
                    <Flame className="h-3 w-3" /> {t('home.recipeOfDay')}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-bold text-white">{recipeOfDay.title[language]}</h3>
                  <p className="mt-1 text-sm text-white/80">{dayRegion}</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
        <AfricanDivider />
      </section>

      {/* ── Categories ── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">{t('home.categoriesSub')}</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">{t('home.categories')}</h2>
          </div>
          <Button asChild variant="ghost" className="hidden gap-1 text-terracotta hover:bg-terracotta/5 sm:inline-flex">
            <Link to="/recipes">
              {t('home.viewAll')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c) => {
            const meta = CATEGORY_META[c]
            const count = RECIPES.filter((r) => r.category === c).length
            const label = language === 'sw' ? meta.sw : c
            return (
              <Link
                key={c}
                to={`/recipes?category=${encodeURIComponent(c)}`}
                className="group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-card shadow-warm transition-all hover:-translate-y-1 hover:shadow-warm-lg"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${meta.color} opacity-90`} />
                <div className="relative flex flex-col items-center gap-2 p-4 text-center">
                  <span className="text-4xl drop-shadow-md transition-transform group-hover:scale-110">{meta.emoji}</span>
                  <span className="font-display text-sm font-bold text-white drop-shadow">{label}</span>
                  <span className="text-xs text-white/80">{count} {t('hero.stats.recipes')}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* ── Featured ── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">{t('home.featured')}</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-espresso sm:text-4xl">{t('home.featuredSub')}</h2>
          </div>
          <Button asChild variant="ghost" className="hidden gap-1 text-terracotta hover:bg-terracotta/5 sm:inline-flex">
            <Link to="/recipes?sort=rating">
              {t('home.seeAll')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>

      {/* ── Recipe of the Day spotlight ── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-card shadow-warm-lg">
          <div className="grid lg:grid-cols-2">
            <RecipeImage
              recipe={recipeOfDay}
              className="min-h-72 flex-1"
              emojiClassName="text-[100px] sm:text-[140px]"
            />
            <div className="p-8 sm:p-12">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 px-3 py-1 text-xs font-bold text-terracotta">
                <Flame className="h-3 w-3" /> {t('home.recipeOfDay')}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-espresso sm:text-4xl">
                {recipeOfDay.title[language]}
              </h2>
              <p className="mt-2 text-sm font-medium text-taupe">
                {language === 'sw' ? recipeOfDay.title.en : recipeOfDay.title.sw} · {dayRegion}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {recipeOfDay.culturalStory[language]}
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-terracotta" /> {recipeOfDay.cookTime} min
                </span>
                <span className="flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-terracotta" /> {t(`difficulty.${recipeOfDay.difficulty}` as never)}
                </span>
              </div>
              <Button asChild size="lg" className="mt-6 gap-2 rounded-full bg-terracotta text-white hover:bg-terracotta-dark">
                <Link to={`/recipe/${recipeOfDay.id}`}>
                  {t('recipe.startCooking')} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Proverbs ── */}
      <section className="bg-warmCream-dark/40 py-14">
        <AfricanDivider className="mb-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-8 text-center font-display text-3xl font-bold text-espresso sm:text-4xl">
            {t('home.proverbs')}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {proverbs.map((p, i) => (
              <div key={i} className="rounded-2xl border border-border/70 bg-card p-6 text-center shadow-warm">
                <div className="mb-3 text-3xl text-ochre">"</div>
                <p className="font-display text-lg italic leading-relaxed text-espresso">{p.text}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-taupe">— {p.author}</p>
              </div>
            ))}
          </div>
        </div>
        <KangaBorder className="mt-10" />
      </section>

      {/* ── Pantry CTA ── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-deepBrown to-terracotta-dark shadow-warm-lg">
          <AfricanPatternOverlay className="opacity-20" />
          <div className="relative max-w-xl px-6 py-14 text-white sm:px-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> {t('nav.pantry')}
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{t('home.cta.title')}</h2>
            <p className="mt-3 leading-relaxed text-white/80">{t('home.cta.body')}</p>
            <Button asChild size="lg" className="mt-6 gap-2 rounded-full bg-ochre text-espresso hover:bg-ochre-light">
              <Link to="/pantry">
                {t('home.cta.btn')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
