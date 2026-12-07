"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { BRAND } from "@/data/brand";
import { EditionItem, SizeKey } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { ISSUE_COPY } from "@/data/issue";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildEditionLineId, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { EASE_OUT } from "@/components/ui";
import { buildCartPayload, getSize, getStems } from "@/lib/edition";
import { useIsClient } from "@/lib/useIsClient";

interface EditionSheetProps {
  edition: EditionItem | null;
  initialSize: SizeKey;
  onClose: () => void;
}

function SheetBody({
  edition,
  initialSize,
  onClose,
}: {
  edition: EditionItem;
  initialSize: SizeKey;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const c = ISSUE_COPY[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();

  const [sizeKey, setSizeKey] = useState<SizeKey>(initialSize);
  const size = getSize(edition, sizeKey);
  const lineId = buildEditionLineId(edition.id, size.key);
  const qty = getLineQuantity(lineId);
  const copy = edition[lang];

  const askHref = `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(
    `${t.sheet.askSalonBtn}: ${copy.name} (${size.key})`
  )}`;

  return (
    <motion.aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="edition-sheet-title"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      onClick={(e) => e.stopPropagation()}
      data-lenis-prevent
      className="relative flex h-full w-full max-w-[480px] flex-col bg-paper text-ink shadow-[0_0_80px_-20px_rgba(14,26,46,0.5)]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={c.masthead.close}
        className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center bg-paper/90 backdrop-blur-sm transition-colors hover:text-peony"
      >
        <X className="h-5 w-5 stroke-[1.4]" />
      </button>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="relative aspect-[4/5] max-h-[52svh] w-full bg-paper-deep">
          <Image
            src={edition.image}
            alt={copy.name}
            fill
            sizes="(max-width: 480px) 100vw, 480px"
            className="object-cover"
          />
          {edition.badge === "deal" && (
            <span
              className="label absolute bottom-3 left-3 bg-peony px-2.5 py-1.5 text-paper"
            >
              {t.catalog.badges[edition.badge]}
            </span>
          )}
        </div>

        <div className="space-y-7 px-5 pt-6 pb-8 sm:px-7">
          <div>
            <h2 id="edition-sheet-title" className="font-display text-[32px] leading-[1.05]">
              {copy.name}
            </h2>
            <p className="mt-2 text-[16px] text-ink-soft italic">{copy.subtitle}</p>
            <p className="mt-4 text-[16px] leading-[1.6]">{copy.description}</p>
          </div>

          {edition.sizes.length > 1 && (
            <div>
              <p className="label mb-2 text-ink-soft">{t.sheet.sizeLabel}</p>
              <div className="grid grid-cols-3 gap-1.5">
                {edition.sizes.map((s) => {
                  const active = s.key === size.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSizeKey(s.key)}
                      className={`px-3 py-2.5 text-left transition-colors ${
                        active ? "bg-midnight text-paper" : "bg-porcelain text-ink hover:bg-paper-deep"
                      }`}
                    >
                      <span className="block font-display text-[20px] leading-none">{s.key}</span>
                      <span className={`mt-1.5 block text-[13px] leading-[1.3] ${active ? "text-paper/75" : "text-ink-soft"}`}>
                        {getStems(s, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <dl className="space-y-4 border-t border-ink/10 pt-6 text-[15px] leading-[1.5]">
            <div>
              <dt className="label text-ink-soft">{t.sheet.notesLabel}</dt>
              <dd className="mt-1.5">{copy.notes}</dd>
            </div>
            <div>
              <dt className="label text-ink-soft">{t.sheet.kitTitle}</dt>
              <dd className="mt-1.5">{t.sheet.kitItems.join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="shrink-0 bg-paper-deep px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <span className="min-w-0 truncate text-[14px] text-ink-soft">
            <span className="font-semibold text-ink">{size.key}</span> · {getStems(size, lang)}
          </span>
          <span className="tabular flex items-baseline gap-2 whitespace-nowrap">
            {size.originalPrice && (
              <span className="text-[14px] text-ink-soft line-through">{formatPrice(size.originalPrice, lang)}</span>
            )}
            <span className="font-display text-[26px]">{formatPrice(size.price, lang)}</span>
          </span>
        </div>
        <div className="flex gap-2">
          <div className="min-w-0 flex-1">
            <QuantityStepper
              qty={qty}
              addLabel={t.catalog.addToBag}
              inBagLabel={t.catalog.inBagLabel}
              removeAriaLabel={t.catalog.removeOne}
              addAriaLabel={t.catalog.addToBag}
              onAdd={() => addItem(buildCartPayload(edition, size.key, lang))}
              onDecrement={() => updateQuantity(lineId, -1)}
            />
          </div>
          <a
            href={askHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.sheet.askSalonBtn}
            title={t.sheet.askSalonBtn}
            className="flex h-12 w-12 shrink-0 items-center justify-center bg-porcelain transition-colors hover:text-peony"
          >
            <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
          </a>
        </div>
      </div>
    </motion.aside>
  );
}

export function EditionSheet({ edition, initialSize, onClose }: EditionSheetProps) {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const mounted = useIsClient();
  const open = Boolean(edition);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, onClose, lockScroll, unlockScroll]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {edition && (
        <motion.div
          key="sheet"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[72] flex justify-end bg-midnight/50"
        >
          <SheetBody
            key={`${edition.id}-${initialSize}`}
            edition={edition}
            initialSize={initialSize}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
