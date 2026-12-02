import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { viUi } from './translations';
import { viClub } from './data/clubTranslations';

export type Language = 'en' | 'vi';

const vietnamese = { ...viUi, ...viClub };
const storageKey = 'silver-harmony-language';

export type MessageKey = keyof typeof vietnamese;
type Translate = (key: MessageKey, values?: Record<string, string | number>) => string;

export function translate(language: Language, key: MessageKey, values?: Record<string, string | number>) {
  const text = language === 'vi' ? vietnamese[key] : key;
  return values ? text.replace(/\{(\w+)\}/g, (token, name: string) => String(values[name] ?? token)) : text;
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translate;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === 'vi' ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (key, values) => translate(language, key, values),
  }), [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = value.t('Silver Harmony | Community Club in Hanoi');
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The selector still works when browser storage is unavailable.
    }
  }, [language, value]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('LanguageProvider is required');
  return context;
}

export function formatClubTime(time: string, language: Language) {
  if (language === 'en') return time;

  return time.replace(/(\d{1,2}):(\d{2}) (AM|PM)/g, (_, hours: string, minutes: string, period: string) => {
    const hour = Number(hours) % 12 + (period === 'PM' ? 12 : 0);
    return `${String(hour).padStart(2, '0')}:${minutes}`;
  });
}
