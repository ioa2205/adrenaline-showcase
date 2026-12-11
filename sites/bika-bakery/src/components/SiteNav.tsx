"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { COPY } from "@/data/copy";
import { TRANSLATIONS } from "@/data/translations";
import { Language, useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useIsClient } from "@/lib/useIsClient";

const LANGS: { id: Language; label: string }[] = [
  { id: "ru", label: "Ru" },
  { id: "uz", label: "Uz" },
  { id: "en", label: "En" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="f-display text-[27px] font-[460] tracking-[-0.02em] lg:text-[30px]">Bika</span>{" "}
      <span className="mt-[3px] text-[8px] font-semibold tracking-[0.42em] pl-[0.42em] opacity-80">
        BAKERY
      </span>
    </span>
  );
}

function LangSwitch({ tone }: { tone: "dark" | "light" }) {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center gap-3" role="group" aria-label={COPY[lang].nav.language}>
      {LANGS.map((l) => (
        <button
          key={l.id}
          type="button"
          onClick={() => setLang(l.id)}
          aria-pressed={lang === l.id}
          lang={l.id}
          className={`text-[14px] transition-opacity duration-300 ${
            lang === l.id ? "opacity-100 link-under" : "opacity-55 hover:opacity-100"
          } ${tone === "dark" ? "" : ""}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

export function SiteNav() {
  const { lang } = useLanguage();
  const c = COPY[lang].nav;
  const t = TRANSLATIONS[lang];
  const { totalCount, openCart, lastAdded, undoLastAdd, dismissLastAdded } = useCart();
  const { scrollToHash, scrollToTop, lockScroll, unlockScroll } = useSmoothScroll();
  const mounted = useIsClient();
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [bar, setBar] = useState<string | null>(null);

  // Nav colour follows the section under it.
  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    const check = () => {
      raf = 0;
      const probe = 30;
      const sections = document.querySelectorAll<HTMLElement>("[data-tone]");
      let next: "dark" | "light" = "dark";
      let fill: string | null = null;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          next = s.dataset.tone === "dark" ? "dark" : "light";
          const bg = getComputedStyle(s).backgroundColor;
          fill = bg === "rgba(0, 0, 0, 0)" || bg === "transparent" ? null : bg;
        }
      }
      setTone(next);
      const y = window.scrollY;
      // Past the hero the nav gets a fill in the colour of the section below,
      // so it never sits on top of text when it slides back in.
      setBar(y > window.innerHeight * 0.9 ? fill : null);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > window.innerHeight * 1.2);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, lockScroll, unlockScroll]);

  const go = (hash: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToHash(hash), open ? 380 : 0);
  };

  const links: { hash: string; label: string }[] = [
    { hash: "#collection", label: c.collection },
    { hash: "#vitrine", label: c.vitrine },
    { hash: "#thursday", label: c.thursday },
    { hash: "#celebrations", label: c.celebrations },
    { hash: "#addresses", label: c.addresses },
  ];

  const ink = tone === "dark" ? "text-porcelain" : "text-claret";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${ink} ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 backdrop-blur-md transition-[background-color,opacity] duration-500"
          style={{
            backgroundColor: bar ? `color-mix(in srgb, ${bar} 90%, transparent)` : "transparent",
            opacity: bar ? 1 : 0,
          }}
        />
        <div className="nav-in relative flex h-16 items-center justify-between page-x lg:h-[76px]">
          <button
            type="button"
            onClick={() => scrollToTop()}
            aria-label={c.home}
            className="-ml-1 px-1"
          >
            <Wordmark />
          </button>

          <div className="flex items-center gap-6 lg:gap-9">
            <div className="hidden lg:block">
              <LangSwitch tone={tone} />
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="link-draw text-[15px]"
              aria-haspopup="dialog"
            >
              {c.menu}
            </button>
            <button
              type="button"
              onClick={openCart}
              className="flex items-center gap-2 text-[15px]"
            >
              <span className="link-draw">{c.bag}</span>{" "}
              <span
                className={`flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-1.5 text-[12px] font-semibold tabular transition-colors duration-500 ${
                  tone === "dark" ? "bg-pink text-claret" : "bg-claret text-porcelain"
                }`}
              >
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="menu"
                role="dialog"
                aria-modal="true"
                aria-label={c.menu}
                data-lenis-prevent
                data-tone="dark"
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
                transition={{ duration: 0.75, ease: [0.7, 0, 0.2, 1] }}
                className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-claret text-porcelain"
              >
                <div className="flex h-16 shrink-0 items-center justify-between page-x lg:h-[76px]">
                  <Wordmark />
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="link-draw text-[15px]"
                  >
                    {c.close}
                  </button>
                </div>

                <nav className="flex flex-1 flex-col justify-center py-10 page-x">
                  <ul>
                    {links.map((l, i) => (
                      <li key={l.hash} className="overflow-hidden">
                        <motion.button
                          type="button"
                          onClick={() => go(l.hash)}
                          initial={{ y: "105%" }}
                          animate={{ y: "0%" }}
                          transition={{ delay: 0.28 + i * 0.06, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          className="f-condensed group flex items-baseline gap-4 py-1 text-left text-[clamp(46px,12.5vw,124px)] leading-[0.98] font-[340] text-porcelain transition-colors duration-300 hover:text-pink"
                        >
                          {l.label}
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="grid shrink-0 gap-6 pb-8 page-x sm:grid-cols-2 lg:grid-cols-4 lg:pb-10">
                  <div className="lg:hidden">
                    <LangSwitch tone="dark" />
                  </div>
                  <a href={`tel:${BRAND.phoneRaw}`} className="text-[15px] tabular hover:text-pink">
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={BRAND.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] hover:text-pink"
                  >
                    Telegram {BRAND.telegramOrderDisplay}
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] hover:text-pink"
                  >
                    Instagram {BRAND.instagramHandle}
                  </a>
                  <p className="text-[15px] text-porcelain/70">{COPY[lang].finale.deliveryHours}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <AnimatePresence>
        {lastAdded && (
          <motion.div
            key={lastAdded.timestamp}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed inset-x-3 bottom-3 z-[60] flex items-center gap-4 bg-cocoa py-3 pr-3 pl-4 text-porcelain shadow-[0_18px_50px_-20px_rgba(36,18,14,0.7)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-[440px]"
          >
            <p className="min-w-0 flex-1 truncate text-[14px]">
              <span className="text-pink">{t.toast.addedPrefix}</span>{" "}
              {lastAdded.name}
              {lastAdded.variantLabel ? `, ${lastAdded.variantLabel.toLowerCase()}` : ""}
            </p>
            <button
              type="button"
              onClick={undoLastAdd}
              className="shrink-0 text-[14px] text-porcelain/75 underline-offset-4 hover:text-porcelain hover:underline"
            >
              {t.toast.undo}
            </button>
            <button
              type="button"
              onClick={() => {
                dismissLastAdded();
                openCart();
              }}
              className="h-9 shrink-0 bg-pink px-3 text-[14px] font-medium text-claret transition-colors hover:bg-porcelain"
            >
              {t.toast.openBag}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
