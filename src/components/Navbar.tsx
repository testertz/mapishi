import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { ChefHat, FlaskConical, Heart, Home, LayoutGrid, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useFavorites } from '@/hooks/useFavorites'
import { useLanguage } from '@/i18n/LanguageContext'
import { KangaBorder } from '@/components/AfricanPatterns'
import type { TranslationKey } from '@/i18n/translations'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { favorites } = useFavorites()
  const { language, toggleLanguage, t } = useLanguage()

  const links: { to: string; labelKey: TranslationKey; icon: typeof Home }[] = [
    { to: '/', labelKey: 'nav.home', icon: Home },
    { to: '/recipes', labelKey: 'nav.recipes', icon: LayoutGrid },
    { to: '/pantry', labelKey: 'nav.pantry', icon: FlaskConical },
    { to: '/favorites', labelKey: 'nav.favorites', icon: Heart },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-primary-foreground shadow-warm">
            <ChefHat className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-espresso">
              {t('site.name')}
            </span>
            <span className="text-[10px] font-medium text-taupe">{t('site.tagline')}</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ to, labelKey, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-terracotta/10 text-terracotta'
                    : 'text-taupe hover:bg-secondary hover:text-espresso'
                )
              }
            >
              <Icon className="h-4 w-4" />
              {t(labelKey)}
              {to === '/favorites' && favorites.length > 0 && (
                <span className="ml-0.5 rounded-full bg-terracotta px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                  {favorites.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold transition-colors hover:border-terracotta/40 hover:bg-terracotta/5"
            aria-label="Toggle language"
          >
            <span className={cn('transition-opacity', language === 'en' ? 'opacity-100' : 'opacity-40')}>
              🇬🇧 EN
            </span>
            <span className="text-border">|</span>
            <span className={cn('transition-opacity', language === 'sw' ? 'opacity-100' : 'opacity-40')}>
              🇹🇿 SW
            </span>
          </button>

          <button
            className="rounded-lg p-2 text-muted-foreground hover:bg-secondary md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border/70 bg-background px-4 py-3 md:hidden">
          {links.map(({ to, labelKey, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
                  isActive ? 'bg-terracotta/10 text-terracotta' : 'text-taupe'
                )
              }
            >
              <Icon className="h-4 w-4" />
              {t(labelKey)}
              {to === '/favorites' && favorites.length > 0 && (
                <span className="rounded-full bg-terracotta px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                  {favorites.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      )}
      <KangaBorder />
    </header>
  )
}
