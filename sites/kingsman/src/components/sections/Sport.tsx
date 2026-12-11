"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { BRAND } from "@/data/brand";
import { FAMILY_TOTALS, SPORT_FAMILIES, SPORT_IDS, product, type Family, type Product } from "@/data/catalog";
import type { Lang } from "@/data/brand";
import type { Dict } from "@/data/translations";
import { money } from "@/lib/format";
import { DUR, EASE, gsap, prefersReducedMotion } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { bag } from "@/state/bag";
import { useLang } from "@/state/lang";
import { announceBus, flyBus, ui } from "@/state/ui";
import { Mask } from "@/components/ui/Mask";
import { Photo, photoUrl } from "@/components/ui/Photo";

const ITEMS = SPORT_IDS.map(product);

// Each photo is uncovered from the hem up: the window rises while the picture inside holds still
// and settles from 1.08. Transforms only, so it stays on the compositor on phones.
const UNCOVER = { duration: DUR.slow, ease: EASE.inOut };
const MASK = { hidden: { y: "100%" }, shown: { y: "0%", transition: UNCOVER } };
const MASK_IN = { hidden: { y: "-100%", scale: 1.08 }, shown: { y: "0%", scale: 1, transition: { y: UNCOVER, scale: { duration: DUR.slow + 0.4, ease: EASE.out } } } };

/** Edition II. Condensed italic type, a filter, and one-tap sizes straight into the bag. */
export function Sport() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const [filter, setFilter] = useState<Family | "all">("all");
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "sport" }), []);

  // Every other column drifts a little against the scroll: a lookbook, not a grid.
  const { scrollYProgress } = useScroll({ target: grid, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  const shown = filter === "all" ? ITEMS : ITEMS.filter((p) => p.family === filter);

  return (
    <section ref={ref} id="sport" data-section="sport" tabIndex={-1} data-theme="sport" className="sport surface" aria-labelledby="sport-title">
      <div className="k-grid sport-head">
        <h2 id="sport-title" className="sport-title f-cond">
          <Mask>Sport</Mask>
        </h2>
        <p className="sport-line t-lead">
          <Mask i={1} delay={0.1}>{t.sport.line}</Mask>
        </p>
      </div>

      <div className="k-pad">
        <div role="group" aria-label={t.sport.all} className="sport-filters">
          {(["all", ...SPORT_FAMILIES] as const).map((f) => {
            const count = f === "all" ? BRAND.totals.sport : FAMILY_TOTALS.sport[f].count;
            return (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="sport-filter f-cond">
                {f === "all" ? t.sport.all : t.families[f]}
                <sup className="tnum">{count}</sup>
                {filter === f && <motion.span layoutId="sport-filter-mark" className="sport-filter-mark" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              </button>
            );
          })}
        </div>
      </div>

      <ul ref={grid} className="k-grid sport-grid">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, clipPath: "inset(12% 0% 0% 0%)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0, transition: { duration: DUR.micro } }}
              transition={{ duration: DUR.ui, ease: EASE.out, delay: Math.min(i, 6) * 0.04 }}
              className="sport-cell"
              style={i % 2 ? { y: drift } : undefined}
            >
              <SportCard p={p} lang={lang} t={t} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

function SportCard({ p, lang, t }: { p: Product; lang: Lang; t: Dict }) {
  const frame = useRef<HTMLSpanElement>(null);
  const [pick, setPick] = useState<string | null>(null);

  const tilt = (e: RPointerEvent) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(frame.current, { rotateY: x * 7, rotateX: -y * 5, duration: 0.5, ease: "ui", transformPerspective: 1000 });
  };
  const untilt = () => gsap.to(frame.current, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" });

  const add = (size: string) => {
    const added = bag.add(p.id, size, 1);
    setPick(size);
    if (added > 0) {
      const img = frame.current?.querySelector("img");
      if (img) flyBus.emit({ src: photoUrl(p.photos[0]), from: img.getBoundingClientRect(), tone: p.photos[0].tone });
      announceBus.emit(t.bag.added(`${p.name[lang]}, ${t.bag.size(size)}`));
    } else {
      announceBus.emit(t.bag.maxStock);
    }
  };

  const avail = p.sizes.filter((s) => s.stock > 0);
  return (
    <motion.article className="sport-card" initial="hidden" whileInView="shown" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      <button type="button" onClick={() => ui.openSheet(p.id)} onPointerMove={tilt} onPointerLeave={untilt} className="sport-open" data-cursor="view">
        <span ref={frame} className="sport-frame">
          <motion.span className="sport-mask" variants={MASK}>
            <motion.span className="sport-mask-in" variants={MASK_IN}>
              <Photo photo={p.photos[0]} alt="" sizes="(min-width: 1024px) 24vw, 48vw" className="sport-img" />
            </motion.span>
          </motion.span>
        </span>
        <span className="sport-cap">
          <span className="t-small">{p.name[lang]}</span>
          <span className="t-small tnum text-[var(--fg-2)]">{p.price != null ? money(p.price, lang) : t.product.priceTodo}</span>
        </span>
      </button>
      {avail.length > 0 && (
        <div className="sport-sizes" role="group" aria-label={`${t.sport.quick}: ${p.name[lang]}`}>
          {avail.map((s) => (
            <button key={s.size} type="button" onClick={() => add(s.size)} data-picked={pick === s.size || undefined} className="size-chip tnum" aria-label={`${t.product.add}: ${t.bag.size(s.size)}`}>
              {s.size}
            </button>
          ))}
        </div>
      )}
    </motion.article>
  );
}
