"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Check,
  Menu,
  Phone,
  RotateCcw,
  Send,
  ShoppingBag,
  X,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import { formatUZS, type Language } from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { CelestialSeal, SplendoroWordmark } from "./CelestialMotifs";

const LANG_OPTIONS: Language[] = ["ru", "uz", "en"];

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const {
    totalCount,
    subtotal,
    openBag,
    isOpen: bagOpen,
    lastAdded,
    undoLastAdd,
  } = useCart();
  const { lockScroll, unlockScroll, scrollToHash } = useSmoothScroll();

  const [mounted, setMounted] = useState(false);
  const [overDarkHero, setOverDarkHero] = useState(true);
  const [showBottomBar, setShowBottomBar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const darkThreshold = Math.max(400, window.innerHeight * 0.72);
      setOverDarkHero(y < darkThreshold);
      setShowBottomBar(y > 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [mobileMenuOpen, lockScroll, unlockScroll]);

  const navLinks = [
    { href: "#collection", label: t.nav.collection },
    { href: "#gift-sets", label: t.nav.giftSets },
    { href: "#ritual", label: t.nav.ritual },
    { href: "#story", label: t.nav.story },
    { href: "#corporate", label: t.nav.corporate },
  ];

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.setTimeout(() => {
      scrollToHash(href);
    }, 120);
  };

  const portalOverlays = mounted
    ? createPortal(
        <>
          {/* Mobile Full-Screen Luxury Menu (Portaled to body -> ALWAYS centered in active viewport) */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                data-lenis-prevent
                role="dialog"
                aria-modal="true"
                aria-label={t.nav.openMenu}
                initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="paper-grain fixed inset-0 z-[75] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[#120E0C] px-6 py-6 text-[#F5EFE4] lg:hidden"
              >
                <div className="relative z-10 flex items-center justify-between border-b border-[#C5A059]/20 pb-4">
                  <SplendoroWordmark light className="text-lg" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F5EFE4]/12 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F5EFE4] cursor-pointer"
                  >
                    <span>{t.nav.closeMenu}</span>
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center gap-4 py-6 text-center">
                  <CelestialSeal
                    light
                    className="mb-1 h-20 w-20 opacity-90 animate-celestial-slow"
                  />
                  {navLinks.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleMobileNavClick(e, link.href)}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.06 * idx + 0.08,
                        duration: 0.42,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="font-editorial text-3xl font-normal tracking-[0.04em] text-[#F5EFE4] transition-colors hover:text-[#D6B572] py-0.5"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>

                <div className="relative z-10 space-y-4 border-t border-[#C5A059]/20 pt-5 pb-[env(safe-area-inset-bottom)]">
                  <div className="flex items-center justify-center gap-2">
                    {LANG_OPTIONS.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.18em] transition-all cursor-pointer ${
                          lang === code
                            ? "bg-[#D6B572] text-[#120E0C] font-semibold"
                            : "bg-[#F5EFE4]/12 text-[#F5EFE4]/75"
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <a
                      href={BRAND.phoneHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F5EFE4]/10 py-3 uppercase tracking-[0.12em] text-[#F5EFE4]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#D6B572]" />
                      <span className="price-figure text-[11px]">
                        {BRAND.phoneDisplay}
                      </span>
                    </a>
                    <a
                      href={BRAND.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#D6B572] py-3 uppercase tracking-[0.12em] text-[#120E0C] font-semibold"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>@{BRAND.telegramHandle}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Real-Undo Added Toast (Portaled above mobile bottom bar) */}
          <AnimatePresence>
            {lastAdded && !bagOpen && !mobileMenuOpen && (
              <motion.div
                key={lastAdded.ts}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed left-1/2 z-[65] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 ${
                  totalCount > 0 && showBottomBar
                    ? "bottom-[82px] md:bottom-6"
                    : "bottom-5 md:bottom-6"
                }`}
              >
                <div className="flex items-center justify-between gap-3 rounded-full bg-[#161210]/96 px-4 py-2.5 text-[#F5EFE4] shadow-[0_20px_50px_rgba(0,0,0,0.42)] ring-1 ring-[#D6B572]/35 backdrop-blur-md">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D6B572]/20 text-[#D6B572]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#F5EFE4]">
                        {lastAdded.label[lang]}
                      </p>
                      <p className="text-[10px] text-[#F5EFE4]/65">
                        {t.ui.addedToOrder}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={undoLastAdd}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#D6B572] px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#120E0C] transition-colors hover:bg-[#FAF7F0] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{t.ui.undoAction}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Sticky Bottom Bag Bar (Portaled) */}
          <AnimatePresence>
            {totalCount > 0 && showBottomBar && !bagOpen && !mobileMenuOpen && (
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 80, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-x-4 bottom-4 z-[60] md:hidden pb-[env(safe-area-inset-bottom)]"
              >
                <button
                  type="button"
                  onClick={openBag}
                  className="flex w-full items-center justify-between rounded-full bg-[#120E0C]/96 px-5 py-3.5 text-[#F5EFE4] shadow-[0_18px_40px_rgba(18,14,12,0.48)] ring-1 ring-[#C5A059]/35 backdrop-blur-md cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 text-xs">
                    <motion.span
                      key={totalCount}
                      initial={{ scale: 1.35 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.25 }}
                      className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#D6B572] px-1.5 text-[11px] font-semibold text-[#120E0C] price-figure"
                    >
                      {totalCount}
                    </motion.span>
                    <span className="price-figure text-xs">
                      {formatUZS(subtotal)}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D6B572]">
                    {t.nav.openBag} →
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </>,
        document.body
      )
    : null;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 isolate transition-all duration-500 ${
          overDarkHero
            ? "bg-gradient-to-b from-[#120E0C]/90 via-[#120E0C]/45 to-transparent py-3.5 md:py-5"
            : "bg-[#FAF7F0]/95 backdrop-blur-md py-3 shadow-[0_10px_36px_-10px_rgba(28,25,23,0.08)]"
        }`}
      >
        {/* Ultra-fine antique-gold scroll progress bar */}
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-[#9E7B3B] via-[#D6B572] to-[#9E7B3B]"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 sm:px-6 lg:px-10">
          {/* Left: Mobile Menu Button + Desktop Nav */}
          <div className="flex items-center gap-5 lg:w-5/12">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`inline-flex h-9 w-9 sm:h-auto sm:w-auto items-center justify-center sm:gap-2 rounded-full text-xs uppercase tracking-[0.2em] transition-colors lg:hidden cursor-pointer ${
                overDarkHero
                  ? "bg-[#F5EFE4]/10 text-[#F5EFE4] hover:text-[#D6B572] sm:bg-transparent"
                  : "bg-[#EAE1CF]/70 text-[#1C1917] hover:text-[#9E7B3B] sm:bg-transparent"
              }`}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-4 w-4 stroke-[1.7]" />
              <span className="hidden sm:inline">{t.nav.openMenu}</span>
            </button>

            <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
              {navLinks.slice(0, 3).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    overDarkHero
                      ? "text-[#F5EFE4]/85 hover:text-[#D6B572]"
                      : "text-[#1C1917]/80 hover:text-[#9E7B3B]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Wordmark */}
          <a
            href="#top"
            className="flex shrink-0 items-center justify-center transition-opacity hover:opacity-80"
          >
            <SplendoroWordmark
              light={overDarkHero}
              className="text-[15px] sm:text-xl md:text-2xl"
            />
          </a>

          {/* Right: Remaining Nav + Language + Bag */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-3.5 lg:w-5/12">
            <nav className="hidden items-center gap-5 xl:gap-6 lg:flex mr-1">
              {navLinks.slice(3).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-[11px] font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    overDarkHero
                      ? "text-[#F5EFE4]/85 hover:text-[#D6B572]"
                      : "text-[#1C1917]/80 hover:text-[#9E7B3B]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Compact Responsive Language Pill */}
            <div
              className={`inline-flex items-center rounded-full p-0.5 backdrop-blur-sm transition-colors ${
                overDarkHero ? "bg-[#F5EFE4]/12" : "bg-[#EAE1CF]/80"
              }`}
              role="group"
              aria-label="Language switcher"
            >
              {LANG_OPTIONS.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`rounded-full px-1.5 sm:px-2 py-1 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-all cursor-pointer ${
                      active
                        ? overDarkHero
                          ? "bg-[#D6B572] text-[#120E0C] font-semibold"
                          : "bg-[#1C1917] text-[#F5EFE4] shadow-xs"
                        : overDarkHero
                          ? "text-[#F5EFE4]/75 hover:text-[#F5EFE4]"
                          : "text-[#665E56] hover:text-[#1C1917]"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            {/* Bag Trigger with Spring Counter Pop */}
            <button
              type="button"
              onClick={openBag}
              className={`group relative inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-all cursor-pointer ${
                overDarkHero
                  ? "bg-[#F5EFE4]/12 text-[#F5EFE4] hover:bg-[#D6B572] hover:text-[#120E0C]"
                  : "bg-[#EAE1CF]/85 text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F5EFE4]"
              }`}
              aria-label={t.nav.openBag}
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.6]" />
              <span className="hidden sm:inline">{t.nav.bag}</span>
              <motion.span
                key={totalCount}
                initial={{ scale: 1.35 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.22 }}
                className={`inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] price-figure transition-colors ${
                  totalCount > 0
                    ? "bg-[#D6B572] text-[#120E0C] font-semibold"
                    : overDarkHero
                      ? "bg-[#F5EFE4]/18 text-[#F5EFE4] group-hover:bg-[#120E0C]/20 group-hover:text-[#120E0C]"
                      : "bg-[#1C1917]/10 text-[#1C1917] group-hover:bg-[#F5EFE4]/20 group-hover:text-[#F5EFE4]"
                }`}
              >
                {totalCount}
              </motion.span>
            </button>
          </div>
        </div>
      </header>

      {portalOverlays}
    </>
  );
}
