"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import {
  BouquetCategory,
  BouquetItem,
  CATALOG,
  GIFT_ADDONS,
  GiftAddon,
  PriceTier,
  SizeKey,
} from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import {
  buildAddonLineId,
  buildBouquetLineId,
  useCart,
} from "@/context/CartContext";
import { QuantityStepper } from "@/components/QuantityStepper";

type CategoryFilter = "all" | BouquetCategory;
type BudgetFilter = "all" | PriceTier;

interface GalleryArchiveProps {
  onInspectBouquet: (item: BouquetItem, size: SizeKey) => void;
}

function priceMatchesBudget(price: number, budget: BudgetFilter): boolean {
  if (budget === "all") return true;
  if (budget === "under800") return price <= 800000;
  if (budget === "mid") return price > 800000 && price <= 1500000;
  return price > 1500000;
}

function pickSizeForBudget(
  item: BouquetItem,
  userPicked: SizeKey | undefined,
  budget: BudgetFilter
): SizeKey {
  if (budget === "all") return userPicked ?? "M";
  if (userPicked) {
    const found = item.sizes.find((s) => s.key === userPicked);
    if (found && priceMatchesBudget(found.price, budget)) return userPicked;
  }
  const preferredOrder: SizeKey[] =
    budget === "under800"
      ? ["S", "M", "L"]
      : budget === "mid"
        ? ["M", "S", "L"]
        : ["L", "M", "S"];
  for (const key of preferredOrder) {
    const sz = item.sizes.find((s) => s.key === key);
    if (sz && priceMatchesBudget(sz.price, budget)) return key;
  }
  return userPicked ?? "M";
}

