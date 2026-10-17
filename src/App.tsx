import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Navbar } from '@/components/Navbar'
import { AfricanDivider } from '@/components/AfricanPatterns'
import Home from '@/pages/Home'
import Catalog from '@/pages/Catalog'
import Pantry from '@/pages/Pantry'
import RecipeDetail from '@/pages/RecipeDetail'
import CookMode from '@/pages/CookMode'
import Favorites from '@/pages/Favorites'
import { useLanguage } from '@/i18n/LanguageContext'

export default function App() {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const isCookMode = /\/recipe\/[^/]+\/cook/.test(pathname)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen">
      {!isCookMode && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Catalog />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="/recipe/:id/cook" element={<CookMode />} />
        <Route path="*" element={<Home />} />
      </Routes>
      {!isCookMode && (
        <footer className="border-t border-border/70 bg-warmCream-dark/50">
          <AfricanDivider className="mb-8" />
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 pb-10 text-center sm:px-6">
            <p className="font-display text-lg font-bold text-espresso">
              {t('footer.name')} | {t('site.name')}
            </p>
            <p className="max-w-md text-sm text-taupe">{t('footer.desc')}</p>
            <p className="mt-2 text-xs text-muted-foreground">{t('footer.rights')}</p>
          </div>
        </footer>
      )}
    </div>
  )
}
