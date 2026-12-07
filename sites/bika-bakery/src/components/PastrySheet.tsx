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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#231412]/65 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pastry-sheet-title"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="grid max-h-[90svh] w-full max-w-3xl grid-cols-1 overflow-y-auto bg-[#FBF7F4] text-[#211514] shadow-2xl md:grid-cols-2"
          >
            {/* Image */}
            <div className="relative aspect-[4/3] w-full bg-[#F4ECE6] md:aspect-auto md:min-h-[420px]">
              <Image
                src={item.image}
                alt={item[lang].name}
                fill
                sizes="(max-width: 768px) 92vw, 400px"
                className="object-cover"
              />
              {item.badge && (
                <span className="absolute top-4 left-4 bg-[#F6E5E8]/95 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E182B]">
                  {t.menu.badges[item.badge]}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B]">
                      {t.menu.categories[item.category]}
                    </p>
                    <h2
                      id="pastry-sheet-title"
                      className="mt-1 font-display text-2xl font-medium text-[#231412] sm:text-3xl"
                    >
                      {item[lang].name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={t.sheet.close}
                    className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#EDE2DA] text-[#211514] transition-colors hover:bg-[#6E182B] hover:text-[#FBF7F4]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#6F5A57]">
                  {item[lang].story}
                </p>

                {item.macros && (
                  <div className="mt-4 bg-[#F6E5E8] px-3.5 py-2.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6E182B]">
                      {t.sheet.macrosLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-[#231412]">
                      {item.macros[lang]}
                    </p>
                  </div>
                )}

                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F5A57]">
                    {t.sheet.tastingNotes}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {item[lang].tastingNotes.map((note) => (
                      <li
                        key={note}
                        className="flex items-center gap-2 text-xs text-[#211514]"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#6E182B]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F5A57]">
                    {t.sheet.chooseVariant}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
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
                          className={`px-3 py-2 font-mono text-[11px] transition-colors ${
                            active
                              ? "bg-[#231412] font-medium text-[#FBF7F4]"
                              : "bg-[#EDE2DA] text-[#211514] hover:bg-[#E4D5CB]"
                          }`}
                        >
                          {label} · {formatPrice(v.price, lang)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#6E182B]/12 pt-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6F5A57]">
                    {lang === "ru"
                      ? activeVariant.labelRu
                      : lang === "uz"
                        ? activeVariant.labelUz
                        : activeVariant.labelEn}
                  </span>
                  <span className="font-display text-2xl font-medium tabular-nums text-[#6E182B]">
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
