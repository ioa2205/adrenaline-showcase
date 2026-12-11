"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FAMILY_TOTALS, RAIL_GROUPS, SUIT_IDS, TURNTABLE_IDS, product, type Family } from "@/data/catalog";
import { money, tie } from "@/lib/format";
import { DUR, EASE, gsap, curtain, curtainImg, fadeUp, prefersReducedMotion } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { goTo, ui } from "@/state/ui";
import { Mask } from "@/components/ui/Mask";
import { Photo, preloadPhoto } from "@/components/ui/Photo";

const SUITS = SUIT_IDS.map(product);

// The suit change is woven: five vertical strips, alternately rising from the hem and dropping
// from the collar, staggered in the direction of travel. The outgoing suit stays underneath and
// eases back half a percent; a whole copy under the strips hides their hairline joins once settled.
const PLEATS = [0, 1, 2, 3, 4];
const STEP = 0.06;
const WEAVE = { duration: DUR.move + 0.1, ease: EASE.inOut };
const WEAVE_END = WEAVE.duration + (PLEATS.length - 1) * STEP;
const SUIT_SIZES = "(min-width: 1024px) 40vw, 90vw";
const ROLL = {
  in: (d: number) => ({ y: `${d * 100}%` }),
  still: { y: "0%" },
  out: (d: number) => ({ y: `${d * -100}%` }),
};
const strip = (k: number, top: number, bottom: number) => `inset(${top}% ${100 - (k + 1) * 20}% ${bottom}% ${k * 20}%)`;

/** Classic opens: the chapter title, one line, and one suit at a time. */
export function Classic() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [swapped, setSwapped] = useState(false);
  // once the weave lands, the strips give way to one whole photo (no hairline joins)
  const [settled, setSettled] = useState<number | null>(null);
  const want = useRef(0);
  const reduced = useReducedMotion();
  const p = SUITS[i];
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);

  // The spread drifts a few pixels against the scroll; the figure itself is never cropped.
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [28, -28]);

  // Desktop: the figure leans a few pixels toward the pointer.
  useEffect(() => {
    const el = frame.current!;
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const inner = el.querySelector<HTMLElement>(".suit-lean")!;
    const xTo = gsap.quickTo(inner, "x", { duration: 0.9, ease: "power3" });
    const rTo = gsap.quickTo(inner, "rotate", { duration: 0.9, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      xTo(nx * 12);
      rTo(nx * 0.6);
    };
    const leave = () => {
      xTo(0);
      rTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // Pick a suit; the weave runs in the direction of travel.
  // The next photo is fetched and decoded first, so the weave never opens on an empty frame.
  const pick = (k: number) => {
    if (k === want.current) return;
    const from = want.current;
    want.current = k;
    const go = () => {
      if (want.current !== k) return;
      setDir(k > from ? 1 : -1);
      setSwapped(true);
      setI(k);
    };
    Promise.race([preloadPhoto(SUITS[k].photos[0], SUIT_SIZES), new Promise((r) => setTimeout(r, 700))]).then(go);
  };
  // Phones: swipe the figure sideways to change the suit; a tap still opens it.
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const down = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
    swiped.current = false;
  };
  const up = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.4) {
      swiped.current = true;
      pick((want.current + (dx < 0 ? 1 : SUITS.length - 1)) % SUITS.length);
    }
  };
  const open = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    ui.openSheet(p.id);
  };

  const sizes = p.sizes.map((s) => s.size);
  const range = `${sizes[0]}–${sizes[sizes.length - 1]}`;

  return (
    <section ref={ref} id="classic" data-section="classic" data-theme="classic" tabIndex={-1} aria-labelledby="classic-title" className="classic surface">
      <div className="k-grid classic-grid">
        <h2 id="classic-title" className="classic-title f-didone">
          <Mask>Classic</Mask>
        </h2>
        <p className="classic-line t-lead">
          <Mask i={1} delay={0.1}>{t.classic.line}</Mask>
        </p>

        <div id="suit" ref={frame} className="suit-frame" data-cursor="view" onPointerDown={down} onPointerUp={up} onPointerCancel={() => (swipe.current = null)}>
          <motion.div className="suit-clip" style={{ y }} {...curtain(0.1)}>
            <motion.div className="suit-lean" {...curtainImg(0.1)}>
              <AnimatePresence initial={false}>
                <motion.button
                  key={p.id}
                  type="button"
                  onClick={open}
                  aria-label={t.product.open(p.name[lang])}
                  className="suit-photo"
                  style={{ zIndex: 1 }}
                  initial={reduced ? { opacity: 0 } : false}
                  animate={{ opacity: 1, transition: { duration: DUR.ui, ease: EASE.ui } }}
                  exit={{ zIndex: 0, scale: 0.985, opacity: 0.999, transition: { duration: WEAVE_END, ease: EASE.out } }}
                >
                  {reduced || !swapped || settled === p.id ? (
                    <span className="suit-pleat">
                      <Photo photo={p.photos[0]} alt={p.name[lang]} sizes={SUIT_SIZES} eager={swapped} className="suit-img" />
                    </span>
                  ) : (
                    <>
                      <motion.span className="suit-pleat" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.01, delay: WEAVE_END }} onAnimationComplete={() => setSettled(p.id)}>
                        <Photo photo={p.photos[0]} alt="" sizes={SUIT_SIZES} eager className="suit-img" />
                      </motion.span>
                      {PLEATS.map((k) => {
                        const delay = (dir > 0 ? k : PLEATS.length - 1 - k) * STEP;
                        return (
                          <motion.span key={k} className="suit-pleat" initial={{ clipPath: k % 2 ? strip(k, 0, 100) : strip(k, 100, 0) }} animate={{ clipPath: strip(k, 0, 0) }} transition={{ ...WEAVE, delay }}>
                            <motion.span className="suit-pleat-in" initial={{ y: k % 2 ? "-6%" : "6%" }} animate={{ y: "0%" }} transition={{ ...WEAVE, delay }}>
                              <Photo photo={p.photos[0]} alt={k === 0 ? p.name[lang] : ""} sizes={SUIT_SIZES} eager className="suit-img" />
                            </motion.span>
                          </motion.span>
                        );
                      })}
                    </>
                  )}
                </motion.button>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        <motion.div className="suit-swatches" role="group" aria-label={t.families.suits} {...fadeUp(1)}>
          {SUITS.map((s, k) => (
            <button key={s.id} type="button" aria-pressed={k === i} aria-label={t.classic.pick(s.name[lang])} onClick={() => pick(k)} onPointerEnter={() => preloadPhoto(s.photos[0], SUIT_SIZES)} className="swatch">
              <Photo photo={s.photos[0]} alt="" sizes="64px" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </motion.div>

        <motion.div className="suit-info" {...fadeUp(2)}>
          <p className="suit-count t-micro tnum" aria-hidden="true">
            <span className="suit-count-now">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.span key={i} custom={dir} variants={ROLL} initial="in" animate="still" exit="out" transition={{ duration: DUR.move, ease: EASE.inOut }} className="inline-block">
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="suit-count-of">/ {String(SUITS.length).padStart(2, "0")}</span>
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { duration: DUR.ui, ease: EASE.out, delay: 0.18 } }} exit={{ opacity: 0, y: -8, transition: { duration: DUR.micro, ease: EASE.ui } }}>
              <h3 className="f-didone t-h3 suit-name">{tie(p.name[lang])}</h3>
              <p className="suit-meta t-small">
                <span className="tnum">{p.price != null ? money(p.price, lang) : ""}</span>
                <span>{t.classic.sizes(range)}</span>
                {p.drop && <span>{t.classic.drop(p.drop)}</span>}
              </p>
            </motion.div>
          </AnimatePresence>
          <p className="t-small suit-note">{t.classic.dropNote}</p>
          <button type="button" onClick={() => ui.openSheet(p.id)} className="stitch-link t-small suit-cta" data-magnetic>
            {t.classic.choose} <span aria-hidden="true">→</span>
          </button>
        </motion.div>
      </div>
      <Wardrobe />
    </section>
  );
}

