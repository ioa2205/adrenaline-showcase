"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Phone, ShoppingBag, Undo2, X } from "lucide-react";
import { BRAND } from "@/data/brand";
import { TRANSLATIONS } from "@/data/translations";
import { CONTENTS_ORDER, ISSUE_COPY, SECTION_PAGES, SectionId } from "@/data/issue";
import { Language, useLanguage } from "@/context/LanguageContext";
import { resolveCartItemDisplay, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useSalonOpen } from "@/lib/tashkent";
import { EASE_PAGE } from "@/components/ui";

const LANGS: Language[] = ["ru", "uz", "en"];
const ALL_SECTIONS: SectionId[] = ["cover", "contents", ...CONTENTS_ORDER];

export function LangSwitch({ tone = "ink", className = "" }: { tone?: "ink" | "paper"; className?: string }) {
  const { lang, setLang } = useLanguage();
  const c = ISSUE_COPY[lang];
  const idle = tone === "paper" ? "text-paper/60 hover:text-paper" : "text-ink-soft hover:text-ink";
  const active = tone === "paper" ? "text-paper" : "text-ink";
  return (
    <div role="group" aria-label={c.masthead.langAria} className={`flex items-center gap-1 ${className}`}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`label px-1.5 py-2 transition-colors ${
            lang === code ? `${active} underline decoration-1 underline-offset-[6px]` : idle
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export function SalonStatus({ className = "" }: { className?: string }) {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang].masthead;
  const open = useSalonOpen();
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} aria-live="polite">
      <span
        aria-hidden="true"
        className={`inline-flex h-1.5 w-1.5 rounded-full ${
          open === null ? "bg-current opacity-30" : open ? "bg-leaf" : "bg-peony"
        }`}
      />
      <span className={open === null ? "invisible" : ""}>{open ? c.openUntil : c.closedOpensAt}</span>
    </span>
  );
}

export function Masthead() {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang];
  const t = TRANSLATIONS[lang];
  const { totalCount, openCart, lastAdded, undoLastAdd, dismissLastAdded, isOpen: cartOpen } = useCart();
  const { scrollToHash, scrollToTop, lockScroll, unlockScroll } = useSmoothScroll();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("cover");
  const barRef = useRef<HTMLDivElement>(null);

  // Reading progress ribbon + current page number.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const probe = window.innerHeight * 0.35;
      let current: SectionId = "cover";
      for (const id of ALL_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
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

  const go = (id: SectionId) => {
    setMenuOpen(false);
    // Wait one frame so the scroll lock is released before scrolling.
    window.requestAnimationFrame(() => scrollToHash(`#${id}`));
  };

  const toast = lastAdded ? resolveCartItemDisplay(lastAdded.itemSnapshot, lang) : null;
  const onDarkPage = activeSection === "stories" || activeSection === "colophon";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          onDarkPage ? "bg-midnight/88 text-paper" : "bg-paper/88 text-ink"
        } backdrop-blur-md`}
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:h-16 lg:px-12">
          <div className="flex min-w-0 items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                scrollToTop();
              }}
              aria-label={`M·A·G Flowers — ${c.masthead.toCover}`}
              className="flex flex-col items-start leading-none"
            >
              <span className="font-display text-[24px] tracking-[0.08em] lg:text-[26px]">M·A·G</span>
              <span className="mt-1 text-[11px] font-semibold tracking-[0.06em] opacity-80 sm:hidden">
                <SalonStatus />
              </span>
            </button>
          </div>

          <nav aria-label={c.masthead.contents} className="hidden items-center gap-6 xl:flex">
            {CONTENTS_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className={`text-[15px] font-medium transition-colors ${
                  activeSection === id
                    ? "underline decoration-1 underline-offset-[7px]"
                    : onDarkPage
                      ? "text-paper/70 hover:text-paper"
                      : "text-ink-soft hover:text-ink"
                }`}
              >
                {c.contents.items[id].title}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <span className={`label hidden sm:inline-flex ${onDarkPage ? "text-paper/80" : "text-ink-soft"}`}>
              <SalonStatus />
            </span>
            <LangSwitch tone={onDarkPage ? "paper" : "ink"} className="hidden sm:flex" />
            <button
              type="button"
              onClick={openCart}
              aria-label={`${c.masthead.bag}: ${totalCount}`}
              className="flex h-11 items-center gap-2 px-2 transition-opacity hover:opacity-70"
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.4]" />
              <span className="label hidden lg:inline">{c.masthead.bag}</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[12px] font-bold tabular ${
                  totalCount > 0 ? "bg-peony text-paper" : onDarkPage ? "bg-paper/15" : "bg-ink/8"
                }`}
              >
                {totalCount}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label={c.masthead.openMenuAria}
              className="flex h-11 items-center gap-2 pl-2 xl:hidden"
            >
              <span className="label hidden sm:inline">{c.masthead.contents}</span>
              <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-2/3 bg-current" />
              </span>
            </button>
          </div>
        </div>

        {/* Reading progress: one hairline that fills as you read the issue */}
        <div className={`h-[2px] w-full ${onDarkPage ? "bg-paper/10" : "bg-ink/8"}`}>
          <div
            ref={barRef}
            className={`h-full w-full origin-left ${onDarkPage ? "bg-satin" : "bg-peony"}`}
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </header>

      {/* Contents menu: a full page that turns in from the right */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={c.masthead.contents}
            initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 0% 100%)" }}
            transition={{ duration: 0.7, ease: EASE_PAGE }}
            data-lenis-prevent
            className="paper-grain fixed inset-0 z-[65] flex flex-col overflow-y-auto bg-paper text-ink"
          >
            <div className="mx-auto flex h-14 w-full max-w-[1440px] shrink-0 items-center justify-between px-4 sm:px-8">
              <span className="font-display text-[24px] tracking-[0.08em]">M·A·G</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={c.masthead.close}
                className="flex h-11 w-11 items-center justify-center"
              >
                <X className="h-5 w-5 stroke-[1.4]" />
              </button>
            </div>
            <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 pt-4 pb-8 sm:px-8">
              <div className="flex items-center justify-between text-ink-soft">
                <span className="label">{c.contents.kicker}</span>
                <span className="label">{c.issue.short}</span>
              </div>
              <ol className="mt-5">
                {CONTENTS_ORDER.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.05, duration: 0.5 }}
                    className="border-t border-ink/10 last:border-b"
                  >
                    <button
                      type="button"
                      onClick={() => go(id)}
                      className="group flex w-full items-baseline gap-4 py-4 text-left"
                    >
                      <span className="folio w-8 shrink-0 text-peony">{SECTION_PAGES[id]}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[30px] leading-[1.05] transition-colors group-hover:text-peony sm:text-[40px]">
                          {c.contents.items[id].title}
                        </span>
                        <span className="mt-1 block text-[15px] text-ink-soft">{c.contents.items[id].dek}</span>
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ol>
              <div className="mt-auto flex flex-col gap-5 pt-8">
                <div className="flex items-center justify-between">
                  <LangSwitch />
                  <span className="label text-ink-soft">
                    <SalonStatus />
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={BRAND.phoneHref}
                    className="label flex h-12 items-center justify-center gap-2 bg-paper-deep text-ink"
                  >
                    <Phone className="h-4 w-4 stroke-[1.4]" />
                    {c.masthead.call}
                  </a>
                  <a
                    href={BRAND.telegramOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label flex h-12 items-center justify-center gap-2 bg-midnight text-paper"
                  >
                    Telegram
                    <ArrowUpRight className="h-4 w-4 stroke-[1.4]" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Added-to-bag toast with undo */}
      <AnimatePresence>
        {lastAdded && toast && !cartOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-1/2 z-[80] flex w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 bg-midnight px-4 py-3 text-paper shadow-[0_20px_50px_-20px_rgba(14,26,46,0.6)]"
          >
            <button type="button" onClick={openCart} className="min-w-0 text-left">
              <span className="label block text-satin">{t.toast.addedLabel}</span>
              <span className="block truncate font-display text-[17px]">{toast.name}</span>
            </button>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={undoLastAdd}
                className="label inline-flex h-10 items-center gap-1.5 px-3 text-paper transition-colors hover:text-satin"
              >
                <Undo2 className="h-3.5 w-3.5" />
                {t.toast.undoBtn}
              </button>
              <button
                type="button"
                onClick={dismissLastAdded}
                aria-label={t.toast.dismissAria}
                className="flex h-10 w-10 items-center justify-center text-paper/60 hover:text-paper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
