import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import {
  Check,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  PartyPopper,
  Pause,
  Play,
  RotateCcw,
  Timer,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { RECIPES } from '@/data/recipes'
import { formatIngredient } from '@/lib/recipe-utils'
import { useLanguage } from '@/i18n/LanguageContext'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import type { TranslationKey } from '@/i18n/translations'

function StepTimer({ minutes, stepKey, t }: { minutes: number; stepKey: string; t: (k: TranslationKey) => string }) {
  const total = minutes * 60
  const [left, setLeft] = useState(total)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    setLeft(total)
    setRunning(false)
  }, [stepKey, total])

  useEffect(() => {
    if (!running) return
    intervalRef.current = window.setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          setRunning(false)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [running])

  const pct = total === 0 ? 0 : ((total - left) / total) * 100
  const mm = Math.floor(left / 60)
  const ss = left % 60
  const done = left === 0

  return (
    <div
      className={cn(
        'mt-6 rounded-2xl border p-4 transition-colors',
        done
          ? 'border-earthyGreen/50 bg-earthyGreen/10'
          : 'border-white/10 bg-white/5'
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full',
              done ? 'bg-earthyGreen text-white' : 'bg-ochre/20 text-ochre-light'
            )}
          >
            {done ? <Check className="h-5 w-5" /> : <Timer className="h-5 w-5" />}
          </span>
          <div>
            <div className="text-xs font-medium uppercase tracking-wide text-taupe">
              {t('cook.timerSuggested')}
            </div>
            <div
              className={cn(
                'font-mono text-3xl font-bold tabular-nums',
                done ? 'text-earthyGreen' : 'text-white'
              )}
            >
              {String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!done && (
            <Button
              size="lg"
              onClick={() => setRunning((r) => !r)}
              className={cn(
                'gap-1.5 rounded-full',
                running
                  ? 'bg-white/15 text-white hover:bg-white/25'
                  : 'bg-ochre text-espresso hover:bg-ochre-light'
              )}
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? t('cook.timerPause') : left === total ? t('cook.timerStart') : t('cook.timerResume')}
            </Button>
          )}
          <Button
            size="icon"
            variant="ghost"
            onClick={() => { setLeft(total); setRunning(false) }}
            className="text-taupe hover:bg-white/10 hover:text-white"
            aria-label="Reset timer"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-1000',
            done ? 'bg-earthyGreen' : 'bg-ochre'
          )}
          style={{ width: `${done ? 100 : pct}%` }}
        />
      </div>
      {done && <p className="mt-2 text-sm font-medium text-earthyGreen">{t('cook.timerDone')}</p>}
    </div>
  )
}