const FAMILIES: { f: Family; id: number; go: string }[] = [
  { f: "suits", id: SUIT_IDS[0], go: "suit" },
  ...RAIL_GROUPS.map((g) => ({ f: g.family, id: g.ids[0], go: `rail:${g.family}` })),
  { f: "footwear", id: TURNTABLE_IDS[0], go: "shoes" },
];

/** The wardrobe as an index. On desktop the garment follows the pointer with a little inertia. */
function Wardrobe() {
  const { lang, t } = useLang();
  const list = useRef<HTMLOListElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = list.current!;
    const fl = float.current!;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduced = prefersReducedMotion();
    const xTo = gsap.quickTo(fl, "x", { duration: reduced ? 0 : 0.7, ease: "power3" });
    const yTo = gsap.quickTo(fl, "y", { duration: reduced ? 0 : 0.7, ease: "power3" });
    const rTo = gsap.quickTo(fl, "rotate", { duration: reduced ? 0 : 0.9, ease: "power3" });
    let lx = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      xTo(x);
      yTo(e.clientY - r.top);
      rTo(Math.max(-6, Math.min(6, (x - lx) * 0.35)));
      lx = x;
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  const shown = hover != null ? FAMILIES[hover] : null;

  return (
    <div id="wardrobe" className="wardrobe k-grid">
      <h3 className="wardrobe-title f-didone t-h2">
        <Mask>{t.wardrobe.title}</Mask>
      </h3>
      <ol ref={list} className="wardrobe-list" onPointerLeave={() => setHover(null)} data-hover={hover != null || undefined}>
        {FAMILIES.map((row, k) => {
          const tot = FAMILY_TOTALS.classic[row.f];
          const ph = product(row.id).photos[0];
          return (
            <li key={row.f} className="wardrobe-row" data-on={hover === k || undefined}>
              <button type="button" onPointerEnter={() => setHover(k)} onFocus={() => setHover(k)} onBlur={() => setHover(null)} onClick={() => goTo(row.go, "classic")} className="wardrobe-btn">
                <span className="wardrobe-num tnum t-micro" aria-hidden="true">
                  {String(k + 1).padStart(2, "0")}
                </span>
                <Mask className="wardrobe-name-mask" inner="wardrobe-name f-didone block" i={k * 0.6}>{t.families[row.f]}</Mask>
                <span className="wardrobe-meta t-small tnum">
                  <span>{t.wardrobe.models(tot.count)}</span>
                  <span>{t.fromPrice(money(tot.fromUZS, lang))}</span>
                </span>
                <motion.span className="wardrobe-thumb" {...curtain(0.05 * k)}>
                  <Photo photo={ph} alt="" sizes="72px" className="h-full w-full object-cover" />
                </motion.span>
              </button>
            </li>
          );
        })}
      </ol>
      <div ref={float} className="wardrobe-float" aria-hidden="true" data-on={shown ? "" : undefined}>
        <AnimatePresence initial={false}>
          {shown && (
            <motion.div
              key={shown.f}
              className="wardrobe-float-img"
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
              transition={{ duration: DUR.ui, ease: EASE.inOut }}
            >
              <Photo photo={product(shown.id).photos[0]} alt="" sizes="280px" className="h-full w-full object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
