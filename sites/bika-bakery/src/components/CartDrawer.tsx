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
  ShoppingBag,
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
    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#F4ECE6]">
      <Image
        src={item.image || "/images/d-cake.png"}
        alt={alt}
        fill
        sizes="64px"
        className="object-cover"
      />
      {item.kind === "custom-cake" && (
        <span className="absolute right-1 bottom-1 bg-[#231412]/88 px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-[#F6E5E8]">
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
          className="fixed inset-0 z-[75] flex justify-end bg-[#231412]/62 backdrop-blur-sm"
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
            className="flex h-full w-full max-w-lg flex-col bg-[#FBF7F4] text-[#211514] shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between px-5 py-4 shadow-[0_1px_0_rgba(110,24,43,0.1)] sm:px-7">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#6E182B]" />
                <h2
                  id="cart-drawer-title"
                  className="font-display text-2xl font-medium text-[#231412]"
                >
                  {t.cart.title}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setErrorText(null);
                    }}
                    className="font-mono text-[10px] uppercase tracking-wider text-[#6E182B] underline underline-offset-4 transition-opacity hover:opacity-75"
                  >
                    {t.cart.clearCartBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label={t.nav.close}
                  className="flex h-9 w-9 items-center justify-center bg-[#F4ECE6] text-[#211514] transition-colors hover:bg-[#6E182B] hover:text-[#FBF7F4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 pt-5 pb-8 sm:px-7">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center bg-[#F6E5E8]">
                    <ShoppingBag className="h-6 w-6 text-[#6E182B]" />
                  </div>
                  <p className="font-display text-2xl font-medium text-[#231412]">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6F5A57]">
                    {t.cart.emptySubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      scrollToHash("#menu");
                    }}
                    className="mt-6 bg-[#6E182B] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#FBF7F4] transition-colors hover:bg-[#541120]"
                  >
                    {t.cart.exploreCta}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-[#6E182B]/10">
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
                                <h3 className="truncate font-display text-lg font-medium text-[#231412]">
                                  {display.name}
                                </h3>
                                {display.variantLabel && (
                                  <p className="truncate font-mono text-[10px] text-[#6F5A57]">
                                    {display.variantLabel}
                                  </p>
                                )}
                                {display.touchesLabel && (
                                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#6F5A57]">
                                    {display.touchesLabel}
                                  </p>
                                )}
                                {item.inscription && (
                                  <p className="mt-0.5 truncate text-[11px] italic text-[#6E182B]">
                                    “{item.inscription}”
                                  </p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.lineId)}
                                aria-label={t.cart.removeItemAria}
                                className="shrink-0 p-1 text-[#6E182B] transition-opacity hover:opacity-70"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center gap-1.5 bg-[#F4ECE6] p-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.lineId, -1)}
                                  aria-label={t.cart.decreaseQty}
                                  className="flex h-6 w-6 items-center justify-center bg-[#FBF7F4] text-[#211514] transition-colors hover:bg-[#6E182B] hover:text-[#FBF7F4]"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[20px] text-center font-mono text-xs font-semibold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.lineId, 1)}
                                  aria-label={t.cart.increaseQty}
                                  className="flex h-6 w-6 items-center justify-center bg-[#FBF7F4] text-[#211514] transition-colors hover:bg-[#6E182B] hover:text-[#FBF7F4]"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <div className="text-right">
                                <span className="block font-mono text-xs font-semibold tabular-nums whitespace-nowrap text-[#6E182B]">
                                  {linePrice}
                                </span>
                                {item.unitPrice === null && addonsOnly > 0 && (
                                  <span className="block font-mono text-[10px] tabular-nums text-[#6F5A57]">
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
                  <div className="space-y-4 pt-2 text-sm">
                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]">
                        {t.cart.fulfillmentLabel}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 bg-[#F4ECE6] p-1">
                        <button
                          type="button"
                          aria-pressed={fulfillment === "delivery"}
                          onClick={() => {
                            setFulfillment("delivery");
                            setErrorText(null);
                          }}
                          className={`px-3 py-2 font-mono text-xs uppercase transition-colors ${
                            fulfillment === "delivery"
                              ? "bg-[#6E182B] font-medium text-[#FBF7F4]"
                              : "text-[#6F5A57] hover:text-[#211514]"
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
                          className={`px-3 py-2 font-mono text-xs uppercase transition-colors ${
                            fulfillment === "pickup"
                              ? "bg-[#6E182B] font-medium text-[#FBF7F4]"
                              : "text-[#6F5A57] hover:text-[#211514]"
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
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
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
                          className="w-full bg-[#F4ECE6] px-3.5 py-2.5 text-sm text-[#211514] focus:bg-[#F6E5E8] focus:outline-none"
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
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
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
                          className="w-full bg-[#F4ECE6] px-3.5 py-2.5 text-sm text-[#211514] placeholder:text-[#6F5A57]/60 focus:bg-white focus:outline-none"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="cart-recipient"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
                        >
                          {t.cart.recipientLabel}
                        </label>
                        <input
                          id="cart-recipient"
                          type="text"
                          value={recipient}
                          onChange={(e) => setRecipient(e.target.value)}
                          placeholder={t.cart.recipientPlaceholder}
                          className="w-full bg-[#F4ECE6] px-3.5 py-2.5 text-sm text-[#211514] placeholder:text-[#6F5A57]/60 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="cart-phone"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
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
                          className="w-full bg-[#F4ECE6] px-3.5 py-2.5 text-sm text-[#211514] placeholder:text-[#6F5A57]/60 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]">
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
                            className={`px-3 py-1.5 font-mono text-[11px] uppercase transition-colors ${
                              dateChoice === d
                                ? "bg-[#231412] font-medium text-[#FBF7F4]"
                                : "bg-[#F4ECE6] text-[#211514] hover:bg-[#F6E5E8]"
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
                          className="mt-2 w-full bg-[#F4ECE6] px-3.5 py-2 text-xs text-[#211514] focus:bg-white focus:outline-none"
                        />
                      )}

                      {dateChoice === "today" && !todayHasSlots && (
                        <p className="mt-2 flex items-center gap-1.5 bg-[#F6E5E8] px-3 py-2 font-mono text-[10px] text-[#6E182B]">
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
                              className={`flex flex-col items-center justify-center px-2.5 py-2 font-mono text-[11px] transition-colors ${
                                !available
                                  ? "cursor-not-allowed bg-[#F4ECE6]/55 text-[#6F5A57]/45 line-through"
                                  : isSelected
                                    ? "bg-[#6E182B] font-medium text-[#FBF7F4]"
                                    : "bg-[#F4ECE6] text-[#211514] hover:bg-[#F6E5E8]"
                              }`}
                            >
                              <span>{displayLabel}</span>
                              {slot.pickupOnly && available && (
                                <span
                                  className={`text-[8px] uppercase tracking-wider ${
                                    isSelected
                                      ? "text-[#F6E5E8]"
                                      : "text-[#6E182B]"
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
                        <p className="mt-2 font-mono text-[10px] text-[#6E182B]">
                          {t.cart.noSlotsWarning}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cart-card-note"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]"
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
                        className="w-full bg-[#F4ECE6] px-3.5 py-2.5 text-sm text-[#211514] placeholder:text-[#6F5A57]/60 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F5A57]">
                        {t.cart.paymentLabel}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {t.cart.payments.map((pay, idx) => (
                          <button
                            key={pay}
                            type="button"
                            aria-pressed={paymentIdx === idx}
                            onClick={() => setPaymentIdx(idx)}
                            className={`px-3 py-1.5 font-mono text-[11px] transition-colors ${
                              paymentIdx === idx
                                ? "bg-[#231412] font-medium text-[#FBF7F4]"
                                : "bg-[#F4ECE6] text-[#211514] hover:bg-[#F6E5E8]"
                            }`}
                          >
                            {pay}
                          </button>
                        ))}
                      </div>
                      <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[10px] text-[#6F5A57]">
                        <Sparkles className="h-3 w-3 shrink-0 text-[#E87EA1]" />
                        <span>{t.cart.paymentReadyHint}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            {items.length > 0 && (
              <div className="shrink-0 bg-[#F4ECE6] px-5 py-4 shadow-[0_-1px_0_rgba(110,24,43,0.1)] sm:px-7">
                {errorText && (
                  <p
                    role="alert"
                    className="mb-3 bg-[#6E182B]/12 px-3 py-2 text-xs font-medium text-[#6E182B]"
                  >
                    {errorText}
                  </p>
                )}
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#6F5A57]">
                    {t.cart.subtotalLabel}
                  </span>
                  <span className="font-display text-2xl font-medium tabular-nums whitespace-nowrap text-[#231412]">
                    {subtotal > 0
                      ? formatPrice(subtotal, lang)
                      : formatPrice(null, lang)}
                  </span>
                </div>
                {hasUnpricedItems && subtotal > 0 && (
                  <p className="mt-0.5 font-mono text-[10px] text-[#6E182B]">
                    {t.cart.includesOnRequestNote}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-[#6F5A57]">
                  {fulfillment === "pickup"
                    ? `${t.cart.pickupNotePrefix}: ${chosenBranch[lang].name} (${chosenBranch.hours})`
                    : t.cart.deliveryNote}
                </p>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleTelegramOrder}
                    className="flex flex-1 items-center justify-center gap-2 bg-[#6E182B] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#FBF7F4] transition-colors hover:bg-[#541120]"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.cart.sendTelegramBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#FBF7F4] px-4 py-3 font-mono text-xs uppercase text-[#211514] transition-colors hover:bg-[#F6E5E8]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2C7A4B]" />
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
