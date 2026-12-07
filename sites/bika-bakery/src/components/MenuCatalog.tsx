"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Coffee, Plus } from "lucide-react";
import { CATALOG, MenuCategory, MenuItem } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildMenuLineId, useCart } from "@/context/CartContext";
import { QuantityStepper } from "@/components/QuantityStepper";

interface MenuCatalogProps {
  onInspectItem: (item: MenuItem, variantKey: string) => void;
}

const CATEGORY_ORDER: MenuCategory[] = ["cakes", "pastries", "bar", "savory"];

export function MenuCatalog({ onInspectItem }: MenuCatalogProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();

  const [activeCategory, setActiveCategory] = useState<MenuCategory>("cakes");
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});

  const categoryCounts = useMemo(() => {
    const counts: Record<MenuCategory, number> = {
      cakes: 0,
      pastries: 0,
      bar: 0,
      savory: 0,
    };
    CATALOG.forEach((item) => {
      counts[item.category] += 1;
    });
    return counts;
  }, []);

  const visibleItems = useMemo(
    () => CATALOG.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const featuredItems = useMemo(
    () => visibleItems.filter((item) => item.displayMode === "featured"),
    [visibleItems]
  );

  const ledgerItems = useMemo(
    () => visibleItems.filter((item) => item.displayMode === "ledger"),
    [visibleItems]
  );

  const leopardItem = useMemo(
    () => CATALOG.find((item) => item.id === "leopard-coffee"),
    []
  );

  const getVariant = (item: MenuItem) => {
    const key = selectedVariants[item.id];
    return item.variants.find((v) => v.key === key) ?? item.variants[0];
  };

  const getVariantLabel = (item: MenuItem, v: MenuItem["variants"][number]) =>
    lang === "ru" ? v.labelRu : lang === "uz" ? v.labelUz : v.labelEn;

  const isTwoColFeatured = featuredItems.length <= 2;

  return (
    <section
      id="menu"
      className="scroll-mt-20 bg-[#FBF7F4] py-20 text-[#211514] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header + Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#6E182B]/14 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B] sm:text-[11px]">
              {t.menu.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#231412] sm:text-5xl">
              {t.menu.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#6F5A57]">
              {t.menu.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.menu.title}
            className="grid grid-cols-2 gap-1.5 bg-[#F4ECE6] p-1.5 sm:flex sm:flex-wrap"
          >
            {CATEGORY_ORDER.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center justify-center gap-1.5 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors sm:px-4 ${
                    active
                      ? "bg-[#6E182B] font-medium text-[#FBF7F4]"
                      : "text-[#6F5A57] hover:text-[#211514]"
                  }`}
                >
                  <span>{t.menu.categories[cat]}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      active ? "text-[#F6E5E8]" : "text-[#6F5A57]/75"
                    }`}
                  >
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Thursday Signature Coffee Ritual Banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col items-start justify-between gap-4 bg-[#F6E5E8] p-5 sm:flex-row sm:items-center sm:px-7 sm:py-5"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#6E182B] text-[#FBF7F4]">
              <Coffee className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B]">
                {t.menu.thursdayBadge}
              </p>
              <p className="font-display text-lg font-medium text-[#231412] sm:text-xl">
                {t.menu.thursdayTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6F5A57] sm:text-sm">
                {t.menu.thursdayText}
              </p>
            </div>
          </div>

          {activeCategory !== "bar" ? (
            <button
              type="button"
              onClick={() => setActiveCategory("bar")}
              className="inline-flex shrink-0 items-center gap-1.5 bg-[#231412] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF7F4] transition-colors hover:bg-[#6E182B]"
            >
              <span>{t.menu.categories.bar}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            leopardItem && (
              <button
                type="button"
                onClick={() => {
                  const v = leopardItem.variants[0];
                  addItem({
                    lineId: buildMenuLineId(leopardItem.id, v.key),
                    kind: "menu",
                    sourceId: leopardItem.id,
                    variantKey: v.key,
                    name: leopardItem[lang].name,
                    subtitle: leopardItem[lang].subtitle,
                    image: leopardItem.image,
                    unitPrice: v.price,
                    variantLabel: getVariantLabel(leopardItem, v),
                  });
                }}
                className="inline-flex shrink-0 items-center gap-1.5 bg-[#6E182B] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF7F4] transition-colors hover:bg-[#541120]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.menu.thursdayAddBtn}</span>
              </button>
            )
          )}
        </motion.div>

        {/* Zero-Duplicate Featured Photo Grid */}
        <div
          className={`mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 ${
            isTwoColFeatured ? "lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          {featuredItems.map((item) => {
            const variant = getVariant(item);
            const lineId = buildMenuLineId(item.id, variant.key);
            const qty = getLineQuantity(lineId);
            const variantLabel = getVariantLabel(item, variant);

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between bg-[#F4ECE6] transition-colors duration-300 hover:bg-[#F6E5E8]/80"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onInspectItem(item, variant.key)}
                    className={`relative block w-full overflow-hidden bg-[#EADCD5] text-left ${
                      isTwoColFeatured ? "aspect-[16/10]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item[lang].name}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 480px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-[#FBF7F4]/94 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E182B] backdrop-blur-md">
                        {t.menu.badges[item.badge]}
                      </span>
                    )}
                  </button>

                  <div className="px-5 pt-4 pb-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectItem(item, variant.key)}
                        className="truncate text-left font-display text-xl font-medium tracking-tight text-[#231412] transition-colors hover:text-[#6E182B]"
                      >
                        {item[lang].name}
                      </button>
                      <span className="shrink-0 font-mono text-xs font-semibold tabular-nums whitespace-nowrap text-[#6E182B]">
                        {formatPrice(variant.price, lang)}
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 min-h-[2.4rem] text-xs leading-relaxed text-[#6F5A57]">
                      {item[lang].subtitle}
                    </p>

                    {item.macros && (
                      <p className="mt-2 inline-block bg-[#FBF7F4] px-2.5 py-1 font-mono text-[10px] text-[#231412]">
                        {item.macros[lang]}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-3 px-5 pt-2 pb-5">
                  <div className="flex flex-wrap gap-1.5">
                    {item.variants.map((v) => {
                      const label = getVariantLabel(item, v);
                      const active = variant.key === v.key;
                      return (
                        <button
                          key={v.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [item.id]: v.key,
                            }))
                          }
                          className={`px-2.5 py-1 font-mono text-[10px] transition-colors ${
                            active
                              ? "bg-[#231412] font-medium text-[#FBF7F4]"
                              : "bg-[#FBF7F4] text-[#6F5A57] hover:text-[#211514]"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  <QuantityStepper
                    qty={qty}
                    addLabel={t.menu.addToBag}
                    inBagLabel={t.menu.inBagLabel}
                    removeAriaLabel={t.menu.removeOne}
                    addAriaLabel={t.menu.addToBag}
                    onAdd={() =>
                      addItem({
                        lineId,
                        kind: "menu",
                        sourceId: item.id,
                        variantKey: variant.key,
                        name: item[lang].name,
                        subtitle: item[lang].subtitle,
                        image: item.image,
                        unitPrice: variant.price,
                        variantLabel,
                      })
                    }
                    onDecrement={() => updateQuantity(lineId, -1)}
                    compact
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Hairline-Divided Atelier Counter Ledger (prevents duplicate photo grids) */}
        {ledgerItems.length > 0 && (
          <div className="mt-10 bg-[#F4ECE6] p-5 sm:p-7">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B]">
              {t.menu.ledgerTitle}
            </p>
            <div className="grid grid-cols-1 gap-x-10 divide-y divide-[#6E182B]/12 md:grid-cols-2 md:divide-y-0">
              {ledgerItems.map((item) => {
                const variant = getVariant(item);
                const lineId = buildMenuLineId(item.id, variant.key);
                const qty = getLineQuantity(lineId);
                const variantLabel = getVariantLabel(item, variant);

                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 py-4 md:border-t md:border-[#6E182B]/12"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onInspectItem(item, variant.key)}
                          className="text-left font-display text-lg font-medium text-[#231412] transition-colors hover:text-[#6E182B]"
                        >
                          {item[lang].name}
                        </button>
                        <span className="shrink-0 font-mono text-xs font-semibold tabular-nums whitespace-nowrap text-[#6E182B]">
                          {formatPrice(variant.price, lang)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#6F5A57]">
                        {item[lang].subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {item.variants.map((v) => {
                          const label = getVariantLabel(item, v);
                          const active = variant.key === v.key;
                          return (
                            <button
                              key={v.key}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setSelectedVariants((prev) => ({
                                  ...prev,
                                  [item.id]: v.key,
                                }))
                              }
                              className={`px-2.5 py-1 font-mono text-[10px] transition-colors ${
                                active
                                  ? "bg-[#231412] font-medium text-[#FBF7F4]"
                                  : "bg-[#FBF7F4] text-[#211514] hover:bg-[#F6E5E8]"
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="w-full sm:w-44">
                        <QuantityStepper
                          qty={qty}
                          addLabel={t.menu.addToBag}
                          inBagLabel={t.menu.inBagLabel}
                          removeAriaLabel={t.menu.removeOne}
                          addAriaLabel={t.menu.addToBag}
                          onAdd={() =>
                            addItem({
                              lineId,
                              kind: "menu",
                              sourceId: item.id,
                              variantKey: variant.key,
                              name: item[lang].name,
                              subtitle: item[lang].subtitle,
                              image: item.image,
                              unitPrice: variant.price,
                              variantLabel,
                            })
                          }
                          onDecrement={() => updateQuantity(lineId, -1)}
                          compact
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <p className="mt-6 font-mono text-[11px] text-[#6F5A57]">
          * {t.menu.onRequestNote}
        </p>
      </div>
    </section>
  );
}
