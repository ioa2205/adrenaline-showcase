"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, X } from "lucide-react";
import { BouquetItem, SizeKey } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildBouquetLineId, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { useIsClient } from "@/lib/useIsClient";

interface BouquetSheetProps {
  item: BouquetItem | null;
  initialSize: SizeKey;
  onClose: () => void;
}

export function BouquetSheet({ item, initialSize, onClose }: BouquetSheetProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity, openCart } = useCart();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const mounted = useIsClient();

  const [selectedSize, setSelectedSize] = useState<SizeKey>(initialSize);

  useEffect(() => {
    if (!item) return;
    queueMicrotask(() => setSelectedSize(initialSize));
  }, [item, initialSize]);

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
  }, [item, lockScroll, unlockScroll, onClose]);

  if (!mounted) return null;

  const activeSizeObj = item
    ? (item.sizes.find((s) => s.key === selectedSize) ?? item.sizes[1])
    : null;
  const stemsLabel = activeSizeObj
    ? lang === "ru"
      ? activeSizeObj.stemsRu
      : lang === "uz"
        ? activeSizeObj.stemsUz
        : activeSizeObj.stemsEn
    : "";
  const modalLineId = item ? buildBouquetLineId(item.id, selectedSize) : "";
  const modalQty = modalLineId ? getLineQuantity(modalLineId) : 0;

  const handleAdd = () => {
    if (!item || !activeSizeObj) return;
    addItem({
      lineId: modalLineId,
      kind: "bouquet",
      sourceId: item.id,
      sizeKey: activeSizeObj.key,
      name: item[lang].name,
      subtitle: item[lang].subtitle,
      image: item.image,
      unitPrice: activeSizeObj.price,
      sizeLabel: `${activeSizeObj.key} · ${stemsLabel}`,
    });
  };

  return createPortal(
    <AnimatePresence>
      {item && activeSizeObj && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex justify-end bg-[#171314]/55 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bouquet-sheet-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="flex h-full w-full max-w-xl flex-col bg-[#FAF7F2] text-[#171314] shadow-2xl"
          >
            {/* Fixed Top Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#171314]/[0.08] bg-[#FAF7F2]/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <span className="truncate text-[10px] uppercase tracking-[0.22em] text-[#665C5E] tabular-nums">
                № {item.plateNumber} · {item.latinName}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.archive.closeModal}
                className="flex h-9 w-9 shrink-0 items-center justify-center text-[#171314] transition-opacity hover:opacity-60"
              >
                <X className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              <div className="relative aspect-[4/4.3] w-full bg-[#F3EDE6]">
                <Image
                  src={item.image}
                  alt={item[lang].name}
                  fill
                  sizes="(max-width: 768px) 100vw, 576px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      id="bouquet-sheet-title"
                      className="font-display text-3xl font-normal tracking-[-0.01em] sm:text-4xl"
                    >
                      {item[lang].name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#665C5E]">
                      {item[lang].subtitle}
                    </p>
                  </div>

                  {/* Botanical Palette Swatches */}
                  <div
                    className="flex shrink-0 items-center gap-1.5 pt-2.5"
                    aria-label={t.archive.paletteLabel}
                  >
                    {item.paletteHex.map((hex) => (
                      <span
                        key={hex}
                        style={{ backgroundColor: hex }}
                        className="h-3 w-3 rounded-full shadow-[inset_0_0_0_1px_rgba(23,19,20,0.14)]"
                      />
                    ))}
                  </div>
                </div>

                {/* Hairline Botanical Specs Bar */}
                <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#171314]/[0.09] py-4 text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#665C5E]">
                      {t.archive.scentLabel}
                    </span>
                    <div
                      className="mt-2 flex items-center gap-1"
                      aria-label={`${item.scentLevel} / 5`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-[2px] w-3.5 ${
                            i < item.scentLevel
                              ? "bg-[#8C5E3E]"
                              : "bg-[#171314]/15"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#665C5E]">
                      {t.archive.heightLabel}
                    </span>
                    <span className="mt-1.5 block text-xs font-medium tabular-nums">
                      ~{item.stemHeightCm} {t.archive.cmUnit}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#665C5E]">
                      {t.archive.vaseLifeLabel}
                    </span>
                    <span className="mt-1.5 block text-xs font-medium tabular-nums">
                      {item.vaseLifeDays}+ {t.archive.daysUnit}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#171314]/85">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C5E3E]">
                      {t.archive.compositionTitle}
                    </p>
                    <p className="mt-1.5">{item[lang].composition}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C5E3E]">
                      {t.archive.floristNoteTitle}
                    </p>
                    <p className="mt-1.5">{item[lang].floristNote}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C5E3E]">
                      {t.archive.careTitle}
                    </p>
                    <p className="mt-1.5">{item[lang].careTip}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Purchase Dock */}
            <div className="shrink-0 border-t border-[#171314]/[0.08] bg-[#F3EDE6] px-5 py-4 sm:px-7 sm:py-5">
              <div className="grid grid-cols-3 gap-2">
                {item.sizes.map((sz) => {
                  const szStems =
                    lang === "ru"
                      ? sz.stemsRu
                      : lang === "uz"
                        ? sz.stemsUz
                        : sz.stemsEn;
                  const active = selectedSize === sz.key;
                  return (
                    <button
                      key={sz.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSize(sz.key)}
                      className={`flex flex-col items-start px-3 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-[#171314] text-[#FAF7F2]"
                          : "bg-[#FAF7F2] text-[#171314] hover:bg-[#EAE2D8]"
                      }`}
                    >
                      <span className="text-xs font-medium">{sz.key}</span>
                      <span
                        className={`mt-0.5 w-full truncate text-[10px] ${
                          active ? "text-[#FAF7F2]/75" : "text-[#665C5E]"
                        }`}
                      >
                        {szStems}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="font-display text-2xl font-normal whitespace-nowrap tabular-nums">
                  {formatPrice(activeSizeObj.price, lang)}
                </span>

                <div className="flex min-w-[190px] flex-1 items-center gap-2 sm:max-w-[290px]">
                  <div className="flex-1">
                    <QuantityStepper
                      qty={modalQty}
                      addLabel={t.archive.addToBag}
                      removeAriaLabel={t.archive.removeOne}
                      addAriaLabel={t.archive.addToBag}
                      onAdd={handleAdd}
                      onDecrement={() => updateQuantity(modalLineId, -1)}
                    />
                  </div>
                  {modalQty > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        openCart();
                      }}
                      className="inline-flex h-12 shrink-0 items-center gap-1.5 bg-[#8C5E3E] px-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[#171314] whitespace-nowrap"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
                      <span>{t.archive.goToBag}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
