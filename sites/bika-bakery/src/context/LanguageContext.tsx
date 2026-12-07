"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "ru" | "uz" | "en";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
}

const STORAGE_KEY = "bika_bakery_lang_v1";

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ru");

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
        if (saved === "ru" || saved === "uz" || saved === "en") {
          setLangState(saved);
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    });
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}

export function formatPrice(amount: number | null, lang: Language): string {
  if (amount === null) {
    if (lang === "ru") return "По запросу";
    if (lang === "uz") return "So‘rov bo‘yicha";
    return "On request";
  }
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  if (lang === "ru") return `${formatted} сум`;
  if (lang === "uz") return `${formatted} so‘m`;
  return `${formatted} UZS`;
}
