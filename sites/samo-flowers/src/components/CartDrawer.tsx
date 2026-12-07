"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Check,
  Copy,
  EyeOff,
  Feather,
  Gem,
  Minus,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { BRAND } from "@/data/brand";
import { GIFT_ADDONS, LAB_MOODS } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import {
  CartItem,
  resolveCartItemDisplay,
  useCart,
} from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useIsClient } from "@/lib/useIsClient";

function getTashkentTodayIso(): string {
  const now = new Date();
  const tashkentMs = now.getTime() + 5 * 60 * 60 * 1000;
  const d = new Date(tashkentMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function CartItemThumb({ item, alt }: { item: CartItem; alt: string }) {
  if (item.kind === "addon") {
    const iconKind =
      item.addonIcon ??
      GIFT_ADDONS.find((a) => a.id === (item.sourceId ?? item.lineId.split("__")[1]))
        ?.icon ??
      "card";
    return (
      <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center bg-[#F3EDE6]">
        {iconKind === "card" && <Feather className="h-4 w-4 stroke-[1.5] text-[#3B5648]" />}
        {iconKind === "camera" && <Camera className="h-4 w-4 stroke-[1.5] text-[#8C5E3E]" />}
        {iconKind === "bag" && <ShoppingBag className="h-4 w-4 stroke-[1.5] text-[#171314]" />}
        {iconKind === "gem" && <Gem className="h-4 w-4 stroke-[1.5] text-[#8C5E3E]" />}
      </div>
    );
  }

  if (item.kind === "custom") {
    const mood = LAB_MOODS.find(
      (m) => m.id === (item.labMeta?.moodId ?? item.lineId.split("__")[1])
    );
    const primary = mood?.primaryHex ?? "#8C1D2D";
    const secondary = mood?.secondaryHex ?? "#F2D1D1";
    return (
      <div
        className="relative flex h-20 w-16 shrink-0 flex-col items-center justify-center overflow-hidden bg-[#171314]"
        aria-label={alt}
      >
        <div
          style={{
            background: `radial-gradient(circle at 45% 40%, ${secondary} 0%, ${primary} 75%)`,
          }}
          className="h-9 w-9 rounded-full"
        />
        <span className="mt-1.5 text-[8px] uppercase tracking-[0.2em] text-[#FAF7F2]/65">
          SAMO
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#F3EDE6]">
      <Image
        src={item.image}
        alt={alt}
        fill
        sizes="64px"
        className="object-cover"
      />
    </div>
  );
}

export function CartDrawer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
  } = useCart();
  const { lockScroll, unlockScroll, scrollToHash } = useSmoothScroll();
  const mounted = useIsClient();

  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">(
    "delivery"
  );
  const [address, setAddress] = useState("");
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [dateChoice, setDateChoice] = useState<"today" | "tomorrow" | "custom">(
    "today"
  );
  const [customDate, setCustomDate] = useState("");
  const [slotIdx, setSlotIdx] = useState(0);
  const [anonymous, setAnonymous] = useState(false);
  const [photoBefore, setPhotoBefore] = useState(true);
  const [cardNote, setCardNote] = useState("");
  const [paymentIdx, setPaymentIdx] = useState(0);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const errorRef = useRef<HTMLParagraphElement>(null);
  const minDateIso = mounted ? getTashkentTodayIso() : undefined;

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [isOpen, closeCart, lockScroll, unlockScroll]);

  const buildOrderSummary = () => {
    const studioHandle = BRAND.telegramMainHandle;
    const chosenDate =
      dateChoice === "today"
        ? t.cart.todayLabel
        : dateChoice === "tomorrow"
          ? t.cart.tomorrowLabel
          : customDate.trim() || t.cart.customDateLabel;
    const chosenSlot = t.cart.slots[slotIdx] ?? t.cart.slots[0];
    const chosenPayment = t.cart.payments[paymentIdx] ?? t.cart.payments[0];

    const lines = items.map((it, idx) => {
      const display = resolveCartItemDisplay(it, lang);
      const priceStr =
        it.unitPrice === 0
          ? t.archive.freeLabel
          : formatPrice(it.unitPrice * it.quantity, lang);
      return `${idx + 1}. ${display.name}${
        display.sizeLabel ? ` (${display.sizeLabel})` : ""
      } × ${it.quantity} — ${priceStr}${
        it.giftNote
          ? `\n   [${t.cart.customItemCardPrefix}]: "${it.giftNote}"`
          : ""
      }`;
    });

    return [
      `${t.cart.orderHeader} (${studioHandle})`,
      "──────────────────",
      ...lines,
      "──────────────────",
      `${t.cart.orderTotal}: ${formatPrice(subtotal, lang)}`,
      `${t.cart.orderFulfillment}: ${
        fulfillment === "delivery"
          ? t.cart.deliveryOption
          : t.cart.pickupOption
      }`,
      fulfillment === "delivery" && address.trim()
        ? `${t.cart.orderAddress}: ${address.trim()}`
        : null,
      recipient.trim()
        ? `${t.cart.orderRecipient}: ${recipient.trim()}`
        : null,
      phone.trim() ? `${t.cart.orderPhone}: ${phone.trim()}` : null,
      `${t.cart.orderWhen}: ${chosenDate}, ${chosenSlot}`,
      `${t.cart.orderPayment}: ${chosenPayment}`,
      anonymous ? `${t.cart.orderOption}: ${t.cart.anonymousToggle}` : null,
      photoBefore ? `${t.cart.orderOption}: ${t.cart.photoBeforeToggle}` : null,
      cardNote.trim() ? `${t.cart.orderCardNote}: "${cardNote.trim()}"` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const validate = (): string | null => {
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 9) return t.cart.validationError;
    if (fulfillment === "delivery" && address.trim().length < 4) {
      return t.cart.validationError;
    }
    if (dateChoice === "custom" && !customDate.trim()) {
      return t.cart.customDateError;
    }
    return null;
  };

  const handleTelegramOrder = () => {
    const err = validate();
    if (err) {
      setErrorText(err);
      window.requestAnimationFrame(() => {
        errorRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      return;
    }
    setErrorText(null);
    const targetHandle = BRAND.defaultTelegramOrderHandle;
    window.open(
      `https://t.me/${targetHandle}?text=${encodeURIComponent(
        buildOrderSummary()
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard unavailable
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
          className="fixed inset-0 z-[75] flex justify-end bg-[#171314]/55 backdrop-blur-sm"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="flex h-full w-full max-w-lg flex-col bg-[#FAF7F2] text-[#171314] shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#171314]/[0.08] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 stroke-[1.5] text-[#8C5E3E]" />
                <h2
                  id="cart-drawer-title"
                  className="font-display text-2xl font-normal"
                >
                  {t.cart.title}
                </h2>
              </div>
              <div className="flex items-center gap-4">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setErrorText(null);
                    }}
                    className="text-[10px] uppercase tracking-[0.18em] text-[#8C5E3E] underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    {t.cart.clearCartBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label={t.nav.close}
                  className="flex h-9 w-9 items-center justify-center text-[#171314] transition-opacity hover:opacity-60"
                >
                  <X className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#F3EDE6]">
                    <ShoppingBag className="h-5 w-5 stroke-[1.5] text-[#665C5E]" />
                  </div>
                  <p className="font-display text-2xl font-normal">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#665C5E]">
                    {t.cart.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      scrollToHash("#archive");
                    }}
                    className="mt-7 bg-[#171314] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[#8C5E3E]"
                  >
                    {t.cart.exploreCta}
                  </button>
                </div>
              ) : (
                <div className="space-y-7">
                  <ul className="divide-y divide-[#171314]/[0.08]">
                    {items.map((item) => {
                      const display = resolveCartItemDisplay(item, lang);
                      return (
                        <li key={item.lineId} className="flex gap-4 py-4 first:pt-0">
                          <CartItemThumb item={item} alt={display.name} />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="truncate font-display text-xl font-normal">
                                  {display.name}
                                </h3>
                                {display.sizeLabel && (
                                  <p className="truncate text-[11px] text-[#665C5E]">
                                    {display.sizeLabel}
                                  </p>
                                )}
                                {item.giftNote && (
                                  <p className="mt-0.5 truncate text-[11px] italic text-[#665C5E]">
                                    “{item.giftNote}”
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.lineId)}
                                aria-label={t.ui.removeItemAria}
                                className="shrink-0 p-1 text-[#8C5E3E] transition-opacity hover:opacity-70"
                              >
                                <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center gap-2 bg-[#F3EDE6] px-1.5 py-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.lineId, -1)}
                                  aria-label={t.cart.decreaseQty}
                                  className="flex h-6 w-6 items-center justify-center bg-[#FAF7F2] text-[#171314] transition-colors hover:bg-[#171314] hover:text-[#FAF7F2]"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[20px] text-center text-xs font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.lineId, 1)}
                                  aria-label={t.cart.increaseQty}
                                  className="flex h-6 w-6 items-center justify-center bg-[#FAF7F2] text-[#171314] transition-colors hover:bg-[#171314] hover:text-[#FAF7F2]"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="text-xs font-medium tabular-nums whitespace-nowrap">
                                {item.unitPrice === 0
                                  ? t.archive.freeLabel
                                  : formatPrice(item.unitPrice * item.quantity, lang)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Quiet Boutique Checkout Folio */}
                  <div className="space-y-5 border-t border-[#171314]/[0.08] pt-6 text-sm">
                    <div>
                      <p className="mb-2.5 text-[10px] uppercase tracking-[0.2em] text-[#665C5E]">
                        {t.cart.fulfillmentLabel}
                      </p>
                      <div className="flex gap-6 border-b border-[#171314]/[0.1] pb-2">
                        <button
                          type="button"
                          aria-pressed={fulfillment === "delivery"}
                          onClick={() => {
                            setFulfillment("delivery");
                            setErrorText(null);
                          }}
                          className={`pb-1 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                            fulfillment === "delivery"
                              ? "border-b border-[#171314] font-medium text-[#171314]"
                              : "text-[#665C5E] hover:text-[#171314]"
                          }`}
                        >
                          {t.cart.deliveryOption}
                        </button>
                        <button
                          type="button"
                          aria-pressed={fulfillment === "pickup"}
                          onClick={() => {
                            setFulfillment("pickup");
                            setErrorText(null);
                          }}
                          className={`pb-1 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                            fulfillment === "pickup"
                              ? "border-b border-[#171314] font-medium text-[#171314]"
                              : "text-[#665C5E] hover:text-[#171314]"
                          }`}
                        >
                          {t.cart.pickupOption}
                        </button>
                      </div>
                    </div>

                    {fulfillment === "pickup" && (
                      <div className="flex items-center justify-between gap-3 bg-[#F3EDE6] px-4 py-3 text-xs">
                        <span className="text-[#171314]">
                          {t.cart.pickupPointLabel}
                        </span>
                        <span className="shrink-0 text-[11px] text-[#665C5E] tabular-nums">
                          {BRAND.dailyHours}
                        </span>
                      </div>
                    )}

                    {fulfillment === "delivery" && (
                      <div>
                        <label
                          htmlFor="cart-address"
                          className="mb-1 block text-[10px] uppercase tracking-[0.18em] text-[#665C5E]"
                        >
                          {t.cart.addressLabel} *
                        </label>
                        <input
                          id="cart-address"
                          type="text"
                          value={address}
                          onChange={(e) => {
                            setAddress(e.target.value);
                            setErrorText(null);
                          }}
                          placeholder={t.cart.addressPlaceholder}
                          className="w-full border-b border-[#171314]/20 bg-transparent py-2.5 text-sm text-[#171314] placeholder:text-[#665C5E]/55 transition-colors focus:border-[#8C5E3E] focus:outline-none"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cart-recipient"
                          className="mb-1 block text-[10px] uppercase tracking-[0.18em] text-[#665C5E]"
                        >
                          {t.cart.recipientLabel}
                        </label>
                        <input
                          id="cart-recipient"
                          type="text"
                          value={recipient}
                          onChange={(e) => setRecipient(e.target.value)}
                          placeholder={t.cart.recipientPlaceholder}
                          className="w-full border-b border-[#171314]/20 bg-transparent py-2.5 text-sm text-[#171314] placeholder:text-[#665C5E]/55 transition-colors focus:border-[#8C5E3E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cart-phone"
                          className="mb-1 block text-[10px] uppercase tracking-[0.18em] text-[#665C5E]"
                        >
                          {t.cart.phoneLabel} *
                        </label>
                        <input
                          id="cart-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setErrorText(null);
                          }}
                          placeholder={t.cart.phonePlaceholder}
                          className="w-full border-b border-[#171314]/20 bg-transparent py-2.5 text-sm text-[#171314] placeholder:text-[#665C5E]/55 transition-colors focus:border-[#8C5E3E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="mb-2.5 text-[10px] uppercase tracking-[0.18em] text-[#665C5E]">
                        {t.cart.dateLabel} · {t.cart.slotLabel}
                      </p>
                      <div className="flex flex-wrap gap-5">
                        {(["today", "tomorrow", "custom"] as const).map((d) => (
                          <button
                            key={d}
                            type="button"
                            aria-pressed={dateChoice === d}
                            onClick={() => {
                              setDateChoice(d);
                              setErrorText(null);
                            }}
                            className={`pb-0.5 text-[11px] uppercase tracking-[0.15em] transition-colors ${
                              dateChoice === d
                                ? "border-b border-[#171314] font-medium text-[#171314]"
                                : "text-[#665C5E] hover:text-[#171314]"
                            }`}
                          >
                            {d === "today"
                              ? t.cart.todayLabel
                              : d === "tomorrow"
                                ? t.cart.tomorrowLabel
                                : t.cart.customDateLabel}
                          </button>
                        ))}
                      </div>
                      {dateChoice === "custom" && (
                        <input
                          type="date"
                          min={minDateIso}
                          value={customDate}
                          onChange={(e) => {
                            setCustomDate(e.target.value);
                            setErrorText(null);
                          }}
                          className="mt-3 w-full border-b border-[#171314]/20 bg-transparent py-2 text-xs text-[#171314] focus:border-[#8C5E3E] focus:outline-none"
                        />
                      )}
                      <div className="mt-3 grid grid-cols-2 gap-1.5">
                        {t.cart.slots.map((slot, idx) => (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={slotIdx === idx}
                            onClick={() => setSlotIdx(idx)}
                            className={`px-3 py-2 text-[11px] tabular-nums transition-colors ${
                              slotIdx === idx
                                ? "bg-[#171314] font-medium text-[#FAF7F2]"
                                : "bg-[#F3EDE6] text-[#665C5E] hover:text-[#171314]"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 bg-[#F3EDE6] p-4">
                      <label className="flex cursor-pointer items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-2">
                          <Camera className="h-3.5 w-3.5 stroke-[1.5] text-[#3B5648]" />
                          {t.cart.photoBeforeToggle}
                        </span>
                        <input
                          type="checkbox"
                          checked={photoBefore}
                          onChange={(e) => setPhotoBefore(e.target.checked)}
                          className="h-4 w-4 accent-[#171314]"
                        />
                      </label>
                      <label className="flex cursor-pointer items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-2">
                          <EyeOff className="h-3.5 w-3.5 stroke-[1.5] text-[#665C5E]" />
                          {t.cart.anonymousToggle}
                        </span>
                        <input
                          type="checkbox"
                          checked={anonymous}
                          onChange={(e) => setAnonymous(e.target.checked)}
                          className="h-4 w-4 accent-[#171314]"
                        />
                      </label>
                    </div>

                    <div>
                      <label
                        htmlFor="cart-card-note"
                        className="mb-1 block text-[10px] uppercase tracking-[0.18em] text-[#665C5E]"
                      >
                        {t.cart.cardNoteLabel}
                      </label>
                      <textarea
                        id="cart-card-note"
                        rows={2}
                        maxLength={180}
                        value={cardNote}
                        onChange={(e) => setCardNote(e.target.value)}
                        placeholder={t.cart.cardNotePlaceholder}
                        className="w-full border-b border-[#171314]/20 bg-transparent py-2 text-sm text-[#171314] placeholder:text-[#665C5E]/55 transition-colors focus:border-[#8C5E3E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <p className="mb-2.5 text-[10px] uppercase tracking-[0.18em] text-[#665C5E]">
                        {t.cart.paymentLabel}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {t.cart.payments.map((pay, idx) => (
                          <button
                            key={pay}
                            type="button"
                            aria-pressed={paymentIdx === idx}
                            onClick={() => setPaymentIdx(idx)}
                            className={`px-3 py-1.5 text-[11px] transition-colors ${
                              paymentIdx === idx
                                ? "bg-[#171314] font-medium text-[#FAF7F2]"
                                : "bg-[#F3EDE6] text-[#171314] hover:bg-[#EAE2D8]"
                            }`}
                          >
                            {pay}
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 text-[11px] text-[#665C5E]">
                        {t.cart.paymentHint}
                      </p>
                    </div>

                    {errorText && (
                      <p
                        ref={errorRef}
                        role="alert"
                        className="bg-[#8C5E3E]/12 px-3.5 py-2.5 text-xs font-medium text-[#8C5E3E]"
                      >
                        {errorText}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            {items.length > 0 && (
              <div className="shrink-0 border-t border-[#171314]/[0.08] bg-[#F3EDE6] px-5 py-4 sm:px-7">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#665C5E]">
                    {t.cart.subtotalLabel}
                  </span>
                  <span className="font-display text-2xl font-normal tabular-nums whitespace-nowrap">
                    {formatPrice(subtotal, lang)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#665C5E]">
                  {t.cart.deliveryNote}
                </p>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleTelegramOrder}
                    className="flex flex-1 items-center justify-center gap-2 bg-[#171314] px-5 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[#8C5E3E]"
                  >
                    <Send className="h-3.5 w-3.5 stroke-[1.5]" />
                    {t.cart.sendTelegramBtn}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#FAF7F2] px-4 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#171314] transition-colors hover:bg-[#EAE2D8]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3B5648]" />
                        {t.cart.copiedConfirm}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 stroke-[1.5]" />
                        {t.cart.copyOrderBtn}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
