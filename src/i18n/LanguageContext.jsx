import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'visalpov_lang';

const LanguageContext = createContext({
  lang: 'en',
  isKm: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'km' ? 'km' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors in private browsing
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'km' : 'en'));

  return (
    <LanguageContext.Provider value={{ lang, isKm: lang === 'km', setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext);
}
