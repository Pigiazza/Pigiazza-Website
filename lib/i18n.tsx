'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import de from '@/messages/de';
import en from '@/messages/en';
import es from '@/messages/es';
import fr from '@/messages/fr';
import it from '@/messages/it';
import type { Messages } from '@/messages/types';

export const LANGS = [
  { code: 'en', name: 'English' },
  { code: 'it', name: 'Italiano' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
] as const;
export type Lang = (typeof LANGS)[number]['code'];
const isLang = (v: string | null): v is Lang => LANGS.some((l) => l.code === v);
export const LANG_KEY = 'lang';

const dictionaries: Record<Lang, Messages> = { en, it, es, fr, de };

export function resolveLang(stored: string | null, navigatorLang: string): Lang {
  if (isLang(stored)) return stored;
  const base = navigatorLang.toLowerCase().slice(0, 2);
  return isLang(base) ? base : 'en';
}

const I18nContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Messages }>({
  lang: 'en',
  setLang: () => {},
  t: en,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(LANG_KEY);
    } catch {}
    setLangState(resolveLang(stored, navigator.language));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
  }, []);

  return <I18nContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
