"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/data/brand";
import { LANG_COOKIE, META, langPath } from "@/data/meta";
import { DICTS } from "@/data/translations";
import { ScrollTrigger } from "@/lib/motion";
import { holdPosition } from "@/lib/scroll";

// Each language is its own static page (/, /uz, /en), so the first paint is already in the
// visitor's language. Switching swaps the copy in place and moves the URL along with it.
const LangContext = createContext<Lang>("ru");
let setter: ((l: Lang) => void) | null = null;

export function LangProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, set] = useState<Lang>(initial);
  useEffect(() => {
    setter = set;
    return () => {
      setter = null;
    };
  }, []);
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function setLang(l: Lang) {
  // Stay on the same line of the same section while the copy re-flows; the bag is untouched.
  const restore = holdPosition();
  setter?.(l);
  document.documentElement.lang = l;
  document.title = META[l].title;
  document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  window.history.replaceState(window.history.state, "", langPath(l) + window.location.search + window.location.hash);
  // Text lengths change section heights: re-measure pins after the new copy lays out.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      restore();
    }),
  );
}

export function useLang() {
  const lang = useContext(LangContext);
  return { lang, t: DICTS[lang] };
}
