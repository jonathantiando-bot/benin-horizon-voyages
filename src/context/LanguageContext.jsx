import { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { translations } from '../data/translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('benin_horizon_lang')
      return saved === 'en' ? 'en' : 'fr'
    } catch {
      return 'fr'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('benin_horizon_lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const value = useMemo(() => {
    const t = translations[lang]
    const pick = (val) => {
      if (val && typeof val === 'object' && ('fr' in val || 'en' in val)) {
        return val[lang] ?? val.fr ?? val.en
      }
      return val
    }
    const toggleLang = () => setLang((prev) => (prev === 'fr' ? 'en' : 'fr'))
    return { lang, setLang, toggleLang, t, pick }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
