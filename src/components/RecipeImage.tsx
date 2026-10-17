import { useState } from 'react'
import { type Recipe } from '@/types/recipe'
import { recipeImage } from '@/data/images'
import { cn } from '@/lib/utils'

/**
 * Shows the recipe's photo over its warm gradient background.
 * If the photo fails to load, the gradient + emoji remain visible.
 */
export function RecipeImage({
  recipe,
  className,
  imgClassName,
  emojiClassName,
}: {
  recipe: Recipe
  className?: string
  imgClassName?: string
  emojiClassName?: string
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-gradient-to-br', recipe.imageColor, className)}>
      {!failed ? (
        <img
          src={recipeImage(recipe.id)}
          alt={recipe.title.en}
          onError={() => setFailed(true)}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <span className={cn('drop-shadow-lg', emojiClassName)}>{recipe.emoji}</span>
        </div>
      )}
    </div>
  )
}
