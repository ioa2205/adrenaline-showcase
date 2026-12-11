"use client";

import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Lang } from "@/data/brand";
import { BRAND } from "@/data/brand";
import { LANGS, type Dict } from "@/data/translations";
import { DUR, EASE, gsap, prefersReducedMotion } from "@/lib/motion";
import { lockScroll, scrollState } from "@/lib/scroll";
import { pathOf, seamSources } from "@/lib/seam";
import { useBag } from "@/state/bag";
import { setLang, useLang } from "@/state/lang";
import { bagTarget, goTo, ui, useUI } from "@/state/ui";
import { Odometer } from "@/components/ui/Odometer";

type Edition = "classic" | "sport";
type Key = "classic" | "sport" | "stores" | null;

const ITEMS: { key: Exclude<Key, null>; theme: Edition }[] = [
  { key: "classic", theme: "classic" },
  { key: "sport", theme: "sport" },
  { key: "stores", theme: "classic" },
];
const SECTION_TO_KEY: Record<string, Key> = { top: null, classic: "classic", rail: "classic", shoes: "classic", cut: null, sport: "sport", stores: "stores", footer: null };

/**
 * The masthead is printed twice, Classic ink and Sport bone. Every frame the Sport print is
 * clipped to whatever Sport cloth lies under the bar, so the seam runs through the nav too.
 */
export function Nav() {
  const { lang, t } = useLang();
  const { count } = useBag();
  const { menu, bag, sheet } = useUI();
  const [active, setActive] = useState<Key>(null);
  const nav = useRef<HTMLElement>(null);
  const layerB = useRef<HTMLDivElement>(null);
  const menuOpen = useRef(menu);

  useEffect(() => {
    menuOpen.current = menu;
    nav.current?.toggleAttribute("data-menu", menu);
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
    let lastKey: Key | undefined;
    let hidden = false;
    let solid: boolean | null = false;
    let lastY = -1;
    let settle = 0;
    let lastProgress = "";
    let h = el.offsetHeight;
    const ro = new ResizeObserver(() => (h = el.offsetHeight));
    ro.observe(el);
    const tick = () => {
      // The seam under the bar only moves with the scroll, or with the cloth while the cover is
      // under it; otherwise skip the reads entirely (they force style work every frame).
      const y = window.scrollY;
      const W = window.innerWidth;
      const overCover = y < window.innerHeight * 1.2;
      // scenes ease toward the scroll for a moment after it stops (the tear), so keep reading ~0.8 s
      if (y !== lastY) settle = 48;
      if (settle > 0 || overCover || menuOpen.current) {
        settle--;
        lastY = y;
        scan(W);
      }
      const v = scrollState.v;
      const next = menuOpen.current ? false : solid && scrollState.y > 300 ? (v > 140 ? true : v < -140 ? false : hidden) : false;
      if (next !== hidden) {
        hidden = next;
        el.toggleAttribute("data-hidden", hidden);
      }
      const doc = document.documentElement;
      const progress = (scrollState.y / Math.max(1, doc.scrollHeight - window.innerHeight)).toFixed(4);
      if (progress !== lastProgress) {
        lastProgress = progress;
        el.style.setProperty("--progress", progress);
      }
    };
    const scan = (W: number) => {
      let d = "";
      let key: Key = null;
      const probe = window.innerHeight * 0.42;
      for (const s of seamSources.all()) {
        const r = s.el.getBoundingClientRect();
        if (r.bottom <= 0 || r.top >= h || menuOpen.current) continue;
        const g = s.get();
        if (g === "classic") continue;
        if (g === "sport") {
          d += pathOf([
            { x: Math.max(0, r.left), y: Math.max(0, r.top) },
            { x: Math.min(W, r.right), y: Math.max(0, r.top) },
            { x: Math.min(W, r.right), y: Math.min(h, r.bottom) },
            { x: Math.max(0, r.left), y: Math.min(h, r.bottom) },
          ]);
        } else for (const poly of g) d += pathOf(poly.map((p) => ({ x: p.x + r.left, y: p.y + r.top })));
      }
      for (const s of document.querySelectorAll<HTMLElement>("[data-section]")) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) key = SECTION_TO_KEY[s.dataset.section ?? ""] ?? null;
      }
      const clip = d ? `path("${d}")` : "inset(0 0 100% 0)";
      if (clip !== lastClip) {
        b.style.clipPath = clip;
        lastClip = clip;
      }
      if (key !== lastKey) {
        lastKey = key;
        setActive(key);
      }
      // Transparent over the cover; tonal once the cover starts to leave. Hides while reading down.
      const hero = document.getElementById("top");
      const past = hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.98 : true;
      if (past !== solid) {
        solid = past;
        el.toggleAttribute("data-solid", past);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
    };
  }, []);

  const overlay = bag || sheet != null;

  return (
    <>
      <header ref={nav} className="nav" inert={overlay || undefined}>
        <Bar t={t} lang={lang} count={count} active={active} menu={menu} live theme="classic" />
        <div ref={layerB} className="nav-print-b" aria-hidden="true" inert style={{ clipPath: "inset(0 0 100% 0)" }}>
          <Bar t={t} lang={lang} count={count} active={active} menu={menu} theme="sport" />
        </div>
      </header>
      <AnimatePresence>{menu && <Menu t={t} lang={lang} active={active} />}</AnimatePresence>
    </>
  );
}

