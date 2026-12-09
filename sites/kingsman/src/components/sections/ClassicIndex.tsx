"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { BRAND } from "@/data/brand";
import { FAMILY_TOTALS, product, type Family } from "@/data/catalog";
import { money, tie } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { DUR, EASE, reveal } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { goTo } from "@/state/ui";
import { Photo } from "@/components/ui/Photo";
import { Line } from "@/components/ui/Line";

type Row = { family: Family; target: string; cover: number; frame?: number };

const ROWS: Row[] = [
  { family: "suits", target: "figure", cover: 2280 },
  { family: "blazers", target: "rail:blazers", cover: 2313 },
  { family: "trousers", target: "rail:trousers", cover: 2348 },
  { family: "knitwear", target: "rail:knitwear", cover: 2347 },
  { family: "outerwear", target: "rail:outerwear", cover: 2390 },
  { family: "leather", target: "rail:leather", cover: 2063 },
  { family: "footwear", target: "shoes", cover: 2237 },
];

/** Edition I opener and the wardrobe index: seven families, real counts, real from-prices. */
export function ClassicIndex() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const follow = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState<number | null>(null);

  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);

  // Desktop: the family's photo follows the pointer down the index.
  useEffect(() => {
    const el = follow.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "expo.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "expo.out" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const jump = (target: string) => (e: MouseEvent) => {
    e.preventDefault();
    goTo(target, "classic");
  };

  return (
    <section ref={ref} id="classic" tabIndex={-1} data-theme="classic" className="surface relative pb-24 md:pb-40" aria-labelledby="classic-title">
      <div className="k-grid hair-t pt-6">
        <motion.p {...reveal} className="t-micro col-span-2 text-[var(--accent-ink)] md:col-span-4 lg:col-span-3">
          {t.edition.classic}
        </motion.p>
        <motion.p {...reveal} className="t-micro col-span-2 text-right text-[var(--fg-2)] md:col-span-4 lg:col-span-3 lg:col-start-10">
          {BRAND.totals.classic} · {BRAND.since}–{BRAND.year}
        </motion.p>
      </div>

      <div className="k-grid mt-10 md:mt-16">
        <h2 id="classic-title" className="col-span-full">
          <Line className="f-serif t-mega optical-l">Classic</Line>
        </h2>
        <motion.p {...reveal} className="t-lead col-span-full mt-8 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-7 lg:mt-12">
          {t.classic.lede}
        </motion.p>
      </div>

      <div className="k-grid mt-20 items-end md:mt-32">
        <motion.h3 {...reveal} className="f-serif t-h3 col-span-2 md:col-span-4">
          {t.index.title}
        </motion.h3>
        <motion.p {...reveal} className="t-small col-span-2 text-right text-[var(--fg-2)] md:col-span-4 lg:col-span-4 lg:col-start-9">
          {tie(t.index.note)}
        </motion.p>
      </div>

      <ol className="k-pad mt-6" onPointerLeave={() => setHot(null)}>
        {ROWS.map((r, i) => {
          const fam = FAMILY_TOTALS.classic[r.family];
          const p = product(r.cover);
          return (
            <motion.li key={r.family} {...reveal} transition={{ ...reveal.transition, delay: i * 0.04 }} className="hair-t">
              <a
                href={`#${r.target.split(":")[0]}`}
                onClick={jump(r.target)}
                onPointerEnter={() => setHot(i)}
                onFocus={() => setHot(i)}
                onBlur={() => setHot(null)}
                className="index-row group grid grid-cols-[2rem_1fr_auto] items-center gap-x-3 py-4 md:grid-cols-[3rem_1fr_10rem_12rem] md:gap-x-4 md:py-6 lg:grid-cols-[calc(var(--col)+var(--g))_1fr_calc(2*var(--col)+var(--g))_calc(3*var(--col)+2*var(--g))] lg:gap-x-[var(--g)]"
              >
                <span className="t-micro tnum text-[var(--fg-2)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="f-serif t-h2 index-name block">{t.families[r.family]}</span>
                <span className="t-small tnum hidden text-[var(--fg-2)] md:block">{t.index.models(fam.count)}</span>
                <span className="flex items-center justify-end gap-4">
                  <span className="t-small tnum text-right">
                    <span className="block text-[var(--fg-2)] md:hidden">{t.index.models(fam.count)}</span>
                    {t.fromPrice(money(fam.fromUZS, lang))}
                  </span>
                  <span className="index-thumb relative block w-12 shrink-0 md:hidden" aria-hidden="true">
                    <Photo photo={p.photos[0]} alt="" sizes="48px" className="aspect-[4/5] w-full object-cover" />
                  </span>
                </span>
              </a>
            </motion.li>
          );
        })}
      </ol>

      <div ref={follow} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block">
        <motion.div
          className="index-follow -translate-x-1/2 -translate-y-1/2"
          animate={{ opacity: hot == null ? 0 : 1, scale: hot == null ? 0.92 : 1 }}
          transition={{ duration: DUR.ui, ease: EASE.ui }}
        >
          {ROWS.map((r, i) => (
            <Photo
              key={r.family}
              photo={product(r.cover).photos[0]}
              alt=""
              sizes="320px"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
              style={{ opacity: hot === i ? 1 : 0 }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