export default function CookMode() {
  const { id } = useParams()
  const { language, toggleLanguage, t } = useLanguage()
  const recipe = RECIPES.find((r) => r.id === id)
  const [stepIdx, setStepIdx] = useState(0)
  const [finished, setFinished] = useState(false)
  const [showIngredients, setShowIngredients] = useState(false)
  const [checkedIng, setCheckedIng] = useState<Set<number>>(new Set())

  useEffect(() => {
    let lock: { release: () => Promise<void> } | null = null
    const nav = navigator as Navigator & {
      wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> }
    }
    nav.wakeLock?.request('screen')?.then((l) => (lock = l))?.catch(() => {})
    return () => { lock?.release().catch(() => {}) }
  }, [])

  const stepCount = recipe?.steps.length ?? 0
  const next = useCallback(() => {
    if (stepIdx < stepCount - 1) setStepIdx((i) => i + 1)
    else {
      setFinished(true)
      toast.success(t('cook.finished'), { description: recipe?.title[language] })
    }
  }, [stepIdx, stepCount, t, language, recipe])

  const prev = useCallback(() => setStepIdx((i) => Math.max(0, i - 1)), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        next()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  const progress = useMemo(
    () => (stepCount === 0 ? 0 : ((finished ? stepCount : stepIdx) / stepCount) * 100),
    [stepIdx, stepCount, finished]
  )

  if (!recipe) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-espresso text-white">
        <span className="text-6xl">🍽️</span>
        <p className="mt-4 font-display text-2xl font-bold">{t('cook.recipeNotFound')}</p>
        <Button asChild variant="secondary" className="mt-4">
          <Link to="/recipes">{t('nav.recipes')}</Link>
        </Button>
      </div>
    )
  }

  const step = recipe.steps[stepIdx]

  if (finished) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-deepBrown to-espresso px-6 text-center text-white">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-earthyGreen/20 text-earthyGreen">
          <PartyPopper className="h-10 w-10" />
        </span>
        <h1 className="mt-6 font-display text-4xl font-bold sm:text-5xl">{t('cook.finished')}</h1>
        <p className="mt-3 max-w-md text-taupe">
          {t('cook.finishedBody')} <span className="font-semibold text-white">{recipe.title[language]}</span> {t('cook.finishedBody2')} {recipe.steps.length} {t('cook.finishedBody3')} {recipe.emoji}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="rounded-full bg-terracotta text-white hover:bg-terracotta-dark">
            <Link to="/recipes">{t('cook.cookSomething')}</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-white/20 bg-transparent text-white hover:bg-white/10"
            onClick={() => { setFinished(false); setStepIdx(0); setCheckedIng(new Set()) }}
          >
            <RotateCcw className="mr-1.5 h-4 w-4" /> {t('cook.cookAgain')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-deepBrown to-espresso text-white">
      {/* Top bar */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-terracotta/20 text-2xl">
              {recipe.emoji}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{recipe.title[language]}</p>
              <p className="text-xs text-taupe">
                {t('cook.step')} {stepIdx + 1} {t('cook.stepOf')} {stepCount}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:bg-white/10"
            >
              {language === 'en' ? '🇹🇿 SW' : '🇬🇧 EN'}
            </button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowIngredients(true)}
              className="gap-1.5 text-taupe hover:bg-white/10 hover:text-white"
            >
              <ListChecks className="h-4 w-4" />
              <span className="hidden sm:inline">{t('cook.ingredients')}</span>
            </Button>
            <Link
              to={`/recipe/${recipe.id}`}
              className="rounded-full p-2 text-taupe hover:bg-white/10 hover:text-white"
              aria-label={t('cook.exit')}
            >
              <X className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <div className="h-1 bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-terracotta to-ochre transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step dots */}
      <div className="mx-auto flex max-w-4xl flex-wrap gap-1.5 px-4 pt-6 sm:px-6">
        {recipe.steps.map((_, i) => (
          <button
            key={i}
            onClick={() => setStepIdx(i)}
            aria-label={`${t('cook.step')} ${i + 1}`}
            className={cn(
              'h-2.5 rounded-full transition-all',
              i === stepIdx
                ? 'w-8 bg-terracotta'
                : i < stepIdx
                  ? 'w-2.5 bg-terracotta/50'
                  : 'w-2.5 bg-white/15 hover:bg-white/30'
            )}
          />
        ))}
      </div>

      {/* Current step */}
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-8 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta font-display text-xl font-bold text-white">
            {stepIdx + 1}
          </span>
          {step.timer && (
            <span className="flex items-center gap-1.5 rounded-full bg-ochre/15 px-3 py-1.5 text-sm font-medium text-ochre-light">
              <Timer className="h-4 w-4" /> {t('cook.timerAbout')} {step.timer} {t('cook.timerMin')}
            </span>
          )}
        </div>
        <p className="mt-6 font-display text-2xl font-medium leading-relaxed sm:text-3xl">
          {step.text[language]}
        </p>

        {step.timer && <StepTimer minutes={step.timer} stepKey={`${recipe.id}-${stepIdx}`} t={t} />}

        <div className="mt-auto" />
      </div>

      {/* Bottom controls */}
      <div className="sticky bottom-0 border-t border-white/10 bg-espresso/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4 sm:px-6">
          <Button
            size="lg"
            variant="outline"
            onClick={prev}
            disabled={stepIdx === 0}
            className="gap-1.5 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" /> {t('cook.back')}
          </Button>
          <Button size="lg" onClick={next} className="flex-1 gap-1.5 rounded-full bg-terracotta text-base text-white hover:bg-terracotta-dark">
            {stepIdx === stepCount - 1 ? (
              <>
                {t('cook.finish')} <ChefHat className="h-5 w-5" />
              </>
            ) : (
              <>
                {t('cook.next')} <ChevronRight className="h-5 w-5" />
              </>
            )}
          </Button>
        </div>
        <p className="pb-3 text-center text-[11px] text-taupe">{t('cook.keyboardHint')}</p>
      </div>

      {/* Ingredients drawer */}
      {showIngredients && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60"
          onClick={() => setShowIngredients(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col bg-deepBrown shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="font-display text-lg font-bold text-white">{t('cook.ingredients')}</h2>
              <button
                onClick={() => setShowIngredients(false)}
                className="rounded-full p-1.5 text-taupe hover:bg-white/10 hover:text-white"
                aria-label="Close ingredients"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <p className="mb-3 text-xs text-taupe">{t('cook.ingredientsHint')}</p>
              <ul className="space-y-1">
                {recipe.ingredients.map((ing, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-white/5"
                  >
                    <Checkbox
                      id={`cook-ing-${i}`}
                      checked={checkedIng.has(i)}
                      onCheckedChange={() =>
                        setCheckedIng((c) => {
                          const nextSet = new Set(c)
                          if (nextSet.has(i)) nextSet.delete(i)
                          else nextSet.add(i)
                          return nextSet
                        })
                      }
                      className="border-white/30 data-[state=checked]:bg-terracotta"
                    />
                    <label
                      htmlFor={`cook-ing-${i}`}
                      className={cn(
                        'flex flex-1 cursor-pointer items-baseline justify-between gap-2 text-sm',
                        checkedIng.has(i) && 'text-taupe line-through'
                      )}
                    >
                      <span className="capitalize text-white">{ing.n[language]}</span>
                      <span className="shrink-0 text-right text-xs text-taupe">
                        {formatIngredient(ing.q, ing.u[language])}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
