"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/data/catalog";
import { TRANSLATIONS, type Dict } from "@/data/translations";

export type Language = Lang;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dict;
}

const STORAGE_KEY = "crumble_lang_v1";

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ru");

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "ru" || saved === "uz" || saved === "en") setLangState(saved);
      } catch {
        // storage unavailable (private mode) — keep the default
      }
    });
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: TRANSLATIONS[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export function formatNumber(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatPrice(amount: number | null, lang: Language): string {
  if (amount === null) return TRANSLATIONS[lang].common.onRequest;
  const n = formatNumber(amount);
  if (lang === "ru") return `${n} сум`;
  if (lang === "uz") return `${n} so‘m`;
  return `${n} UZS`;
}
