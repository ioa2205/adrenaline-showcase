"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FAMILY_TOTALS, RAIL_GROUPS, SUIT_IDS, TURNTABLE_IDS, product, type Family } from "@/data/catalog";
import { money, tie } from "@/lib/format";
import { DUR, EASE, gsap, curtain, curtainImg, fadeUp, prefersReducedMotion } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { goTo, ui } from "@/state/ui";
import { Mask } from "@/components/ui/Mask";
import { Photo } from "@/components/ui/Photo";

const SUITS = SUIT_IDS.map(product);

/** Classic opens: the chapter title, one line, and one suit at a time. */
export function Classic() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const p = SUITS[i];
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);

  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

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
      xTo(nx * 14);
      rTo(nx * 0.8);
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

        <div id="suit" ref={frame} className="suit-frame" data-cursor="view">
          <motion.div className="suit-clip" {...curtain(0.1)}>
            <motion.div className="suit-move" style={{ y }}>
              <motion.div className="suit-lean" {...curtainImg(0.1)}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.button
                    key={p.id}
                    type="button"
                    onClick={() => ui.openSheet(p.id)}
                    aria-label={t.product.open(p.name[lang])}
                    className="suit-photo"
                    initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ opacity: 1, zIndex: 0 }}
                    transition={{ duration: DUR.move, ease: EASE.inOut }}
                    style={{ zIndex: 1 }}
                  >
                    <Photo photo={p.photos[0]} alt={p.name[lang]} sizes="(min-width: 1024px) 46vw, 100vw" className="h-full w-full object-cover" />
                  </motion.button>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div className="suit-info" {...fadeUp(1)}>
          <div className="suit-swatches" role="group" aria-label={t.families.suits}>
            {SUITS.map((s, k) => (
              <button key={s.id} type="button" aria-pressed={k === i} aria-label={t.classic.pick(s.name[lang])} onClick={() => setI(k)} className="swatch">
                <Photo photo={s.photos[0]} alt="" sizes="64px" className="h-full w-full object-cover object-top" />
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: DUR.micro * 1.4, ease: EASE.ui }}>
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
