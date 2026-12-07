"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { BRAND, telegramOrderLink } from "@/data/brand";
import { useIsClient } from "@/lib/useIsClient";

const LANGS: Language[] = ["ru", "uz", "en"];

export function LanguageSwitch({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`flex items-center rounded-full p-0.5 ${tone === "light" ? "bg-white/10" : "bg-espresso/[0.07]"}`}
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            className={`h-8 min-w-9 rounded-full px-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
              active
                ? tone === "light"
                  ? "bg-cream text-crimson"
                  : "bg-crimson text-cream"
                : tone === "light"
                  ? "text-cream/70 hover:text-cream"
                  : "text-espresso/60 hover:text-espresso"
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex flex-col items-start leading-none ${className}`}>
      <span className="font-display text-[1.15rem] font-semibold tracking-[-0.04em]">Crumble</span>
      <span className="-mt-0.5 self-end font-script text-[0.95rem] leading-none opacity-80">pastry</span>
    </span>
  );
}

const LINKS = ["index", "box", "tiramisu", "art", "occasions", "order"] as const;

export function Nav() {
  const { t } = useLanguage();
  const { totalCount, openCart } = useCart();
  const { scrollToHash, scrollToTop, lockScroll, unlockScroll } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const isClient = useIsClient();

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [menuOpen, lockScroll, unlockScroll]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    // let the menu release the scroll lock first
    window.setTimeout(() => scrollToHash(id), menuOpen ? 60 : 0);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-crimson"
      >
        {t.nav.skip}
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Crumble"
          className="pointer-events-auto mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 rounded-full bg-cherry/80 pl-5 pr-2 text-cream shadow-[0_10px_40px_-18px_rgba(43,10,14,0.7)] backdrop-blur-md"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            aria-label="Crumble — top"
            className="shrink-0"
          >
            <Wordmark />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={go(id)}
                  className="rounded-full px-3 py-2 text-[13px] text-cream/75 transition-colors hover:bg-white/10 hover:text-cream"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <div className="hidden sm:block">
              <LanguageSwitch />
            </div>
            <button
              type="button"
              onClick={openCart}
              aria-label={`${t.nav.cart}: ${totalCount}`}
              className="relative flex h-10 items-center gap-2 rounded-full bg-cream px-3.5 text-crimson transition-transform active:scale-95"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={2.2} />
              <span className="hidden text-[13px] font-medium sm:inline">{t.nav.cart}</span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={totalCount}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 10, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="grid h-6 min-w-6 place-items-center rounded-full bg-crimson px-1.5 text-[11px] font-semibold text-cream tabular-nums"
                >
                  {totalCount}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={t.nav.menu}
                initial={{ clipPath: "circle(0% at 92% 4%)" }}
                animate={{ clipPath: "circle(150% at 92% 4%)" }}
                exit={{ clipPath: "circle(0% at 92% 4%)" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="velvet fixed inset-0 z-[70] flex flex-col overflow-y-auto px-6 pb-8 pt-5 text-cream"
                data-lenis-prevent
              >
                <div className="flex items-center justify-between">
                  <Wordmark />
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label={t.nav.close}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ul className="mt-10 flex flex-col gap-1">
                  {LINKS.map((id, i) => (
                    <motion.li
                      key={id}
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <a
                        href={`#${id}`}
                        onClick={go(id)}
                        className="flex items-baseline gap-4 py-2 font-display text-[2rem] font-semibold tracking-[-0.04em] sm:text-5xl"
                      >
                        <span className="text-xs font-normal tracking-[0.2em] text-cream/50 tabular-nums">
                          0{i + 1}
                        </span>
                        {t.nav[id]}
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-5 pt-10">
                  <LanguageSwitch />
                  <a
                    href={telegramOrderLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-14 items-center justify-center rounded-full bg-cream text-sm font-semibold text-crimson"
                  >
                    {t.nav.orderTelegram} · @{BRAND.telegramOrderHandle}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
