"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { MenuItem } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildMenuLineId, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { useIsClient } from "@/lib/useIsClient";

interface PastrySheetProps {
  item: MenuItem | null;
  initialVariantKey: string;
  onClose: () => void;
}

export function PastrySheet({
  item,
  initialVariantKey,
  onClose,
}: PastrySheetProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const mounted = useIsClient();

  const [selectedOverride, setSelectedOverride] = useState<{
    itemId: string;
    key: string;
  } | null>(null);

  const variantKey =
    item && selectedOverride?.itemId === item.id
      ? selectedOverride.key
      : initialVariantKey;

  useEffect(() => {
    if (!item) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [item, onClose, lockScroll, unlockScroll]);

  if (!mounted) return null;

  const activeVariant =
    item?.variants.find((v) => v.key === variantKey) ?? item?.variants[0];
  const lineId =
    item && activeVariant ? buildMenuLineId(item.id, activeVariant.key) : "";
  const qty = lineId ? getLineQuantity(lineId) : 0;

  return createPortal(
    <AnimatePresence>
      {item && activeVariant && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-cocoa/60 backdrop-blur-[3px] sm:items-center sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pastry-sheet-title"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="grid max-h-[92svh] w-full max-w-4xl grid-cols-1 overflow-y-auto overscroll-contain bg-porcelain text-ink md:grid-cols-2"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] w-full bg-cream md:aspect-auto md:min-h-[520px]">
              <Image
                src={item.image}
                alt={item[lang].name}
                fill
                sizes="(max-width: 768px) 92vw, 400px"
                className="object-cover"
              />
              {item.badge && (
                <span className="absolute top-4 left-4 bg-porcelain/90 px-3 py-1.5 text-[13px] text-claret">
                  {t.menu.badges[item.badge]}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between p-6 sm:p-10">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[14px] text-claret/75">
                      {t.menu.categories[item.category]}
                    </p>
                    <h2
                      id="pastry-sheet-title"
                      className="f-semi mt-2 text-[34px] leading-[1.02] font-[380] text-claret sm:text-[44px]"
                    >
                      {item[lang].name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={t.sheet.close}
                    className="-mt-1 -mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-claret hover:text-porcelain"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-4 text-[15px] leading-[1.6] text-ink/75">
                  {item[lang].story}
                </p>

                {item.macros && (
                  <div className="mt-5 bg-blush px-4 py-3">
                    <p className="text-[13px] text-claret/75">
                      {t.sheet.macrosLabel}
                    </p>
                    <p className="mt-0.5 text-[14px] text-ink">
                      {item.macros[lang]}
                    </p>
                  </div>
                )}

                <div className="mt-5">
                  <p className="text-[13px] text-muted">
                    {t.sheet.tastingNotes}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {item[lang].tastingNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-center gap-2.5 text-[14px] text-ink"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-claret" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-[13px] text-muted">
                    {t.sheet.chooseVariant}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.variants.map((v) => {
                      const label =
                        lang === "ru"
                          ? v.labelRu
                          : lang === "uz"
                            ? v.labelUz
                            : v.labelEn;
                      const active = activeVariant.key === v.key;
                      return (
                        <button
                          key={v.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setSelectedOverride({ itemId: item.id, key: v.key })
                          }
                          className={`min-h-10 px-4 py-2 text-[14px] tabular transition-colors duration-300 ${
                            active
                              ? "bg-claret text-porcelain"
                              : "bg-cream text-ink hover:bg-blush"
                          }`}
                        >
                          {label} · {formatPrice(v.price, lang)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="relative mt-8 pt-6">
                <span className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-[14px] text-muted">
                    {lang === "ru"
                      ? activeVariant.labelRu
                      : lang === "uz"
                        ? activeVariant.labelUz
                        : activeVariant.labelEn}
                  </span>
                  <span className="f-semi text-[30px] font-[400] tabular text-claret">
                    {formatPrice(activeVariant.price, lang)}
                  </span>
                </div>

                <QuantityStepper
                  qty={qty}
                  addLabel={t.sheet.addToBag}
                  inBagLabel={t.menu.inBagLabel}
                  removeAriaLabel={t.menu.removeOne}
                  addAriaLabel={t.sheet.addToBag}
                  onAdd={() => {
                    const label =
                      lang === "ru"
                        ? activeVariant.labelRu
                        : lang === "uz"
                          ? activeVariant.labelUz
                          : activeVariant.labelEn;
                    addItem({
                      lineId,
                      kind: "menu",
                      sourceId: item.id,
                      variantKey: activeVariant.key,
                      name: item[lang].name,
                      subtitle: item[lang].subtitle,
                      image: item.image,
                      unitPrice: activeVariant.price,
                      variantLabel: label,
                    });
                  }}
                  onDecrement={() => updateQuantity(lineId, -1)}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
