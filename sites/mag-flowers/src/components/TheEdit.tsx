"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { CATALOG, EditionCategory, EditionItem, SizeKey } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { ISSUE_COPY, SECTION_PAGES } from "@/data/issue";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildEditionLineId, useCart } from "@/context/CartContext";
import { EASE_OUT, PageTurnImage, SectionHeader } from "@/components/ui";
import { buildCartPayload, getMinPrice, getSize } from "@/lib/edition";

interface TheEditProps {
  onInspect: (item: EditionItem, size: SizeKey) => void;
}

// Only filters that hold several bouquets; budgets live in the gift guide.
const FILTERS: Array<"all" | EditionCategory> = ["all", "bestseller", "deal", "peonies"];

// Desktop column spans: rows of 7+5, 4+4+4, 5+7, 4+4+4 — a magazine shopping page, not a uniform grid.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-5", "lg:col-span-7"];
const SPAN_CYCLE = [0, 1, 2, 3, 4, 5, 6, 2, 3, 4];
// Second item of each row sits lower for an editorial stagger.
const OFFSET = new Set([1, 3, 6, 8]);

export function TheEdit({ onInspect }: TheEditProps) {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang];
  const t = TRANSLATIONS[lang];
  const { addItem, getLineQuantity } = useCart();
  const [filter, setFilter] = useState<"all" | EditionCategory>("all");

  const visible = useMemo(
    () => (filter === "all" ? CATALOG : CATALOG.filter((i) => i.categories.includes(filter))),
    [filter]
  );
  // The editorial rhythm is composed for the full issue; filtered views use an even grid.
  const editorial = filter === "all";

  return (
    <section id="edit" className="paper-grain bg-paper py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionHeader folio={SECTION_PAGES.edit} kicker={c.edit.kicker} title={c.edit.title} dek={c.edit.dek} />

        {/* Index tabs (their Instagram highlights) */}
        <div className="mt-10 flex flex-col gap-4 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label={c.edit.kicker} className="-mx-1.5 flex flex-wrap gap-x-1 gap-y-1">
            {FILTERS.map((key) => {
              const isActive = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(key)}
                  className={`h-10 px-1.5 text-[16px] transition-colors sm:px-2.5 ${
                    isActive
                      ? "font-semibold text-ink underline decoration-peony decoration-2 underline-offset-[8px]"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {key === "all" ? t.catalog.allFilter : t.catalog.filters[key]}
                </button>
              );
            })}
          </div>
          <p className="label tabular shrink-0 text-ink-soft">
            {visible.length} {c.edit.count}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:mt-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, idx) => {
              const size = getSize(item);
              const lineId = buildEditionLineId(item.id, size.key);
              const qty = getLineQuantity(lineId);
              const deal = item.sizes.find((s) => s.originalPrice);
              const from = getMinPrice(item);
              const multi = item.sizes.length > 1;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className={`group min-w-0 ${
                    editorial
                      ? `${SPANS[SPAN_CYCLE[idx % SPAN_CYCLE.length]]} ${OFFSET.has(idx) ? "lg:mt-24" : ""}`
                      : "lg:col-span-4"
                  }`}
                >
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onInspect(item, size.key)}
                      aria-label={`${c.edit.choose}: ${item[lang].name}`}
                      className="block w-full"
                    >
                      <PageTurnImage
                        src={item.image}
                        alt={item[lang].name}
                        sizes="(max-width: 1024px) 50vw, 45vw"
                        className="aspect-[4/5] w-full"
                        imgClassName="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                    {item.badge === "deal" && (
                      <span
                        className="label pointer-events-none absolute top-2 left-2 bg-peony px-2 py-1 text-[11px] text-paper sm:top-3 sm:left-3 sm:text-[12px]"
                      >
                        {t.catalog.badges[item.badge]}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => addItem(buildCartPayload(item, size.key, lang))}
                      aria-label={`${c.edit.quickAdd}: ${item[lang].name} (${size.key})`}
                      className={`absolute right-2 bottom-2 flex h-11 min-w-11 items-center justify-center rounded-full px-3 shadow-[0_8px_24px_-10px_rgba(14,26,46,0.5)] transition-colors sm:right-3 sm:bottom-3 ${
                        qty > 0 ? "bg-midnight text-paper" : "bg-paper text-ink hover:bg-midnight hover:text-paper"
                      }`}
                    >
                      {qty > 0 ? (
                        <span className="tabular text-[14px] font-bold">{qty}</span>
                      ) : (
                        <Plus className="h-5 w-5 stroke-[1.5]" />
                      )}
                    </button>
                  </div>

                  {/* Fashion-credit caption */}
                  <button
                    type="button"
                    onClick={() => onInspect(item, size.key)}
                    className="mt-3 block w-full text-left lg:mt-4"
                  >
                    <span className="block font-display text-[18px] leading-[1.15] transition-colors group-hover:text-peony sm:text-[22px] lg:text-[26px]">
                      {item[lang].name}
                    </span>
                    <span className="mt-1.5 hidden text-[15px] leading-[1.45] text-ink-soft sm:line-clamp-2">
                      {item[lang].notes}
                    </span>
                    <span className="tabular mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[14px] sm:text-[15px]">
                      {deal ? (
                        <>
                          <span className="font-bold text-peony">{formatPrice(deal.price, lang)}</span>
                          <span className="text-ink-soft line-through">
                            {formatPrice(deal.originalPrice ?? deal.price, lang)}
                          </span>
                        </>
                      ) : (
                        <span className="font-bold">
                          {multi ? `${c.edit.from} ` : ""}
                          {formatPrice(from, lang)}
                        </span>
                      )}
                      {multi && (
                        <span className="hidden text-ink-soft sm:inline">
                          · {item.sizes.map((s) => s.key).join(" · ")}
                        </span>
                      )}
                    </span>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