function Bar({ t, lang, count, active, menu, live = false, theme }: { t: Dict; lang: Lang; count: number; active: Key; menu: boolean; live?: boolean; theme: Edition }) {
  const links = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const tab = live ? undefined : -1;

  // The stitch under the active item slides between items (transform only).
  useLayoutEffect(() => {
    const box = links.current;
    const m = mark.current;
    if (!box || !m) return;
    const a = active ? box.querySelector<HTMLElement>(`[data-key="${active}"]`) : null;
    if (!a) {
      m.style.opacity = "0";
      return;
    }
    m.style.opacity = "1";
    m.style.transform = `translate3d(${a.offsetLeft}px,0,0) scaleX(${a.offsetWidth / 100})`;
  }, [active, lang]);

  const go = (id: string, th: Edition) => (e: MouseEvent) => {
    e.preventDefault();
    ui.setMenu(false);
    goTo(id, th);
  };

  return (
    <div data-theme={theme} className="nav-bar k-grid">
      <a href="#top" onClick={go("top", "classic")} tabIndex={tab} aria-label={t.nav.home} className="wordmark" data-magnetic>
        KINGSMAN
      </a>

      <nav ref={links} aria-label={t.nav.sections} className="nav-links">
        {ITEMS.map((it) => (
          <a
            key={it.key}
            data-key={it.key}
            href={`#${it.key}`}
            onClick={go(it.key, it.theme)}
            tabIndex={tab}
            aria-current={active === it.key ? "true" : undefined}
            className={`nav-link ${it.key === "sport" ? "f-cond nav-link-cond" : ""}`}
          >
            {it.key === "classic" ? "Classic" : it.key === "sport" ? "Sport" : t.nav.stores}
          </a>
        ))}
        <span ref={mark} className="nav-mark" aria-hidden="true" />
      </nav>

      <div className="nav-tools">
        <div role="group" aria-label={t.nav.language} className="nav-langs">
          {LANGS.map((l) => (
            <button key={l} type="button" tabIndex={tab} onClick={() => setLang(l)} aria-pressed={l === lang} lang={l} className="lang-btn">
              {l}
            </button>
          ))}
        </div>
        <BagButton live={live} count={count} label={`${t.nav.bag}${count ? `, ${t.bag.items(count)}` : ""}`} />
        <button
          type="button"
          tabIndex={tab}
          onClick={() => ui.setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="menu"
          aria-label={menu ? t.nav.close : t.nav.menu}
          className="menu-btn"
          data-open={menu || undefined}
        >
          <span />
          <span />
        </button>
      </div>
      <span className="nav-progress" aria-hidden="true" />
    </div>
  );
}

/** A tote drawn in two strokes; it catches what flies in (handle swings, body squashes). */
function BagButton({ live, count, label }: { live: boolean; count: number; label: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (live) bagTarget.el = el;
    const onLand = () => {
      if (prefersReducedMotion()) return;
      const body = el.querySelector(".bag-body");
      const handle = el.querySelector(".bag-handle");
      gsap.fromTo(body, { scaleY: 0.78, scaleX: 1.14 }, { scaleY: 1, scaleX: 1, duration: 0.9, ease: "elastic.out(1, 0.32)" });
      gsap.fromTo(handle, { rotate: -22 }, { rotate: 0, duration: 1.3, ease: "elastic.out(1, 0.22)" });
    };
    // both prints listen, so the Sport print catches the item too
    document.addEventListener("bag:land", onLand);
    return () => {
      document.removeEventListener("bag:land", onLand);
      if (live && bagTarget.el === el) bagTarget.el = null;
    };
  }, [live]);
  return (
    <button ref={ref} data-bag-btn type="button" tabIndex={live ? undefined : -1} onClick={() => ui.openBag()} className="bag-btn" aria-label={label} data-magnetic>
      <svg viewBox="0 0 22 24" width="22" height="24" aria-hidden="true" className="bag-glyph">
        <path className="bag-handle" d="M7 8V6.5a4 4 0 0 1 8 0V8" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <path className="bag-body" d="M3.5 8.5h15l-1.2 13h-12.6z" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
      </svg>
      <Odometer value={count} className="tnum bag-count" />
    </button>
  );
}

