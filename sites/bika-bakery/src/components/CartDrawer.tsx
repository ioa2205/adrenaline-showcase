"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Clock,
  Copy,
  Minus,
  Plus,
  Send,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  BRANCHES,
  BRAND,
  ORDER_SLOTS,
  formatDdMmYyyy,
  getSlotAvailability,
  getTashkentNowParts,
  hasAnyTodaySlot,
} from "@/data/brand";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import {
  CartItem,
  resolveCartItemDisplay,
  useCart,
} from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useIsClient } from "@/lib/useIsClient";

function CartItemThumb({ item, alt }: { item: CartItem; alt: string }) {
  return (
    <div className="relative h-24 w-[72px] shrink-0 overflow-hidden bg-cream">
      <Image
        src={item.image || "/images/d-cake.webp"}
        alt={alt}
        fill
        sizes="64px"
        className="object-cover"
      />
      {item.kind === "custom-cake" && (
        <span className="absolute right-1 bottom-1 bg-cocoa/88 px-1.5 py-0.5 text-[10px] text-blush">
          3D
        </span>
      )}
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
    hasUnpricedItems,
  } = useCart();
  const { lockScroll, unlockScroll, scrollToHash } = useSmoothScroll();
  const mounted = useIsClient();

  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">(
    "delivery"
  );
  const [pickupBranchId, setPickupBranchId] = useState(BRANCHES[0].id);
  const [address, setAddress] = useState("");
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOverride, setDateOverride] = useState<
    "today" | "tomorrow" | "custom" | null
  >(null);
  const [customDate, setCustomDate] = useState("");
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [cardNote, setCardNote] = useState("");
  const [paymentIdx, setPaymentIdx] = useState(0);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const nowParts = useMemo(
    () => (mounted ? getTashkentNowParts() : null),
    [mounted]
  );

  const chosenBranch = useMemo(
    () => BRANCHES.find((b) => b.id === pickupBranchId) ?? BRANCHES[0],
    [pickupBranchId]
  );

  const todayHasSlots = useMemo(() => {
    if (!nowParts) return true;
    return hasAnyTodaySlot({
      fulfillment,
      branch: chosenBranch,
      nowParts,
    });
  }, [fulfillment, chosenBranch, nowParts]);

  const dateChoice: "today" | "tomorrow" | "custom" =
    dateOverride ?? (mounted && !todayHasSlots ? "tomorrow" : "today");

  const slotStates = useMemo(() => {
    return ORDER_SLOTS.filter((slot) =>
      fulfillment === "delivery" ? !slot.pickupOnly : true
    ).map((slot) => {
      if (!nowParts) {
        return { slot, available: true, displayLabel: slot.label, reason: undefined };
      }
      const status = getSlotAvailability(slot, {
        dateChoice,
        customDate,
        fulfillment,
        branch: chosenBranch,
        nowParts,
      });
      return { slot, ...status };
    });
  }, [fulfillment, nowParts, dateChoice, customDate, chosenBranch]);

  const activeSlotState = useMemo(() => {
    const chosen = slotStates.find(
      (s) => s.slot.id === selectedSlotId && s.available
    );
    if (chosen) return chosen;
    return slotStates.find((s) => s.available) ?? null;
  }, [slotStates, selectedSlotId]);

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
    const chosenDate =
      dateChoice === "today"
        ? t.cart.todayLabel
        : dateChoice === "tomorrow"
          ? t.cart.tomorrowLabel
          : formatDdMmYyyy(customDate.trim()) || t.cart.customDateLabel;
    const chosenSlotLabel = activeSlotState?.displayLabel ?? "—";
    const chosenPayment = t.cart.payments[paymentIdx] ?? t.cart.payments[0];

    const lines = items.map((it, idx) => {
      const display = resolveCartItemDisplay(it, lang);
      const effectiveUnit =
        it.unitPrice !== null
          ? it.unitPrice
          : it.customMeta?.addonsTotal ?? null;
      const linePrice =
        it.unitPrice === null
          ? `${t.cart.onRequestLabel}${
              effectiveUnit
                ? ` (+ ${formatPrice(effectiveUnit * it.quantity, lang)})`
                : ""
            }`
          : formatPrice(it.unitPrice * it.quantity, lang);
      return `${idx + 1}. ${display.name}${
        display.variantLabel ? ` (${display.variantLabel})` : ""
      } × ${it.quantity} — ${linePrice}${
        display.touchesLabel
          ? `\n   [${t.cart.touchesPrefix}]: ${display.touchesLabel}`
          : ""
      }${
        it.inscription
          ? `\n   [${t.cart.inscriptionPrefix}]: "${it.inscription}"`
          : ""
      }`;
    });

    const totalLine =
      subtotal > 0
        ? `${formatPrice(subtotal, lang)}${
            hasUnpricedItems ? ` ${t.cart.includesOnRequestNote}` : ""
          }`
        : t.cart.onRequestLabel;

    return [
      `${t.cart.orderHeader} (${BRAND.telegramOrderDisplay})`,
      "──────────────────",
      ...lines,
      "──────────────────",
      `${t.cart.orderTotal}: ${totalLine}`,
      `${t.cart.orderFulfillment}: ${
        fulfillment === "delivery"
          ? t.cart.deliveryOption
          : t.cart.pickupOption
      }`,
      fulfillment === "pickup"
        ? `${t.cart.orderPickupBranch}: ${chosenBranch[lang].name} (${chosenBranch.hours})`
        : null,
      fulfillment === "delivery" && address.trim()
        ? `${t.cart.orderAddress}: ${address.trim()}`
        : null,
      recipient.trim()
        ? `${t.cart.orderRecipient}: ${recipient.trim()}`
        : null,
      phone.trim() ? `${t.cart.orderPhone}: ${phone.trim()}` : null,
      `${t.cart.orderWhen}: ${chosenDate}, ${chosenSlotLabel}`,
      `${t.cart.orderPayment}: ${chosenPayment}`,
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
    if (!activeSlotState) {
      return t.cart.slotError;
    }
    return null;
  };

  const handleTelegramOrder = () => {
    const err = validate();
    if (err) {
      setErrorText(err);
      return;
    }
    setErrorText(null);
    window.open(
      `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(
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
          className="fixed inset-0 z-[75] flex justify-end bg-cocoa/60 backdrop-blur-[3px]"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="flex h-full w-full max-w-[540px] flex-col bg-porcelain text-ink"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between px-5 py-5 shadow-[0_1px_0_rgba(92,11,34,0.1)] sm:px-8">
              <h2
                id="cart-drawer-title"
                className="f-semi text-[32px] leading-none font-[380] text-claret"
              >
                {t.cart.title}
              </h2>
              <div className="flex items-center gap-4">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setErrorText(null);
                    }}
                    className="link-under text-[14px] text-claret"
                  >
                    {t.cart.clearCartBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label={t.nav.close}
                  className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-claret hover:text-porcelain"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 pt-6 pb-8 sm:px-8">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <p className="f-semi text-[40px] leading-[1] font-[360] text-claret">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="mt-4 max-w-xs text-[15px] leading-[1.55] text-muted">
                    {t.cart.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      scrollToHash("#vitrine");
                    }}
                    className="mt-8 h-12 bg-claret px-6 text-[15px] font-medium text-porcelain transition-colors duration-300 hover:bg-cocoa"
                  >
                    {t.cart.exploreCta}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-claret/[0.08]">
                    {items.map((item) => {
                      const display = resolveCartItemDisplay(item, lang);
                      const addonsOnly = item.customMeta?.addonsTotal ?? 0;
                      const linePrice =
                        item.unitPrice === null
                          ? formatPrice(null, lang)
                          : formatPrice(item.unitPrice * item.quantity, lang);
                      return (
                        <li
                          key={item.lineId}
                          className="flex gap-3.5 py-4 first:pt-0"
                        >
                          <CartItemThumb item={item} alt={display.name} />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="f-semi truncate text-[22px] leading-[1.15] font-[400] text-ink">
                                  {display.name}
                                </h3>
                                {display.variantLabel && (
                                  <p className="truncate text-[13px] text-muted">
                                    {display.variantLabel}
                                  </p>
                                )}
                                {display.touchesLabel && (
                                  <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-muted">
                                    {display.touchesLabel}
                                  </p>
                                )}
                                {item.inscription && (
                                  <p className="mt-0.5 truncate text-[13px] italic text-claret">
                                    “{item.inscription}”
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.lineId)}
                                aria-label={t.cart.removeItemAria}
                                className="shrink-0 p-1 text-claret transition-opacity hover:opacity-70"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center gap-1.5 bg-cream p-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.lineId, -1)}
                                  aria-label={t.cart.decreaseQty}
                                  className="flex h-7 w-7 items-center justify-center bg-porcelain text-ink transition-colors hover:bg-claret hover:text-porcelain"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[22px] text-center text-[14px] tabular">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.lineId, 1)}
                                  aria-label={t.cart.increaseQty}
                                  className="flex h-7 w-7 items-center justify-center bg-porcelain text-ink transition-colors hover:bg-claret hover:text-porcelain"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <div className="text-right">
                                <span className="block text-[15px] whitespace-nowrap tabular text-claret">
                                  {linePrice}
                                </span>
                                {item.unitPrice === null && addonsOnly > 0 && (
                                  <span className="block text-[13px] tabular text-muted">
                                    + {formatPrice(addonsOnly * item.quantity, lang)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Fulfillment & Checkout Form */}
                  <div className="space-y-5 pt-2 text-[15px]">
                    <div>
                      <p className="mb-2 text-[13px] text-muted">
                        {t.cart.fulfillmentLabel}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 bg-cream p-1">
                        <button
                          type="button"
                          aria-pressed={fulfillment === "delivery"}
                          onClick={() => {
                            setFulfillment("delivery");
                            setErrorText(null);
                          }}
                          className={`px-3 py-2 text-[13px] transition-colors ${
                            fulfillment === "delivery"
                              ? "bg-claret font-medium text-porcelain"
                              : "text-muted hover:text-ink"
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
                          className={`px-3 py-2 text-[13px] transition-colors ${
                            fulfillment === "pickup"
                              ? "bg-claret font-medium text-porcelain"
                              : "text-muted hover:text-ink"
                          }`}
                        >
                          {t.cart.pickupOption}
                        </button>
                      </div>
                    </div>

                    {fulfillment === "pickup" && (
                      <div>
                        <label
                          htmlFor="cart-pickup-branch"
                          className="mb-1.5 block text-[13px] text-muted"
                        >
                          {t.cart.pickupBranchLabel}
                        </label>
                        <select
                          id="cart-pickup-branch"
                          value={pickupBranchId}
                          onChange={(e) => {
                            setPickupBranchId(e.target.value);
                            setErrorText(null);
                          }}
                          className="w-full bg-cream px-3.5 py-2.5 text-[15px] text-ink focus:bg-blush focus:outline-none"
                        >
                          {BRANCHES.map((branch) => (
                            <option key={branch.id} value={branch.id}>
                              {branch[lang].name} · {branch.hours}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {fulfillment === "delivery" && (
                      <div>
                        <label
                          htmlFor="cart-address"
                          className="mb-1.5 block text-[13px] text-muted"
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
                          className="w-full bg-cream px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/60 focus:bg-porcelain focus:outline-none"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cart-recipient"
                          className="mb-1.5 block text-[13px] text-muted"
                        >
                          {t.cart.recipientLabel}
                        </label>
                        <input
                          id="cart-recipient"
                          type="text"
                          value={recipient}
                          onChange={(e) => setRecipient(e.target.value)}
                          placeholder={t.cart.recipientPlaceholder}
                          className="w-full bg-cream px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/60 focus:bg-porcelain focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cart-phone"
                          className="mb-1.5 block text-[13px] text-muted"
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
                          className="w-full bg-cream px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/60 focus:bg-porcelain focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-[13px] text-muted">
                        {t.cart.dateAndSlotLabel}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {(["today", "tomorrow", "custom"] as const).map((d) => (
                          <button
                            key={d}
                            type="button"
                            aria-pressed={dateChoice === d}
                            onClick={() => {
                              setDateOverride(d);
                              setErrorText(null);
                            }}
                            className={`px-3 py-1.5 text-[13px] transition-colors ${
                              dateChoice === d
                                ? "bg-cocoa font-medium text-porcelain"
                                : "bg-cream text-ink hover:bg-blush"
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
                          min={nowParts?.todayIso}
                          value={customDate}
                          onChange={(e) => {
                            setCustomDate(e.target.value);
                            setErrorText(null);
                          }}
                          className="mt-2 w-full bg-cream px-3.5 py-2 text-[13px] text-ink focus:bg-porcelain focus:outline-none"
                        />
                      )}

                      {dateChoice === "today" && !todayHasSlots && (
                        <p className="mt-2 flex items-center gap-1.5 bg-blush px-3 py-2 text-[13px] text-claret">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          <span>{t.cart.todayClosedBanner}</span>
                        </p>
                      )}

                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        {slotStates.map(({ slot, available, displayLabel }) => {
                          const isSelected = activeSlotState?.slot.id === slot.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={!available}
                              aria-pressed={isSelected}
                              onClick={() => {
                                setSelectedSlotId(slot.id);
                                setErrorText(null);
                              }}
                              className={`flex flex-col items-center justify-center px-2.5 py-2 text-[13px] transition-colors ${
                                !available
                                  ? "cursor-not-allowed bg-cream/55 text-muted/45 line-through"
                                  : isSelected
                                    ? "bg-claret font-medium text-porcelain"
                                    : "bg-cream text-ink hover:bg-blush"
                              }`}
                            >
                              <span>{displayLabel}</span>
                              {slot.pickupOnly && available && (
                                <span
                                  className={`text-[11px] ${
                                    isSelected
                                      ? "text-blush"
                                      : "text-claret"
                                  }`}
                                >
                                  {t.cart.pickupOnlyTag}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {!activeSlotState && (
                        <p className="mt-2 text-[13px] text-claret">
                          {t.cart.noSlotsWarning}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cart-card-note"
                        className="mb-1.5 block text-[13px] text-muted"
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
                        className="w-full bg-cream px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/60 focus:bg-porcelain focus:outline-none"
                      />
                    </div>

                    <div>
                      <p className="mb-2 text-[13px] text-muted">
                        {t.cart.paymentLabel}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {t.cart.payments.map((pay, idx) => (
                          <button
                            key={pay}
                            type="button"
                            aria-pressed={paymentIdx === idx}
                            onClick={() => setPaymentIdx(idx)}
                            className={`px-3 py-1.5 text-[13px] transition-colors ${
                              paymentIdx === idx
                                ? "bg-cocoa font-medium text-porcelain"
                                : "bg-cream text-ink hover:bg-blush"
                            }`}
                          >
                            {pay}
                          </button>
                        ))}
                      </div>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted">
                        <Sparkles className="h-3 w-3 shrink-0 text-rose" />
                        <span>{t.cart.paymentReadyHint}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            {items.length > 0 && (
              <div className="shrink-0 bg-cream px-5 py-5 sm:px-8">
                {errorText && (
                  <p
                    role="alert"
                    className="mb-3 bg-claret/12 px-3 py-2 text-[13px] font-medium text-claret"
                  >
                    {errorText}
                  </p>
                )}
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[14px] text-muted">
                    {t.cart.subtotalLabel}
                  </span>
                  <span className="f-semi text-[30px] font-[400] whitespace-nowrap tabular text-ink">
                    {subtotal > 0
                      ? formatPrice(subtotal, lang)
                      : formatPrice(null, lang)}
                  </span>
                </div>
                {hasUnpricedItems && subtotal > 0 && (
                  <p className="mt-0.5 text-[13px] text-claret">
                    {t.cart.includesOnRequestNote}
                  </p>
                )}
                <p className="mt-1 text-[13px] text-muted">
                  {fulfillment === "pickup"
                    ? `${t.cart.pickupNotePrefix}: ${chosenBranch[lang].name} (${chosenBranch.hours})`
                    : t.cart.deliveryNote}
                </p>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleTelegramOrder}
                    className="flex h-12 flex-1 items-center justify-center gap-2 bg-claret px-5 text-[15px] font-medium text-porcelain transition-colors duration-300 hover:bg-cocoa"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.cart.sendTelegramBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex h-12 items-center justify-center gap-1.5 bg-porcelain px-5 text-[14px] text-ink transition-colors duration-300 hover:bg-blush"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#3E8E5A]" />
                        <span>{t.cart.copiedConfirm}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.cart.copyOrderBtn}</span>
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
