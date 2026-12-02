import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from './en.js';
import fr from './fr.js';
import ar from './ar.js';

const DICTS = { en, fr, ar };
export const LANGS = ['en', 'fr', 'ar'];
const KEY = 'yed-lang';

function detectLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* ignore */ }
  const nav = (navigator.language || 'en').toLowerCase();
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('ar')) return 'ar';
  return 'en';
}

// The Arabic font is only downloaded when the visitor actually picks Arabic.
function loadArabicFont() {
  if (document.getElementById('font-ar')) return;
  const link = document.createElement('link');
  link.id = 'font-ar';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap';
  document.head.appendChild(link);
}

const LanguageContext = createContext({ lang: 'en', t: en, setLang: () => {} });
export const useLang = () => useContext(LanguageContext);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLang);

  // Keep <html lang dir>, tab title and meta description in sync with the language.
  useEffect(() => {
    const { title, description } = DICTS[lang].meta;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (lang === 'ar') loadArabicFont();
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [lang]);

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return;
    setLangState(next);
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
  }, []);

  const value = useMemo(() => ({ lang, t: DICTS[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