function Menu({ t, lang, active }: { t: Dict; lang: Lang; active: Key }) {
  const first = useRef<HTMLAnchorElement>(null);
  const reduced = prefersReducedMotion();
  useEffect(() => {
    first.current?.focus({ preventScroll: true });
  }, []);
  const go = (id: string, th: Edition) => (e: MouseEvent) => {
    e.preventDefault();
    ui.setMenu(false);
    goTo(id, th);
  };
  const line = (i: number) => ({
    initial: { y: "110%" },
    animate: { y: "0%", transition: { duration: reduced ? 0 : DUR.reveal, ease: EASE.out, delay: reduced ? 0 : 0.28 + 0.07 * i } },
    exit: { y: "-110%", transition: { duration: reduced ? 0 : DUR.micro * 1.6, ease: EASE.inOut, delay: 0.03 * i } },
  });
  return (
    <motion.div
      id="menu"
      data-theme="classic"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menu}
      className="menu surface"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: reduced ? 0 : DUR.move, ease: EASE.inOut } }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: reduced ? 0 : DUR.ui, ease: EASE.inOut, delay: 0.12 } }}
    >
      <svg className="menu-seam" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <motion.line
          x1="88"
          y1="-2"
          x2="58"
          y2="102"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1, transition: { duration: reduced ? 0 : 1.2, ease: EASE.inOut, delay: 0.2 } }}
          exit={{ pathLength: 0, transition: { duration: 0.3 } }}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <nav className="menu-list k-pad" aria-label={t.nav.sections}>
        {ITEMS.map((it, i) => (
          <span key={it.key} className="mask menu-row">
            <motion.a
              ref={i === 0 ? first : undefined}
              {...line(i)}
              href={`#${it.key}`}
              onClick={go(it.key, it.theme)}
              aria-current={active === it.key ? "true" : undefined}
              className={`menu-item ${it.key === "sport" ? "f-cond menu-item-cond" : "f-didone"}`}
            >
              <span className="menu-num tnum" aria-hidden="true">
                0{i + 1}
              </span>
              {it.key === "classic" ? "Classic" : it.key === "sport" ? "Sport" : t.nav.stores}
            </motion.a>
          </span>
        ))}
      </nav>
      <motion.div
        className="menu-foot k-pad"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, transition: { delay: reduced ? 0 : 0.55, duration: DUR.ui, ease: EASE.out } }}
        exit={{ opacity: 0, transition: { duration: DUR.micro } }}
      >
        <div className="flex flex-col gap-1.5">
          <a href={`https://t.me/${BRAND.telegram.manager}`} target="_blank" rel="noopener noreferrer" className="stitch-link t-small">
            {t.nav.orderTg}
          </a>
          <a href={`tel:${BRAND.phones.main.tel}`} className="tnum t-small text-[var(--fg-2)]">
            {BRAND.phones.main.display}
          </a>
        </div>
        <div role="group" aria-label={t.nav.language} className="flex gap-1">
          {LANGS.map((l) => (
            <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={l === lang} lang={l} className="lang-btn lang-btn-lg">
              {l}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
