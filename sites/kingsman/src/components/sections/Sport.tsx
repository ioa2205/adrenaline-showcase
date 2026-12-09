"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { FAMILY_TOTALS, SPORT_FAMILIES, SPORT_IDS, product, type Family, type Product } from "@/data/catalog";
import type { Lang } from "@/data/brand";
import type { Dict } from "@/data/translations";
import { money } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { DUR, EASE, reveal } from "@/lib/motion";
import { prefersReducedMotion, scrollState } from "@/lib/scroll";
import { seamSources } from "@/lib/seam";
import { bag } from "@/state/bag";
import { useLang } from "@/state/lang";
import { announceBus, flyBus, ui } from "@/state/ui";
import { Photo, photoUrl } from "@/components/ui/Photo";

const ITEMS = SPORT_IDS.map(product);

/** Edition II: fast type, a velocity marquee, filters and one-tap sizes. */
export function Sport() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Family | "all">("all");
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "sport" }), []);

  const shown = filter === "all" ? ITEMS : ITEMS.filter((p) => p.family === filter);

  return (
    <section ref={ref} id="sport" tabIndex={-1} data-theme="sport" className="surface relative pb-24 md:pb-40" aria-labelledby="sport-title">
      <Marquee text={t.sport.marquee} />

      <div className="k-grid mt-12 gap-y-8 md:mt-20">
        <div className="col-span-full lg:col-span-5">
          <p className="t-micro text-[var(--accent)]">{t.edition.sport}</p>
          <h2 id="sport-title" className="f-cond t-h1 optical-l-cond mt-4">
            Sport
          </h2>
        </div>
        <motion.p {...reveal} className="t-lead col-span-full md:col-span-6 lg:col-span-5 lg:col-start-8 lg:self-end">
          {t.sport.lede}
        </motion.p>
      </div>

      <div className="k-pad mt-12 md:mt-16">
        <div role="group" aria-label={t.sport.all} className="hair-b flex flex-wrap gap-x-6 gap-y-1 md:gap-x-10">
          {(["all", ...SPORT_FAMILIES] as const).map((f) => {
            const count = f === "all" ? BRAND.totals.sport : FAMILY_TOTALS.sport[f].count;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className="sport-filter f-cond shrink-0 pb-3 pt-1 text-[22px] leading-none md:text-[28px]"
              >
                {f === "all" ? t.sport.all : t.families[f]}
                <sup className="tnum ml-1 font-sans text-[11px] font-medium not-italic tracking-normal">{count}</sup>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="k-grid mt-10 gap-y-12 md:mt-14 md:gap-y-16">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: DUR.micro } }}
              transition={{ duration: DUR.ui, ease: EASE.snap, delay: Math.min(i, 8) * 0.03 }}
              className={`col-span-2 md:col-span-4 lg:col-span-3 ${i % 2 ? "sport-stagger" : ""}`}
            >
              <SportCard p={p} lang={lang} t={t} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

function Marquee({ text }: { text: string }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current!;
    if (prefersReducedMotion()) return;
    let x = 0;
    let skew = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const tick = (_: number, dt: number) => {
      if (!visible) return;
      const half = el.scrollWidth / 2;
      const v = scrollState.v; // px/s
      x -= ((60 + Math.min(1400, Math.abs(v)) * 0.6) * Math.min(dt, 48)) / 1000;
      if (x <= -half) x += half;
      skew += (Math.max(-10, Math.min(10, -v * 0.006)) - skew) * 0.12;
      el.style.transform = `translate3d(${x.toFixed(1)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
    };
  }, []);
  const copy = Array.from({ length: 4 }, () => text).join("");
  return (
    <div className="hair-b overflow-clip pt-[calc(var(--nav-h)+16px)]" aria-hidden="true">
      <div ref={track} className="f-cond t-mega flex w-max whitespace-nowrap pb-2 will-change-transform">
        <span className="pr-[0.3em]">{copy}</span>
        <span className="pr-[0.3em]">{copy}</span>
      </div>
    </div>
  );
}

function SportCard({ p, lang, t }: { p: Product; lang: Lang; t: Dict }) {
  const frame = useRef<HTMLSpanElement>(null);
  const [pick, setPick] = useState<string | null>(null);
  const sneaker = p.family === "sneakers";

  const tilt = (e: RPointerEvent) => {
    if (!sneaker || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(frame.current, { rotateY: x * 10, rotateX: -y * 8, duration: 0.5, ease: "ui", transformPerspective: 900 });
  };
  const untilt = () => sneaker && gsap.to(frame.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "cloth" });

  const add = (size: string) => {
    const added = bag.add(p.id, size, 1);
    setPick(size);
    if (added > 0) {
      const img = frame.current?.querySelector("img");
      if (img) flyBus.emit({ src: photoUrl(p.photos[0]), from: img.getBoundingClientRect() });
      announceBus.emit(t.bag.added(`${p.name[lang]}, ${t.bag.size(size)}`));
    } else {
      announceBus.emit(t.bag.maxStock);
    }
  };

  const avail = p.sizes.filter((s) => s.stock > 0);
  return (
    <article className="sport-card">
      <button type="button" onClick={() => ui.openSheet(p.id)} onPointerMove={tilt} onPointerLeave={untilt} className="block w-full text-left" aria-label={t.product.open(p.name[lang])}>
        <span ref={frame} className="block overflow-clip will-change-transform">
          <Photo photo={p.photos[0]} alt={p.name[lang]} sizes="(min-width: 1024px) 25vw, 50vw" className="sport-img aspect-[4/5] w-full object-cover" />
        </span>
        <span className="mt-3 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4">
          <span className="t-small">{p.name[lang]}</span>
          <span className="t-small tnum shrink-0 text-[var(--fg-2)]">{p.price != null ? money(p.price, lang) : t.product.priceTodo}</span>
        </span>
      </button>
      <div className="mt-3">
        <p className="t-micro text-[var(--fg-2)]">{t.sport.quick}</p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={`${t.product.size}: ${p.name[lang]}`}>
          {avail.map((s) => (
            <button
              key={s.size}
              type="button"
              onClick={() => add(s.size)}
              data-picked={pick === s.size || undefined}
              className="size-chip tnum"
              aria-label={`${t.product.add}: ${t.bag.size(s.size)}`}
            >
              {s.size}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
