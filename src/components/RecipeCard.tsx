import { useState } from 'react'
import { Link } from 'react-router'
import { Clock, Heart, MapPin, Star, Users } from 'lucide-react'
import { type Recipe } from '@/types/recipe'
import { recipeImage } from '@/data/images'
import { formatTime, totalTime } from '@/lib/recipe-utils'
import { useFavorites } from '@/hooks/useFavorites'
import { useLanguage } from '@/i18n/LanguageContext'
import { REGION_SW, type Difficulty } from '@/types/recipe'
import { cn } from '@/lib/utils'

const DIFF_STYLE: Record<Difficulty, string> = {
  Easy: 'text-earthyGreen',
  Medium: 'text-ochre dark:text-ochre-light',
  Hard: 'text-terracotta',
}

export function RecipeCard({ recipe, footer }: { recipe: Recipe; footer?: React.ReactNode }) {
  const { toggle, isFavorite } = useFavorites()
  const { language, t } = useLanguage()
  const [imgError, setImgError] = useState(false)
  const fav = isFavorite(recipe.id)

  const regionName = language === 'sw' ? REGION_SW[recipe.region] : recipe.region
  const difficultyName = t(`difficulty.${recipe.difficulty}` as never) || recipe.difficulty
  const categoryName = t(`categories.${recipe.category}` as never) || recipe.category

  return (
    <Link to={`/recipe/${recipe.id}`} className="group block h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-warm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-terracotta/30 group-hover:shadow-warm-lg">
        <div className={cn('relative aspect-[4/3] overflow-hidden bg-gradient-to-br', recipe.imageColor)}>
          {imgError ? (
            <div className="flex h-full items-center justify-center text-6xl">{recipe.emoji}</div>
          ) : (
            <img
              src={recipeImage(recipe.id)}
              alt={recipe.title[language]}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
          )}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
          <button
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggle(recipe.id)
            }}
            className={cn(
              'absolute right-3 top-3 rounded-full p-2 shadow-sm backdrop-blur transition hover:scale-110',
              fav ? 'bg-white text-terracotta' : 'bg-white/85 text-taupe'
            )}
          >
            <Heart className={cn('h-4 w-4', fav && 'fill-current')} />
          </button>
          <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <MapPin className="h-3 w-3" /> {regionName}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
            <span className="text-terracotta">{categoryName}</span>
            <span className="text-border">·</span>
            <span className={DIFF_STYLE[recipe.difficulty]}>{difficultyName}</span>
          </div>
          <h3 className="font-display text-xl font-semibold leading-snug text-espresso transition-colors group-hover:text-terracotta">
            {recipe.title[language]}
          </h3>
          {language === 'en' && recipe.title.sw !== recipe.title.en && (
            <p className="text-sm font-medium text-taupe">{recipe.title.sw}</p>
          )}
          {language === 'sw' && recipe.title.en !== recipe.title.sw && (
            <p className="text-sm font-medium text-taupe">{recipe.title.en}</p>
          )}
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {recipe.description[language]}
          </p>
          <div className="mt-auto flex items-center gap-4 pt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {formatTime(totalTime(recipe))}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" /> {recipe.servings}
            </span>
            <span className="ml-auto flex items-center gap-1 font-semibold text-ochre dark:text-ochre-light">
              <Star className="h-3.5 w-3.5 fill-current" /> {recipe.rating.toFixed(1)}
            </span>
          </div>
          {footer}
        </div>
      </article>
    </Link>
  )
}
