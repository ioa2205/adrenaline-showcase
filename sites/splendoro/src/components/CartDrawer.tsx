"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  Copy,
  Minus,
  Phone,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { BRAND, formatDisplayDate, getOffsetIsoDate } from "@/data/brand";
import { CATALOG, formatUZS } from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "./SmoothScrollProvider";

type FulfillmentType = "pickup" | "tashkent" | "regional";
type PaymentType = "click" | "payme" | "card" | "cash";

export function CartDrawer() {
  const { lang, t } = useLanguage();
  const {
    items,
    isOpen,
    closeBag,
    updateQuantity,
    switchItemSize,
    removeItem,
    clearCart,
    subtotal,
    totalCount,
    hasFrozenItem,
    hasGrandTin,
  } = useCart();
  const { lockScroll, unlockScroll } = useSmoothScroll();

  const [mounted, setMounted] = useState(false);
  const [fulfillment, setFulfillment] = useState<FulfillmentType>("pickup");
  const [minDate, setMinDate] = useState("2026-12-03");
  const [date, setDate] = useState("2026-12-03");
  const [timeWindow, setTimeWindow] = useState("15:00");
  const [payment, setPayment] = useState<PaymentType>("click");
  const [giftNote, setGiftNote] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
    setMinDate(getOffsetIsoDate(0));
    setDate(getOffsetIsoDate(1));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [isOpen, closeBag, lockScroll, unlockScroll]);

  const buildOrderMessage = (): string => {
    const labels = t.cart.telegramLabels;
    const lines = items.map((item, index) => {
      if (item.kind === "single" && item.dessertId) {
        const d = CATALOG.find((c) => c.id === item.dessertId);
        const name = d ? d.copy[lang].name : item.dessertId;
        const sizeLabel = t.collection.sizes[item.size].name;
        return `${index + 1}. ${name} (${sizeLabel}) × ${item.quantity} = ${formatUZS(
          item.unitPrice * item.quantity
        )}`;
      }
      const setTitle = item.setTitle ? item.setTitle[lang] : t.cart.setLabel;
      const flavorNames = (item.setFlavorIds || [])
        .map((fid) => CATALOG.find((c) => c.id === fid)?.copy[lang].name || fid)
        .join(", ");
      const notePart = item.giftNote
        ? ` [${labels.card}: ${item.giftNote}]`
        : "";
      return `${index + 1}. ${setTitle} [${flavorNames}] × ${item.quantity} = ${formatUZS(
        item.unitPrice * item.quantity
      )}${notePart}`;
    });

    const fulfillmentText = t.cart.fulfillmentOptions[fulfillment].title;
    const paymentText = t.cart.paymentOptions[payment];

    return [
      labels.header,
      ``,
      ...lines,
      ``,
      `${labels.subtotal}: ${formatUZS(subtotal)}`,
      `${labels.fulfillment}: ${fulfillmentText}`,
      `${labels.dateTime}: ${formatDisplayDate(date)}, ${timeWindow || "10:00–22:00"}`,
      `${labels.payment}: ${paymentText}`,
      giftNote.trim() ? `${labels.note}: ${giftNote.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
  };

  const copySummary = async (): Promise<string> => {
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard blocked in restricted context
    }
    return msg;
  };

  const handleTelegramCheckout = async () => {
    const msg = await copySummary();
    const url = `${BRAND.telegramUrl}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[75] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeBag}
            className="fixed inset-0 bg-[#120E0C]/68 backdrop-blur-xs"
          />

          {/* Borderless Velvet Drawer */}
          <motion.aside
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={t.cart.title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[100dvh] w-full max-w-lg flex-col bg-[#FAF7F0] text-[#1C1917] shadow-[-24px_0_70px_rgba(18,14,12,0.34)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C5A059]/20 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-[#9E7B3B]" />
                <h2 className="font-editorial text-2xl font-normal">
                  {t.cart.title}{" "}
                  <span className="price-figure text-lg text-[#665E56]">
                    ({totalCount})
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-4">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] uppercase tracking-[0.16em] text-[#665E56] hover:text-[#1C1917] cursor-pointer"
                  >
                    {t.cart.clearAll}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeBag}
                  aria-label={t.collection.closeModal}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE8D9] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F5EFE4] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
            >
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-14 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#C5A059]/70 stroke-[1.2]" />
                  <p className="mt-4 font-editorial text-2xl text-[#1C1917]">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#665E56]">
                    {t.cart.emptySub}
                  </p>
                  <a
                    href="#collection"
                    onClick={closeBag}
                    className="mt-6 rounded-full bg-[#1C1917] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F5EFE4]"
                  >
                    {t.cart.browseBtn}
                  </a>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <div className="divide-y divide-[#C5A059]/15 border-b border-[#C5A059]/20 pb-5 space-y-4">
                    <AnimatePresence initial={false}>
                      {items.map((item) => {
                        const dessert =
                          item.kind === "single" && item.dessertId
                            ? CATALOG.find((c) => c.id === item.dessertId)
                            : undefined;
                        const thumb =
                          dessert?.image ||
                          (item.setFlavorIds?.[0]
                            ? CATALOG.find(
                                (c) => c.id === item.setFlavorIds?.[0]
                              )?.image
                            : undefined) ||
                          "/images/hero-tin.jpg";

                        const title = dessert
                          ? dessert.copy[lang].name
                          : item.setTitle?.[lang] || t.cart.setLabel;

                        const canSwitchSize =
                          dessert && dessert.availableSizes.length > 1;

                        return (
                          <motion.div
                            key={item.lineId}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.25 }}
                            className="flex gap-4 pt-4 first:pt-0 overflow-hidden"
                          >
                            <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#EFE8D9]">
                              <Image
                                src={thumb}
                                alt={title}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </div>

                            <div className="flex flex-1 flex-col justify-between">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <p className="font-editorial text-xl font-medium text-[#1C1917]">
                                    {title}
                                  </p>
                                  {item.kind === "set" && item.setFlavorIds && (
                                    <p className="mt-0.5 text-[11px] text-[#665E56]">
                                      {item.setFlavorIds
                                        .map(
                                          (fid) =>
                                            CATALOG.find((c) => c.id === fid)
                                              ?.copy[lang].name || fid
                                        )
                                        .join(" · ")}
                                    </p>
                                  )}
                                  {item.giftNote && (
                                    <p className="mt-0.5 text-[11px] italic text-[#9E7B3B]">
                                      «{item.giftNote}»
                                    </p>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => removeItem(item.lineId)}
                                  aria-label={t.ui.removeFromOrder}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#665E56] hover:bg-[#EFE8D9] hover:text-[#1C1917] cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <div className="inline-flex items-center rounded-full bg-[#EFE8D9] px-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateQuantity(item.lineId, -1)
                                      }
                                      className="inline-flex h-8 w-8 items-center justify-center text-[#665E56] hover:text-[#1C1917] cursor-pointer"
                                      aria-label="-1"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="px-2 text-xs price-figure">
                                      {item.quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateQuantity(item.lineId, 1)
                                      }
                                      className="inline-flex h-8 w-8 items-center justify-center text-[#665E56] hover:text-[#1C1917] cursor-pointer"
                                      aria-label="+1"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>

                                  {canSwitchSize && dessert && (
                                    <div className="inline-flex rounded-full bg-[#EFE8D9] p-0.5">
                                      {dessert.availableSizes.map((sz) => (
                                        <button
                                          key={sz}
                                          type="button"
                                          onClick={() =>
                                            switchItemSize(item.lineId, sz)
                                          }
                                          className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.1em] cursor-pointer ${
                                            item.size === sz
                                              ? "bg-[#1C1917] text-[#F5EFE4]"
                                              : "text-[#665E56]"
                                          }`}
                                        >
                                          {t.collection.sizes[sz].name}
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>

                                <span className="price-figure text-sm text-[#1C1917]">
                                  {formatUZS(item.unitPrice * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Fulfillment Selection */}
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]">
                      {t.cart.fulfillmentLabel}
                    </p>
                    <div className="space-y-2">
                      {(["pickup", "tashkent", "regional"] as const).map(
                        (opt) => {
                          const active = fulfillment === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFulfillment(opt)}
                              className={`w-full px-4 py-3 text-left transition-all cursor-pointer ${
                                active
                                  ? "bg-[#1C1917] text-[#F5EFE4]"
                                  : "bg-[#EFE8D9]/75 text-[#1C1917] hover:bg-[#EAE1CF]"
                              }`}
                            >
                              <p className="text-xs font-medium">
                                {t.cart.fulfillmentOptions[opt].title}
                              </p>
                              <p
                                className={`mt-0.5 text-[11px] ${
                                  active
                                    ? "text-[#F5EFE4]/75"
                                    : "text-[#665E56]"
                                }`}
                              >
                                {t.cart.fulfillmentOptions[opt].desc}
                              </p>
                            </button>
                          );
                        }
                      )}
                    </div>

                    {fulfillment === "tashkent" && (
                      <p className="bg-[#EFE8D9]/65 p-3.5 text-[11px] text-[#665E56]">
                        {t.cart.tashkentFeeNote}
                      </p>
                    )}

                    {fulfillment === "regional" && (
                      <div className="bg-[#EFE3CA] p-4 text-[11px] leading-relaxed text-[#1C1917] space-y-1.5">
                        <p className="flex items-center gap-1.5 font-semibold text-[#9E7B3B]">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                          <span>{t.cart.regionalAdvisoryTitle}</span>
                        </p>
                        {hasGrandTin && <p>· {t.cart.regionalGrandWarning}</p>}
                        {hasFrozenItem && (
                          <p>· {t.cart.regionalFrozenWarning}</p>
                        )}
                        <p>· {t.cart.regionalGeneralNote}</p>
                      </div>
                    )}
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#665E56]">
                        {t.cart.dateLabel}
                      </label>
                      <input
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1 w-full border-b border-[#C5A059]/40 bg-[#EFE8D9]/55 px-3 py-2 text-xs price-figure focus:border-[#1C1917] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium uppercase tracking-[0.16em] text-[#665E56]">
                        {t.cart.timeLabel}
                      </label>
                      <input
                        type="time"
                        min="10:00"
                        max="22:00"
                        value={timeWindow}
                        onChange={(e) => setTimeWindow(e.target.value)}
                        className="mt-1 w-full border-b border-[#C5A059]/40 bg-[#EFE8D9]/55 px-3 py-2 text-xs price-figure focus:border-[#1C1917] focus:outline-none"
                      />
                    </div>
                  </div>
                  <p className="-mt-3 text-[11px] text-[#9E7B3B]">
                    {t.cart.timeWindowHint}
                  </p>

                  {/* Payment Preference */}
                  <div className="space-y-2">
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]">
                      {t.cart.paymentLabel}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {(["click", "payme", "card", "cash"] as const).map(
                        (pm) => (
                          <button
                            key={pm}
                            type="button"
                            onClick={() => setPayment(pm)}
                            className={`px-3 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                              payment === pm
                                ? "bg-[#1C1917] text-[#F5EFE4]"
                                : "bg-[#EFE8D9]/75 text-[#1C1917] hover:bg-[#EAE1CF]"
                            }`}
                          >
                            {t.cart.paymentOptions[pm]}
                          </button>
                        )
                      )}
                    </div>
                    <p className="text-[11px] text-[#665E56]">
                      {t.cart.paymentConfirmNote}
                    </p>
                  </div>

                  {/* Gift Note */}
                  <div>
                    <label
                      htmlFor="bag-gift-note"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]"
                    >
                      {t.cart.giftNoteLabel}
                    </label>
                    <textarea
                      id="bag-gift-note"
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder={t.cart.giftNotePlaceholder}
                      className="mt-1.5 w-full border-b border-[#C5A059]/40 bg-[#EFE8D9]/55 px-3 py-2 text-xs text-[#1C1917] placeholder:text-[#665E56]/55 focus:border-[#1C1917] focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Actions */}
            {items.length > 0 && (
              <div className="bg-[#EFE8D9]/85 px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#665E56]">
                    {t.cart.subtotalLabel}
                  </span>
                  <span className="price-figure text-xl text-[#1C1917]">
                    {formatUZS(subtotal)}
                  </span>
                </div>

                {copied && (
                  <p className="flex items-center gap-1.5 text-xs text-[#9E7B3B]">
                    <Check className="h-3.5 w-3.5" />
                    <span>{t.cart.copiedConfirm}</span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleTelegramCheckout}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5EFE4] transition-all hover:bg-[#120E0C] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5 text-[#D6B572]" />
                  <span>{t.cart.sendTelegramBtn}</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={copySummary}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#FAF7F0] py-2.5 text-[11px] font-medium text-[#1C1917] hover:bg-[#EAE1CF] cursor-pointer"
                  >
                    <Copy className="h-3 w-3 text-[#9E7B3B]" />
                    <span>{t.cart.copyBtn}</span>
                  </button>

                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#FAF7F0] py-2.5 text-[11px] font-medium text-[#1C1917] hover:bg-[#EAE1CF]"
                  >
                    <Phone className="h-3 w-3 text-[#9E7B3B]" />
                    <span className="price-figure">{t.cart.callBtn}</span>
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
