"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CakeSlice,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { Language, useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { TRANSLATIONS } from "@/data/translations";
import { BRAND } from "@/data/brand";

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: "ru", label: "RU" },
  { code: "uz", label: "UZ" },
  { code: "en", label: "EN" },
];

const SECTION_IDS = ["vitrine", "menu", "atelier", "story", "locations"] as const;

export function AtelierNav() {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const {
    totalCount,
    openCart,
    lastAdded,
    undoLastAdd,
    dismissLastAdded,
  } = useCart();
  const { scrollToHash, scrollToTop } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      setShowMobileDock(y > 180);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${id}`);
          }
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const navLinks = [
    { href: "#vitrine", label: t.nav.vitrine },
    { href: "#menu", label: t.nav.menu },
    { href: "#atelier", label: t.nav.atelier },
    { href: "#story", label: t.nav.story },
    { href: "#locations", label: t.nav.locations },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FBF7F4]/94 shadow-[0_1px_0_rgba(110,24,43,0.1)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:h-[72px] lg:px-12">
          {/* Signature Brushstroke Monogram + Wordmark */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={BRAND.displayName}
            className="group flex shrink-0 items-center gap-2.5 text-left"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#F6E5E8] transition-transform duration-300 group-hover:scale-105">
              <span
                aria-hidden="true"
                className="absolute inset-x-1 top-3.5 h-2.5 -rotate-6 rounded-full bg-[#E87EA1]/70"
              />
              <span className="relative font-display text-lg font-semibold italic leading-none text-[#231412]">
                B
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-semibold tracking-tight text-[#231412] sm:text-lg">
                Bika
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#6E182B]">
                BAKERY
              </span>
            </span>
          </button>

          {/* Tablet + Desktop Section Anchors (>= 768px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToHash(item.href)}
                  className={`relative py-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors lg:text-[11px] ${
                    isActive
                      ? "font-semibold text-[#6E182B]"
                      : "text-[#6F5A57] hover:text-[#6E182B]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#E87EA1]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Language Switcher + Bag Button */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center bg-[#F4ECE6] p-1"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLang(opt.code)}
                    className={`px-2 py-1 font-mono text-[10px] tracking-[0.12em] transition-colors sm:px-2.5 ${
                      active
                        ? "bg-[#6E182B] font-semibold text-[#FBF7F4]"
                        : "text-[#6F5A57] hover:text-[#211514]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={openCart}
              className="inline-flex h-9 items-center gap-2 bg-[#6E182B] px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FBF7F4] transition-colors hover:bg-[#541120] sm:px-4"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{t.nav.bag}</span>
              <span className="inline-flex min-w-[18px] items-center justify-center bg-[#F6E5E8] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#6E182B]">
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile-Only Floating Dock (< 768px, fades in after leaving Hero) */}
      <AnimatePresence>
        {showMobileDock && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-3.5 z-40 flex justify-center px-4 md:hidden"
          >
            <nav
              aria-label="Quick mobile navigation"
              className="pointer-events-auto flex items-center gap-1 bg-[#231412]/94 px-2 py-1.5 text-[#FBF7F4] shadow-xl backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => scrollToHash("#vitrine")}
                className="flex items-center gap-1.5 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FBF7F4]/90 transition-colors hover:bg-white/10"
              >
                <CakeSlice className="h-3.5 w-3.5 text-[#E87EA1]" />
                <span>{t.nav.vitrine}</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToHash("#menu")}
                className="flex items-center gap-1.5 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FBF7F4]/90 transition-colors hover:bg-white/10"
              >
                <UtensilsCrossed className="h-3.5 w-3.5 text-[#E87EA1]" />
                <span>{t.nav.menuShort}</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToHash("#atelier")}
                className="flex items-center gap-1.5 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#FBF7F4]/90 transition-colors hover:bg-white/10"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E87EA1]" />
                <span>{t.nav.atelierShort}</span>
              </button>
              <button
                type="button"
                onClick={openCart}
                className="flex items-center gap-1.5 bg-[#E87EA1] px-2.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#231412] transition-colors hover:bg-[#F6E5E8]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="tabular-nums">{totalCount}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Non-intrusive Add-to-Bag Undo Toast */}
      <AnimatePresence>
        {lastAdded && (
          <motion.div
            key={lastAdded.timestamp}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 right-4 left-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 bg-[#231412] px-4 py-3 text-[#FBF7F4] shadow-2xl md:left-auto md:right-8 md:bottom-6"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E87EA1]">
                {t.toast.addedPrefix}
              </p>
              <p className="truncate text-xs font-medium text-[#FBF7F4]">
                {lastAdded.name}
                {lastAdded.variantLabel ? ` · ${lastAdded.variantLabel}` : ""}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={undoLastAdd}
                className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#FBF7F4] transition-colors hover:bg-white/20"
              >
                <RotateCcw className="h-3 w-3" />
                {t.toast.undo}
              </button>
              <button
                type="button"
                onClick={openCart}
                className="bg-[#E87EA1] px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#231412] transition-colors hover:bg-[#F6E5E8]"
              >
                {t.toast.openBag}
              </button>
              <button
                type="button"
                onClick={dismissLastAdded}
                aria-label={t.nav.close}
                className="p-1 text-[#C9B5B0] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
