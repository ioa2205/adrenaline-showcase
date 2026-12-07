"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "@/data/catalog";
import { TRANSLATIONS, type TranslationBundle } from "@/data/translations";

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "splendoro_lang_v1";

function isValidLang(value: string | null): value is Language {
  return value === "ru" || value === "uz" || value === "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ru");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get("lang");
      if (isValidLang(queryLang)) {
        setLangState(queryLang);
        window.localStorage.setItem(STORAGE_KEY, queryLang);
        document.documentElement.lang = queryLang;
        return;
      }

      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLang(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors in restricted webviews
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