export function GalleryArchive({ onInspectBouquet }: GalleryArchiveProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();

  const [category, setCategory] = useState<CategoryFilter>("all");
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>("all");
  const [sizesMap, setSizesMap] = useState<Record<string, SizeKey>>({});

  const filtered = useMemo(() => {
    return CATALOG.filter((item) => {
      const catOk = category === "all" || item.category === category;
      const budOk =
        budgetFilter === "all" ||
        item.sizes.some((sz) => priceMatchesBudget(sz.price, budgetFilter));
      return catOk && budOk;
    });
  }, [category, budgetFilter]);

  const setSize = (id: string, next: SizeKey) =>
    setSizesMap((prev) => ({ ...prev, [id]: next }));

  const addBouquet = (item: BouquetItem, sizeKey: SizeKey) => {
    const sz = item.sizes.find((s) => s.key === sizeKey) ?? item.sizes[1];
    const stems =
      lang === "ru" ? sz.stemsRu : lang === "uz" ? sz.stemsUz : sz.stemsEn;
    addItem({
      lineId: buildBouquetLineId(item.id, sizeKey),
      kind: "bouquet",
      sourceId: item.id,
      sizeKey,
      name: item[lang].name,
      subtitle: item[lang].subtitle,
      image: item.image,
      unitPrice: sz.price,
      sizeLabel: `${sizeKey} · ${stems}`,
    });
  };

  const addGiftAddon = (addon: GiftAddon) => {
    addItem({
      lineId: buildAddonLineId(addon.id),
      kind: "addon",
      sourceId: addon.id,
      addonIcon: addon.icon,
      name: addon[lang].name,
      subtitle: addon[lang].desc,
      image: addon.thumb,
      unitPrice: addon.price,
      sizeLabel: t.archive.addonsEyebrow,
    });
  };

  const categories: Array<{ id: CategoryFilter; label: string }> = [
    { id: "all", label: t.archive.categories.all },
    { id: "roses", label: t.archive.categories.roses },
    { id: "hydrangea", label: t.archive.categories.hydrangea },
    { id: "boxes", label: t.archive.categories.boxes },
    { id: "bridal", label: t.archive.categories.bridal },
  ];

  const budgets: Array<{ id: BudgetFilter; label: string }> = [
    { id: "all", label: t.archive.budgets.all },
    { id: "under800", label: t.archive.budgets.under800 },
    { id: "mid", label: t.archive.budgets.mid },
    { id: "grand", label: t.archive.budgets.grand },
  ];

  return (
    <section
      id="archive"
      className="relative border-t border-[#171314]/[0.08] bg-[#FAF7F2] py-24 text-[#171314] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C5E3E]">
              {t.archive.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.01em] sm:text-5xl">
              {t.archive.title}
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#665C5E] tabular-nums">
            {String(filtered.length).padStart(2, "0")} {t.archive.countSuffix}
          </span>
        </motion.div>

        {/* Quiet Hairline Category & Budget Navigation (Zero Boxy Pills) */}
        <div className="flex flex-col justify-between gap-4 border-y border-[#171314]/[0.08] py-4 lg:flex-row lg:items-center">
          <div className="no-scrollbar flex items-center gap-6 overflow-x-auto">
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={`relative shrink-0 py-1 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "font-medium text-[#171314]"
                      : "text-[#665C5E] hover:text-[#171314]"
                  }`}
                >
                  {cat.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-px bg-[#171314]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="no-scrollbar flex items-center gap-5 overflow-x-auto">
            {budgets.map((bud) => {
              const active = budgetFilter === bud.id;
              return (
                <button
                  key={bud.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBudgetFilter(bud.id)}
                  className={`relative shrink-0 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "font-medium text-[#8C5E3E]"
                      : "text-[#665C5E]/80 hover:text-[#171314]"
                  }`}
                >
                  {bud.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-px bg-[#8C5E3E]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unobstructed Museum Gallery Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center bg-[#F3EDE6] px-6 py-20 text-center">
            <p className="font-display text-2xl font-normal">
              {t.archive.emptyTitle}
            </p>
            <p className="mt-2 max-w-md text-sm text-[#665C5E]">
              {t.archive.emptyHint}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setBudgetFilter("all");
              }}
              className="mt-6 inline-flex items-center gap-2 bg-[#171314] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[#8C5E3E]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.archive.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-9 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const copy = item[lang];
              const sizeKey = pickSizeForBudget(
                item,
                sizesMap[item.id],
                budgetFilter
              );
              const sizeObj =
                item.sizes.find((s) => s.key === sizeKey) ?? item.sizes[1];
              const lineId = buildBouquetLineId(item.id, sizeKey);
              const qty = getLineQuantity(lineId);

              return (
                <motion.article
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onInspectBouquet(item, sizeKey)}
                      className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#F3EDE6] text-left"
                    >
                      <Image
                        src={item.image}
                        alt={copy.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-[#665C5E]/80">№ {item.plateNumber}</span>
                      {item.badge && (
                        <span className="text-[#8C5E3E]">
                          {t.archive.badges[item.badge]}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectBouquet(item, sizeKey)}
                        className="text-left font-display text-[26px] font-normal leading-tight tracking-[-0.01em] text-[#171314] transition-colors hover:text-[#8C5E3E]"
                      >
                        {copy.name}
                      </button>
                      <span className="shrink-0 font-mono text-xs text-[#171314] tabular-nums whitespace-nowrap">
                        {formatPrice(sizeObj.price, lang)}
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#665C5E]">
                      {copy.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[#171314]/[0.08] pt-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-4">
                        {item.sizes.map((sz) => {
                          const matches = priceMatchesBudget(
                            sz.price,
                            budgetFilter
                          );
                          return (
                            <button
                              key={sz.key}
                              type="button"
                              aria-pressed={sizeKey === sz.key}
                              onClick={() => setSize(item.id, sz.key)}
                              className={`pb-0.5 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                                sizeKey === sz.key
                                  ? "border-b border-[#171314] font-medium text-[#171314]"
                                  : matches
                                    ? "text-[#665C5E] hover:text-[#171314]"
                                    : "text-[#665C5E]/40 hover:text-[#171314]"
                              }`}
                            >
                              {sz.key}
                            </button>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspectBouquet(item, sizeKey)}
                        className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#665C5E] transition-colors hover:text-[#171314]"
                      >
                        {t.archive.inspectBtn}
                      </button>
                    </div>

                    <QuantityStepper
                      qty={qty}
                      addLabel={t.archive.addToBag}
                      inBagLabel={t.archive.inBagLabel}
                      removeAriaLabel={t.archive.removeOne}
                      addAriaLabel={t.archive.addToBag}
                      onAdd={() => addBouquet(item, sizeKey)}
                      onDecrement={() => updateQuantity(lineId, -1)}
                      compact
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Services de la Maison — Restrained Hairline Strip */}
        <div className="mt-24 bg-[#F3EDE6] p-7 sm:p-12">
          <div className="flex flex-col justify-between gap-2 border-b border-[#171314]/[0.09] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C5E3E]">
                {t.archive.addonsEyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-normal tracking-[-0.01em] sm:text-3xl">
                {t.archive.addonsTitle}
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {GIFT_ADDONS.map((addon, idx) => {
              const lineId = buildAddonLineId(addon.id);
              const qty = getLineQuantity(lineId);
              return (
                <div
                  key={addon.id}
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="text-[#665C5E]">0{idx + 1}</span>
                      <span className="text-[#8C5E3E]">
                        {addon.price === 0
                          ? t.archive.freeLabel
                          : formatPrice(addon.price, lang)}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-xl font-normal leading-snug text-[#171314]">
                      {addon[lang].name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#665C5E]">
                      {addon[lang].desc}
                    </p>
                  </div>

                  <div className="mt-6">
                    <QuantityStepper
                      qty={qty}
                      addLabel={t.archive.addToBag}
                      inBagLabel={t.archive.inBagLabel}
                      removeAriaLabel={t.archive.removeOne}
                      addAriaLabel={t.archive.addToBag}
                      onAdd={() => addGiftAddon(addon)}
                      onDecrement={() => updateQuantity(lineId, -1)}
                      compact
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
