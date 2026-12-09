"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Lang } from "@/data/brand";
import { BRAND } from "@/data/brand";
import { LANGS, type Dict } from "@/data/translations";
import { gsap } from "@/lib/gsap";
import { EASE, DUR } from "@/lib/motion";
import { lockScroll, scrollState } from "@/lib/scroll";
import { seamSources, sportPolygon, type Vec } from "@/lib/seam";
import { useBag } from "@/state/bag";
import { setLang, useLang } from "@/state/lang";
import { bagTarget, goTo, ui, useUI } from "@/state/ui";
import { Odometer } from "@/components/ui/Odometer";

type Edition = "classic" | "sport";

const pathOf = (pts: Vec[]) => (pts.length > 2 ? `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}Z` : "");

/**
 * The masthead is printed twice: Classic ink and Sport bone. Every frame the Sport print is
 * clipped to whatever Sport cloth lies under the bar, so the seam runs through the nav too.
 */
export function Nav() {
  const { lang, t } = useLang();
  const { count } = useBag();
  const { menu, bag, sheet } = useUI();
  const [edition, setEdition] = useState<Edition | null>(null);
  const nav = useRef<HTMLElement>(null);
  const layerB = useRef<HTMLDivElement>(null);
  const menuOpen = useRef(menu);

  useEffect(() => {
    menuOpen.current = menu;
    if (!menu) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && ui.setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  useEffect(() => {
    const el = nav.current!;
    const b = layerB.current!;
    let lastClip = "";
    let lastEdition: Edition | null = null;
    let hidden = false;
    let solid = false;
    const tick = () => {
      const h = el.offsetHeight;
      const W = window.innerWidth;
      let d = "";
      let mid: Edition | null = null;
      const midY = window.innerHeight * 0.5;
      for (const s of seamSources.all()) {
        const r = s.el.getBoundingClientRect();
        const g = s.get();
        if (r.top <= midY && r.bottom > midY) mid = g === "sport" ? "sport" : "classic";
        if (menuOpen.current || r.bottom <= 0 || r.top >= h) continue;
        if (g === "classic") continue;
        if (g === "sport") {
          const x0 = Math.max(0, r.left);
          const x1 = Math.min(W, r.right);
          const y0 = Math.max(0, r.top);
          const y1 = Math.min(h, r.bottom);
          d += pathOf([
            { x: x0, y: y0 },
            { x: x1, y: y0 },
            { x: x1, y: y1 },
            { x: x0, y: y1 },
          ]);
        } else {
          const poly = sportPolygon(g, r.width, r.height).map((p) => ({ x: p.x + r.left, y: p.y + r.top }));
          d += pathOf(poly);
        }
      }
      const clip = d ? `path("${d}")` : "inset(0 0 100% 0)";
      if (clip !== lastClip) {
        b.style.clipPath = clip;
        lastClip = clip;
      }
      if (mid !== lastEdition) {
        lastEdition = mid;
        setEdition(mid);
      }
      // Transparent over the cover while it is pinned; tonal from the moment the cover starts to
      // scroll away, so its headline never slides under bare nav type. Hides while reading down.
      const coverPin = document.querySelector("#top > .hero-pin");
      const past = coverPin ? coverPin.getBoundingClientRect().top < -1 : true;
      if (past !== solid) {
        solid = past;
        el.toggleAttribute("data-solid", past);
      }
      const v = scrollState.v;
      const nextHidden = menuOpen.current ? false : past && scrollState.y > 400 ? (v > 160 ? true : v < -160 ? false : hidden) : false;
      if (nextHidden !== hidden) {
        hidden = nextHidden;
        el.toggleAttribute("data-hidden", hidden);
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  const overlayOpen = bag || sheet != null;

  return (
    <>
      <header ref={nav} className="nav fixed inset-x-0 top-0 z-50" inert={overlayOpen || undefined}>
        <Bar t={t} lang={lang} count={count} edition={edition} menu={menu} live theme="classic" />
        <div ref={layerB} className="pointer-events-none absolute inset-0" aria-hidden="true" inert style={{ clipPath: "inset(0 0 100% 0)" }}>
          <Bar t={t} lang={lang} count={count} edition={edition} menu={menu} theme="sport" />
        </div>
      </header>
      <AnimatePresence>{menu && <Menu t={t} lang={lang} edition={edition} />}</AnimatePresence>
    </>
  );
}

function Bar({
  t,
  lang,
  count,
  edition,
  menu,
  live = false,
  theme,
}: {
  t: Dict;
  lang: Lang;
  count: number;
  edition: Edition | null;
  menu: boolean;
  live?: boolean;
  theme: Edition;
}) {
  const bagRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!live) return;
    bagTarget.el = bagRef.current;
    return () => {
      bagTarget.el = null;
    };
  }, [live]);

  const go = (id: string, th: Edition) => (e: MouseEvent) => {
    e.preventDefault();
    ui.setMenu(false);
    goTo(id, th);
  };
  const tab = live ? undefined : -1;

  return (
    <div data-theme={theme} className="nav-bar k-grid h-[var(--nav-h)] items-center">
      <a href="#top" onClick={go("top", "classic")} tabIndex={tab} aria-label={t.nav.home} className="wordmark col-span-2 justify-self-start lg:col-span-3">
        KINGSMAN
      </a>

      <nav aria-label="Editions" className="hidden items-baseline justify-center gap-10 lg:col-span-4 lg:col-start-5 lg:flex">
        <a href="#classic" onClick={go("classic", "classic")} tabIndex={tab} aria-current={edition === "classic" ? "true" : undefined} className="stitch-link f-serif text-[17px] leading-none">
          {t.nav.classic}
        </a>
        <span aria-hidden="true" className="seam-tick" />
        <a href="#sport" onClick={go("sport", "sport")} tabIndex={tab} aria-current={edition === "sport" ? "true" : undefined} className="stitch-link f-cond text-[19px] leading-none">
          {t.nav.sport}
        </a>
      </nav>

      <div className="col-span-2 flex items-center justify-end gap-6 lg:col-span-4 lg:gap-8">
        <a href="#stores" onClick={go("stores", "classic")} tabIndex={tab} className="stitch-link t-micro hidden lg:inline-flex">
          {t.nav.stores}
        </a>
        <div role="group" aria-label={t.nav.language} className="hidden items-center gap-3 lg:flex">
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              tabIndex={tab}
              onClick={() => setLang(l)}
              aria-pressed={l === lang}
              lang={l}
              className="lang-btn t-micro"
            >
              {l}
            </button>
          ))}
        </div>
        <button
          ref={bagRef}
          data-bag-btn
          type="button"
          tabIndex={tab}
          onClick={() => ui.openBag()}
          className="t-micro flex items-baseline gap-2"
          aria-label={`${t.nav.bag}${count ? `, ${t.bag.items(count)}` : ""}`}
        >
          <span>{t.nav.bag}</span>
          <Odometer value={count} className="tnum text-[var(--accent-ink)]" />
        </button>
        <button
          type="button"
          tabIndex={tab}
          onClick={() => ui.setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="menu"
          className="t-micro lg:hidden"
        >
          {menu ? t.nav.close : t.nav.menu}
        </button>
      </div>
    </div>
  );
}

function Menu({ t, lang, edition }: { t: Dict; lang: Lang; edition: Edition | null }) {
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    first.current?.focus({ preventScroll: true });
  }, []);
  const go = (id: string, th: Edition) => (e: MouseEvent) => {
    e.preventDefault();
    ui.setMenu(false);
    goTo(id, th);
  };
  const item = (i: number) => ({
    initial: { y: "105%" },
    animate: { y: "0%" },
    exit: { y: "-105%" },
    transition: { duration: DUR.ui * 1.6, ease: EASE.cloth, delay: 0.06 * i },
  });
  return (
    <motion.div
      id="menu"
      data-theme="classic"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menu}
      className="surface fixed inset-0 z-40 flex flex-col pt-[var(--nav-h)] lg:hidden"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: DUR.ui * 1.4, ease: EASE.snap }}
    >
      <nav className="k-pad hair-t flex flex-1 flex-col justify-center gap-2 pb-12">
        <span className="mask">
          <motion.a ref={first} {...item(0)} href="#classic" onClick={go("classic", "classic")} aria-current={edition === "classic" ? "true" : undefined} className="f-serif t-h1 optical-l block">
            {t.nav.classic}
          </motion.a>
        </span>
        <span className="mask">
          <motion.a {...item(1)} href="#sport" onClick={go("sport", "sport")} aria-current={edition === "sport" ? "true" : undefined} className="f-cond t-h1 block text-[var(--color-ink)]">
            {t.nav.sport}
          </motion.a>
        </span>
        <span className="mask mt-6">
          <motion.a {...item(2)} href="#stores" onClick={go("stores", "classic")} className="f-serif t-h2 block">
            {t.nav.stores}
          </motion.a>
        </span>
      </nav>
      <motion.div
        className="k-pad hair-t flex items-end justify-between gap-6 py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.3, duration: DUR.ui } }}
        exit={{ opacity: 0, transition: { duration: DUR.micro } }}
      >
        <div className="flex flex-col gap-1">
          <a href={`https://t.me/${BRAND.telegram.manager}`} target="_blank" rel="noopener" className="stitch-link t-small">
            {t.nav.orderTg}
          </a>
          <a href={`tel:${BRAND.phones.main.tel}`} className="tnum t-small text-[var(--fg-2)]">
            {BRAND.phones.main.display}
          </a>
        </div>
        <div role="group" aria-label={t.nav.language} className="flex gap-4">
          {LANGS.map((l) => (
            <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={l === lang} lang={l} className="lang-btn t-micro py-2">
              {l}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
