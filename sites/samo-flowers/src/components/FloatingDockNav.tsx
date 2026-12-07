"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, RotateCcw, Send, ShoppingBag, X } from "lucide-react";
import { BRAND } from "@/data/brand";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, Language, useLanguage } from "@/context/LanguageContext";
import { resolveCartItemDisplay, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useIsClient } from "@/lib/useIsClient";

const LANG_OPTIONS: Language[] = ["ru", "uz", "en"];
const SECTION_IDS = ["runway", "archive", "lab", "protocol", "studios"] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function FloatingDockNav() {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const {
    totalCount,
    subtotal,
    isOpen,
    openCart,
    lastAdded,
    undoLastAdd,
    dismissLastAdded,
  } = useCart();
  const { lockScroll, unlockScroll, scrollToHash, scrollToTop } = useSmoothScroll();

  const mounted = useIsClient();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.max(0, Math.min(1, y / maxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      const probeY = window.innerHeight * 0.36;
      let current: SectionId | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= 120) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [menuOpen, lockScroll, unlockScroll]);

  const navLinks: Array<{ id: SectionId; href: string; label: string }> = [
    { id: "runway", href: "#runway", label: t.nav.runway },
    { id: "archive", href: "#archive", label: t.nav.archive },
    { id: "lab", href: "#lab", label: t.nav.lab },
    { id: "studios", href: "#studios", label: t.nav.studios },
  ];

  const menuLinks: Array<{ id: SectionId; href: string; label: string }> = [
    { id: "runway", href: "#runway", label: t.nav.runway },
    { id: "archive", href: "#archive", label: t.nav.archive },
    { id: "lab", href: "#lab", label: t.nav.lab },
    { id: "protocol", href: "#protocol", label: t.nav.protocol },
    { id: "studios", href: "#studios", label: t.nav.studios },
  ];

  const handleLink = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => {
      scrollToHash(href);
    }, 60);
  };

  const toastDisplay = lastAdded
    ? resolveCartItemDisplay(lastAdded.itemSnapshot, lang)
    : null;

  return (
    <>
      {/* Ultra-Quiet Maison Top Header — Zero Heavy Boxes, Hairline Precision */}
      <header
        className={`fixed top-0 left-0 right-0 z-[55] transition-colors duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/94 backdrop-blur-md"
            : "bg-[#FAF7F2]/88 backdrop-blur-sm"
        } border-b border-[#171314]/[0.08] text-[#171314]`}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8 lg:grid lg:h-16 lg:grid-cols-3 lg:px-12">
          {/* Left: Mobile Menu + Wordmark / Desktop Editorial Nav Links */}
          <div className="flex items-center gap-3 lg:gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-2 py-2 text-[#171314] transition-opacity hover:opacity-60 lg:hidden"
            >
              <Menu className="h-4 w-4 stroke-[1.5]" />
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="whitespace-nowrap font-display text-[15px] font-medium uppercase tracking-[0.12em] text-[#171314] transition-opacity hover:opacity-75 sm:text-lg sm:tracking-[0.18em] lg:hidden"
            >
              {BRAND.name}
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 lg:flex"
            >
              {navLinks.map((lnk) => {
                const active = activeSection === lnk.id;
                return (
                  <button
                    key={lnk.id}
                    type="button"
                    aria-current={active ? "location" : undefined}
                    onClick={() => scrollToHash(lnk.href)}
                    className={`relative py-1 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? "text-[#171314]"
                        : "text-[#665C5E] hover:text-[#171314]"
                    }`}
                  >
                    {lnk.label}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#8C5E3E]" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center (Desktop Only): Poised Centered Maison Wordmark */}
          <div className="hidden justify-center lg:flex">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="whitespace-nowrap font-display text-xl font-medium uppercase tracking-[0.22em] text-[#171314] transition-opacity hover:opacity-75"
            >
              {BRAND.name}
            </a>
          </div>

          {/* Right: Quiet Text Language Switcher + Minimal Bag Trigger */}
          <div className="flex items-center justify-end gap-3 sm:gap-6">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center gap-2 sm:gap-3"
            >
              {LANG_OPTIONS.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                  className={`relative py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    lang === code
                      ? "font-medium text-[#171314]"
                      : "text-[#665C5E]/75 hover:text-[#171314]"
                  }`}
                >
                  {code}
                  {lang === code && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-[#171314]" />
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={openCart}
              aria-label={t.nav.bag}
              className="inline-flex items-center gap-2 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#171314] transition-colors hover:text-[#8C5E3E]"
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
              <span className="hidden md:inline">{t.nav.bag}</span>
              <span
                className={`font-mono text-[10px] tabular-nums ${
                  totalCount > 0 ? "font-semibold text-[#8C5E3E]" : "text-[#665C5E]"
                }`}
              >
                ({totalCount})
              </span>
            </button>
          </div>
        </div>

        {/* Ultra-Fine Reading Hairline */}
        <div className="pointer-events-none h-px w-full overflow-hidden bg-transparent">
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full origin-left bg-[#8C5E3E]/65 transition-transform duration-150"
          />
        </div>
      </header>

      {/* Portaled Overlays: Conditional Mobile Bag Bar (Only When Items Added), Undo Toast, Fullscreen Menu */}
      {mounted &&
        createPortal(
          <>
            {/* Mobile Quiet Bag Strip — Only Visible When Cart Has Items */}
            <AnimatePresence>
              {totalCount > 0 && !isOpen && !menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed bottom-4 left-4 right-4 z-[60] flex justify-center lg:hidden"
                >
                  <button
                    type="button"
                    onClick={openCart}
                    className="flex w-full max-w-sm items-center justify-between bg-[#171314] px-5 py-3.5 text-[#FAF7F2] shadow-[0_14px_36px_rgba(23,19,20,0.28)]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em]">
                      <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5] text-[#B58863]" />
                      {t.nav.bag} · {totalCount}
                    </span>
                    <span className="font-mono text-xs tabular-nums">
                      {formatPrice(subtotal, lang)}
                    </span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Minimal Undo Toast */}
            <AnimatePresence>
              {lastAdded && toastDisplay && !isOpen && (
                <motion.div
                  key={lastAdded.timestamp}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed bottom-20 left-4 right-4 z-[78] mx-auto max-w-md overflow-hidden bg-[#171314] text-[#FAF7F2] shadow-[0_20px_50px_rgba(23,19,20,0.34)] lg:bottom-6 lg:left-1/2 lg:right-auto lg:w-[440px] lg:-translate-x-1/2"
                >
                  <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#B58863]">
                        {t.ui.addedPrefix}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-normal tracking-wide">
                        {toastDisplay.name}
                        {toastDisplay.sizeLabel ? ` · ${toastDisplay.sizeLabel}` : ""}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={undoLastAdd}
                        className="inline-flex items-center gap-1.5 bg-[#FAF7F2]/12 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#171314]"
                      >
                        <RotateCcw className="h-3 w-3" />
                        {t.ui.undoAction}
                      </button>
                      <button
                        type="button"
                        onClick={dismissLastAdded}
                        aria-label={t.ui.dismissAction}
                        className="flex h-7 w-7 items-center justify-center text-[#FAF7F2]/60 transition-colors hover:text-[#FAF7F2]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <motion.div
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: 5.2, ease: "linear" }}
                    className="h-px w-full origin-left bg-[#B58863]"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Fullscreen Editorial Overlay Menu */}
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={t.nav.menu}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  data-lenis-prevent
                  className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#171314] p-6 text-[#FAF7F2] sm:p-10"
                >
                  <div className="flex items-center justify-between pb-4">
                    <span className="font-display text-xl font-medium uppercase tracking-[0.2em]">
                      {BRAND.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => setMenuOpen(false)}
                      aria-label={t.nav.close}
                      className="flex h-10 w-10 items-center justify-center text-[#FAF7F2]/80 transition-colors hover:text-[#FAF7F2]"
                    >
                      <X className="h-5 w-5 stroke-[1.5]" />
                    </button>
                  </div>

                  <nav className="my-auto flex flex-col divide-y divide-[#FAF7F2]/[0.08] py-8">
                    {menuLinks.map((item, idx) => (
                      <motion.button
                        key={item.href}
                        type="button"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.04 * idx, duration: 0.28 }}
                        onClick={() => handleLink(item.href)}
                        className="group flex w-full items-baseline justify-between py-5 text-left"
                      >
                        <span className="font-display text-4xl font-normal tracking-tight text-[#FAF7F2] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#D9B2B2] sm:text-5xl">
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#FAF7F2]/40">
                          0{idx + 1}
                        </span>
                      </motion.button>
                    ))}
                  </nav>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF7F2]/[0.08] pt-6">
                    <div className="flex gap-4">
                      {LANG_OPTIONS.map((code) => (
                        <button
                          key={code}
                          type="button"
                          aria-pressed={lang === code}
                          onClick={() => setLang(code)}
                          className={`pb-0.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                            lang === code
                              ? "border-b border-[#B58863] text-[#FAF7F2]"
                              : "text-[#FAF7F2]/50 hover:text-[#FAF7F2]"
                          }`}
                        >
                          {code}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-5 text-xs">
                      <a
                        href={`tel:${BRAND.studio.phonePrimaryRaw}`}
                        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#FAF7F2]/80 transition-colors hover:text-[#FAF7F2]"
                      >
                        <Phone className="h-3.5 w-3.5 stroke-[1.5]" />
                        {BRAND.studio.phonePrimaryDisplay}
                      </a>
                      <a
                        href={BRAND.telegramMainUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#B58863] transition-colors hover:text-[#FAF7F2]"
                      >
                        <Send className="h-3.5 w-3.5 stroke-[1.5]" />
                        {BRAND.telegramMainHandle}
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </>
  );
}
