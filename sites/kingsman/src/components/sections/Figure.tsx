"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FIGURE_IDS, product, type Product } from "@/data/catalog";
import type { Lang } from "@/data/brand";
import type { Dict } from "@/data/translations";
import { money, tie } from "@/lib/format";
import { reveal } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { ui } from "@/state/ui";
import { Photo } from "@/components/ui/Photo";
import { Line } from "@/components/ui/Line";

// Columns step down like a fitting line: on phones and tablets the right column hangs lower,
// on desktop the middle one does.
const offset = (i: number) => `${i % 2 ? "mt-16 md:mt-24" : ""} ${i % 3 === 1 ? "lg:mt-32" : "lg:mt-0"}`;

/** Suits on the figure, with the drop explained once, in plain words. */
export function Figure() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);
  const items = FIGURE_IDS.map(product);

  return (
    <section ref={ref} id="figure" tabIndex={-1} data-theme="classic" className="surface pb-24 md:pb-40" aria-labelledby="figure-title">
      <div className="k-grid hair-t items-start gap-y-8 pt-6">
        <motion.p {...reveal} className="t-micro col-span-full text-[var(--accent-ink)] lg:col-span-3">
          01 · {t.figure.kicker}
        </motion.p>
        <h2 id="figure-title" className="col-span-full lg:col-span-5 lg:col-start-4">
          <Line className="f-serif t-h1 optical-l">{t.figure.title}</Line>
        </h2>
        <motion.div {...reveal} className="col-span-full md:col-span-5 lg:col-span-4 lg:col-start-9">
          <p className="t-lead">{tie(t.figure.lede)}</p>
          <div className="hair-t mt-8 grid grid-cols-[auto_1fr] items-baseline gap-x-5 pt-4">
            <p className="f-serif t-h3 tnum text-[var(--accent-ink)]">{t.figure.dropTitle}</p>
            <p className="t-small text-[var(--fg-2)]">{t.figure.dropText}</p>
          </div>
        </motion.div>
      </div>

      <ul className="k-grid mt-16 gap-y-12 md:mt-24 md:gap-y-16 lg:gap-y-20">
        {items.map((p, i) => (
          <FigureCard key={p.id} p={p} lang={lang} t={t} className={`col-span-2 md:col-span-4 ${offset(i)}`} index={i} />
        ))}
      </ul>
    </section>
  );
}

function FigureCard({ p, lang, t, className, index }: { p: Product; lang: Lang; t: Dict; className: string; index: number }) {
  const second = p.photos[1];
  return (
    <motion.li {...reveal} transition={{ ...reveal.transition, delay: (index % 3) * 0.08 }} className={className}>
      <button type="button" onClick={() => ui.openSheet(p.id)} className="figure-card group block w-full text-left" aria-label={t.product.open(p.name[lang])}>
        <span className="relative block overflow-clip">
          <Photo
            photo={p.photos[0]}
            alt={p.name[lang]}
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="figure-img aspect-[2/3] w-full object-cover"
          />
          {second && second.kind !== "detail" && (
            <Photo
              photo={second}
              alt=""
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="figure-img-2 absolute inset-0 h-full w-full object-cover"
            />
          )}
        </span>
        <span className="mt-4 flex items-baseline justify-between gap-4">
          <span className="t-small max-w-[26ch]">{p.name[lang]}</span>
          <span className="t-small tnum shrink-0">{p.price != null ? money(p.price, lang) : t.product.priceTodo}</span>
        </span>
        <span className="t-micro mt-2 block text-[var(--fg-2)]">
          {p.colour[lang]} · {p.sizes[0].size}–{p.sizes[p.sizes.length - 1].size}
        </span>
      </button>
    </motion.li>
  );
}
