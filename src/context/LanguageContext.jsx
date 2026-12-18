import { createContext, useContext, useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';
import en from '../locales/en';
import ta from '../locales/ta';

const LanguageContext = createContext(null);

const LOCALES = { en, ta };

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(BRAND_CONFIG.defaultLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    const activeLocale = LOCALES[language] || LOCALES.en;
    document.title = activeLocale.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', activeLocale.meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', activeLocale.meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', activeLocale.meta.description);
    }
  }, [language]);

  const t = LOCALES[language] || LOCALES.en;
  const isTamil = language === 'ta';

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        isTamil,
        t,
        brand: BRAND_CONFIG,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
