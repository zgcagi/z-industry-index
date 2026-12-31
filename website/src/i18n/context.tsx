import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'zh' | 'en';

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: <T>(zh: T, en: T) => T;
}

const LangContext = createContext<LangContextValue | undefined>(undefined);

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'zh';
  const params = new URLSearchParams(window.location.search);
  const q = params.get('lang');
  if (q === 'en' || q === 'zh') return q;
  try {
    const saved = window.localStorage.getItem('zii_lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // ignore storage errors in strict privacy browsers
  }
  const nav = (navigator.language || '').toLowerCase();
  return nav.startsWith('zh') ? 'zh' : 'zh'; // Default to Chinese for domestic enterprise launch, instant 1-click switch to EN
}

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('zii_lang', next);
    } catch {
      // ignore
    }
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  const toggleLang = () => setLang(lang === 'zh' ? 'en' : 'zh');
  const t = <T,>(zh: T, en: T): T => (lang === 'zh' ? zh : en);

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
