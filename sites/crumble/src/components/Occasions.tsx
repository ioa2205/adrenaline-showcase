"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PenLine, Plus } from "lucide-react";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { PRODUCTS, type Product } from "@/data/catalog";
import { formatDdMm, tashkentToday, upcomingOccasions, type OccasionDate, type OccasionId } from "@/data/brand";
import type { Dict } from "@/data/translations";
import { useIsClient } from "@/lib/useIsClient";
import { Reveal } from "@/components/Reveal";
import { fitTitle } from "@/lib/text";

const EASE = [0.22, 1, 0.36, 1] as const;
const DEFAULT_ORDER: OccasionId[] = ["new-year", "defenders", "valentine", "ramadan", "march-8", "teacher", "birthday"];

function countdown(o: OccasionDate, t: Dict): string {
  if (o.daysAway === null) return t.occasions.anyDay;
  if (o.ongoing) return t.occasions.ongoing;
  const prefix = o.approximate ? `${t.occasions.approx} ` : "";
  if (o.daysAway === 0) return prefix + t.occasions.today;
  if (o.daysAway === 1) return prefix + t.occasions.tomorrow;
  return prefix + t.occasions.inDays.replace("{n}", String(o.daysAway));
}

function ProductCard({ product }: { product: Product }) {
  const { t, lang } = useLanguage();
  const { addLine } = useCart();
  const [variantKey, setVariantKey] = useState(product.variants[0].key);
  const variant = product.variants.find((v) => v.key === variantKey) ?? product.variants[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex flex-col overflow-hidden rounded-[1.5rem] bg-paper"
    >
      <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[4/5]" style={{ background: product.swatch }}>
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name[lang]}
            fill
            sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 92vw"
            className="object-cover"
          />
        ) : (
          <div className="@container absolute inset-0 flex flex-col justify-between p-6 text-cream">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-80">Crumble</span>
            <span
              className="font-display font-bold uppercase leading-[1.02] tracking-[-0.03em]"
              style={{ fontSize: fitTitle(product.name[lang], 1.875) }}
            >
              {product.name[lang]}
            </span>
            <span className="text-[12px] opacity-70">{t.occasions.noPhoto}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.03em] text-espresso">
          {product.name[lang]}
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{product.description[lang]}</p>
        {product.inscription && (
          <p className="mt-2 flex items-center gap-1.5 text-[12px] text-crimson">
            <PenLine className="h-3.5 w-3.5" />
            {t.occasions.inscription}
          </p>
        )}
        {product.variants.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-1.5" role="radiogroup" aria-label={product.name[lang]}>
            {product.variants.map((v) => (
              <button
                key={v.key}
                type="button"
                role="radio"
                aria-checked={v.key === variant.key}
                onClick={() => setVariantKey(v.key)}
                className={`rounded-full px-3 py-1.5 text-[12px] transition-colors ${
                  v.key === variant.key ? "bg-espresso text-cream" : "bg-espresso/[0.06] text-espresso hover:bg-espresso/[0.1]"
                }`}
              >
                {v.label[lang]}
              </button>
            ))}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-display text-base font-semibold text-espresso tabular-nums">
            {formatPrice(variant.price, lang)}
          </span>
          <button
            type="button"
            onClick={() => addLine({ kind: "product", id: product.id, variant: variant.key })}
            className="flex h-10 items-center gap-1.5 rounded-full bg-crimson px-4 text-[13px] font-semibold text-cream active:scale-[0.97]"
          >
            <Plus className="h-4 w-4" />
            {t.occasions.add}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Occasions() {
  const { t } = useLanguage();
  const isClient = useIsClient();
  const occasions = useMemo<OccasionDate[]>(
    () =>
      isClient
        ? upcomingOccasions(tashkentToday())
        : DEFAULT_ORDER.map((id) => ({ id, date: null, daysAway: null })),
    [isClient],
  );
  const [picked, setPicked] = useState<OccasionId | null>(null);
  const nearest = isClient ? occasions[0].id : null;
  const selected = picked ?? nearest ?? "birthday";
  const products = PRODUCTS.filter((p) => p.occasions.includes(selected));

  return (
    <section id="occasions" aria-labelledby="occasions-title" className="relative bg-blush py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-crimson">{t.occasions.eyebrow}</p>
          <h2 id="occasions-title" className="display mt-3 text-[clamp(2rem,7vw,4.6rem)] text-espresso">
            {t.occasions.title}
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">{t.occasions.lead}</p>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7" role="tablist" aria-label={t.occasions.eyebrow}>
            {occasions.map((o) => {
              const active = o.id === selected;
              const isNext = o.id === nearest;
              return (
                <li key={o.id} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="occasion-panel"
                    onClick={() => setPicked(o.id)}
                    className={`relative flex h-full w-full flex-col items-start rounded-2xl p-3.5 text-left transition-colors duration-300 ${
                      active ? "bg-crimson text-cream" : "bg-paper/70 text-espresso hover:bg-paper"
                    }`}
                  >
                    {isNext && (
                      <span
                        className={`mb-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          active ? "bg-cream text-crimson" : "bg-crimson text-cream"
                        }`}
                      >
                        {t.occasions.next}
                      </span>
                    )}
                    <span className="font-display text-[15px] font-semibold leading-tight tracking-[-0.02em]">
                      {t.occasions.names[o.id]}
                    </span>
                    <span className="mt-1 text-[12px] opacity-70 tabular-nums">
                      {o.date ? `${formatDdMm(o.date)} · ` : ""}
                      {isClient ? countdown(o, t) : " "}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div id="occasion-panel" role="tabpanel" className="mt-10">
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {products.map((p) => (
                <ProductCard key={`${selected}-${p.id}`} product={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
