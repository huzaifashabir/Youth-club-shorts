import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import translations from '../data/translations.js';
import { siteConfig } from '../data/siteConfig.js';

const LanguageContext = createContext(null);
const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('yc-lang') === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.dataset.urHead = siteConfig.urduHeadingFont;
    try {
      localStorage.setItem('yc-lang', lang);
    } catch {
      /* storage unavailable: ignore */
    }
  }, [lang]);

  const t = useCallback(
    (key, vars) => {
      let val = get(translations[lang], key);
      if (val === undefined) val = get(translations.en, key);
      if (val === undefined) return key;
      if (vars && typeof val === 'string') Object.entries(vars).forEach(([k, v]) => { val = val.replace(`{${k}}`, v); });
      return val;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, isRtl: lang === 'ur' }), [lang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
