import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#FFFBF5',
              border: '1px solid #C1440E30',
              color: '#2C1A0E',
            },
          }}
        />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
