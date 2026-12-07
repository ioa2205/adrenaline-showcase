"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Minus, Plus, Trash2, X } from "lucide-react";
import { BRAND } from "@/data/brand";
import { TRANSLATIONS } from "@/data/translations";
import { ISSUE_COPY } from "@/data/issue";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { resolveCartItemDisplay, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { EASE_OUT } from "@/components/ui";
import { useIsClient } from "@/lib/useIsClient";
import { getAvailableSlots, getTashkentMinutes, getTashkentTodayIso } from "@/lib/tashkent";

type DateChoice = "today" | "tomorrow" | "custom";
type ErrorKey = "validationError" | "customDateError";

/** Payment options a customer can pick today; Click/Payme are only announced (ready to connect). */
const SELECTABLE_PAYMENTS = [0, 3];

const FIELD =
  "h-12 w-full bg-porcelain px-4 text-[16px] text-ink outline-none transition-shadow placeholder:text-ink-soft/60 focus:shadow-[inset_0_-2px_0_0_var(--color-peony)]";

function Segment({
  active,
  disabled,
  onClick,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`min-h-11 px-3 py-2 text-[15px] leading-tight transition-colors disabled:cursor-not-allowed disabled:text-ink-soft/40 ${
        active ? "bg-midnight text-paper" : "bg-porcelain text-ink enabled:hover:bg-paper-deep"
      }`}
    >
      {children}
    </button>
  );
}

function FieldLabel({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="label mb-2 block text-ink-soft">
      {children}
    </label>
  );
}

export function CartDrawer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const close = ISSUE_COPY[lang].masthead.close;
  const { items, isOpen, closeCart, updateQuantity, subtotal } = useCart();
  const { lockScroll, unlockScroll, scrollToHash } = useSmoothScroll();
  const mounted = useIsClient();

  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [address, setAddress] = useState("");
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [dateChoice, setDateChoice] = useState<DateChoice>("today");
  const [customDate, setCustomDate] = useState("");
  const [slotIdx, setSlotIdx] = useState(1);
  const [anonymous, setAnonymous] = useState(false);
  const [photoBefore, setPhotoBefore] = useState(true);
  const [cardNote, setCardNote] = useState("");
  const [paymentIdx, setPaymentIdx] = useState(0);
  const [errorKey, setErrorKey] = useState<ErrorKey | null>(null);
  const [copied, setCopied] = useState(false);
  // Tashkent clock, refreshed whenever the bag opens and every minute while open.
  const [now, setNow] = useState<{ minutes: number; todayIso: string } | null>(null);

  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    const tick = () => setNow({ minutes: getTashkentMinutes(), todayIso: getTashkentTodayIso() });
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 60_000);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [isOpen, closeCart, lockScroll, unlockScroll]);

  // Date and slot are derived from the clock, so a stale choice can never be sent.
  const nowMinutes = now?.minutes ?? 0;
  const todayIso = now?.todayIso ?? "";
  const todaySlots = getAvailableSlots(true, nowMinutes);
  const todayOpen = todaySlots.some(Boolean);
  const effectiveDate: DateChoice = dateChoice === "today" && !todayOpen ? "tomorrow" : dateChoice;
  const isToday = effectiveDate === "today" || (effectiveDate === "custom" && customDate === todayIso);
  const slots = getAvailableSlots(isToday, nowMinutes);
  const effectiveSlot = slots[slotIdx] ? slotIdx : Math.max(0, slots.findIndex(Boolean));

  const clearError = () => setErrorKey(null);
  // After a failed send, underline exactly the fields that still need attention.
  const phoneInvalid = errorKey === "validationError" && phone.replace(/\D/g, "").length < 9;
  const addressInvalid =
    errorKey === "validationError" && fulfillment === "delivery" && address.trim().length < 4;
  const INVALID = "shadow-[inset_0_-2px_0_0_var(--color-peony)]";

  const buildOrderSummary = () => {
    const chosenDate =
      effectiveDate === "today"
        ? t.cart.todayLabel
        : effectiveDate === "tomorrow"
          ? t.cart.tomorrowLabel
          : customDate.trim() || t.cart.customDateLabel;

    const lines = items.map((it, idx) => {
      const display = resolveCartItemDisplay(it, lang);
      return `${idx + 1}. ${display.name}${display.sizeLabel ? ` (${display.sizeLabel})` : ""} × ${
        it.quantity
      } — ${formatPrice(it.unitPrice * it.quantity, lang)}${
        it.giftNote ? `\n   [${t.cart.customItemCardPrefix}]: "${it.giftNote}"` : ""
      }`;
    });

    return [
      `${t.cart.orderHeader} (${BRAND.telegramOrderDisplay})`,
      "──────────────────",
      ...lines,
      "──────────────────",
      `${t.cart.orderTotal}: ${formatPrice(subtotal, lang)}`,
      `${t.cart.orderFulfillment}: ${
        fulfillment === "delivery" ? t.cart.deliveryOption : `${t.cart.pickupOption} (${BRAND.address[lang]})`
      }`,
      fulfillment === "delivery" && address.trim() ? `${t.cart.orderAddress}: ${address.trim()}` : null,
      recipient.trim() ? `${t.cart.orderRecipient}: ${recipient.trim()}` : null,
      phone.trim() ? `${t.cart.orderPhone}: ${phone.trim()}` : null,
      `${t.cart.orderWhen}: ${chosenDate}, ${t.cart.slots[effectiveSlot]}`,
      `${t.cart.orderPayment}: ${t.cart.payments[paymentIdx]}`,
      anonymous ? `${t.cart.orderOption}: ${t.cart.anonymousToggle}` : null,
      photoBefore ? `${t.cart.orderOption}: ${t.cart.photoBeforeToggle}` : null,
      cardNote.trim() ? `${t.cart.orderCardNote}: "${cardNote.trim()}"` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const validate = (): ErrorKey | null => {
    if (phone.replace(/\D/g, "").length < 9) return "validationError";
    if (fulfillment === "delivery" && address.trim().length < 4) return "validationError";
    if (effectiveDate === "custom" && !customDate.trim()) return "customDateError";
    return null;
  };

  const handleTelegramOrder = () => {
    const err = validate();
    setErrorKey(err);
    if (err) {
      window.requestAnimationFrame(() =>
        errorRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
      );
      return;
    }
    window.open(
      `https://t.me/${BRAND.telegramOrderHandle}?text=${encodeURIComponent(buildOrderSummary())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      /* clipboard unavailable: the Telegram button still works */
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cart"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
          transition={{ duration: 0.3 }}
          onClick={closeCart}
          className="fixed inset-0 z-[75] flex justify-end bg-midnight/50"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="flex h-full w-full max-w-[480px] flex-col bg-paper text-ink shadow-[0_0_80px_-20px_rgba(14,26,46,0.5)]"
          >
            {/* Header */}
            <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-7">
              <h2 id="cart-drawer-title" className="font-display text-[26px] leading-none">
                {t.cart.title}
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label={close}
                className="-mr-2 flex h-11 w-11 items-center justify-center transition-colors hover:text-peony"
              >
                <X className="h-5 w-5 stroke-[1.4]" />
              </button>
            </div>
            <div className="mx-5 h-px shrink-0 bg-ink/10 sm:mx-7" />

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-[30px] leading-[1.1] italic">{t.cart.emptyTitle}</p>
                  <p className="mt-3 max-w-xs text-[16px] leading-[1.5] text-ink-soft">{t.cart.emptySubtitle}</p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      window.setTimeout(() => scrollToHash("#edit"), 350);
                    }}
                    className="label mt-8 inline-flex h-12 items-center bg-midnight px-7 text-paper transition-colors hover:bg-peony"
                  >
                    {t.cart.exploreCta}
                  </button>
                </div>
              ) : (
                <>
                  <ul>
                    <AnimatePresence initial={false}>
                      {items.map((item) => {
                        const display = resolveCartItemDisplay(item, lang);
                        return (
                          <motion.li
                            key={item.lineId}
                            layout
                            exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
                            transition={{ duration: 0.35, ease: EASE_OUT }}
                            className="flex gap-4 overflow-hidden border-b border-ink/10 py-4 first:pt-0"
                          >
                            <div className="relative h-24 w-[76px] shrink-0 overflow-hidden bg-paper-deep">
                              <Image src={item.image} alt="" fill sizes="76px" className="object-cover" />
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <h3 className="line-clamp-2 font-display text-[19px] leading-[1.15]">
                                {display.name}
                              </h3>
                              {display.sizeLabel && (
                                <p className="mt-1 truncate text-[14px] text-ink-soft">{display.sizeLabel}</p>
                              )}
                              <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                                <div className="flex items-center bg-porcelain">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.lineId, -1)}
                                    aria-label={item.quantity === 1 ? t.cart.removeItemAria : t.cart.decreaseQty}
                                    className="flex h-9 w-9 items-center justify-center transition-colors hover:text-peony"
                                  >
                                    {item.quantity === 1 ? (
                                      <Trash2 className="h-4 w-4 stroke-[1.4]" />
                                    ) : (
                                      <Minus className="h-4 w-4" />
                                    )}
                                  </button>
                                  <span className="tabular w-7 text-center text-[15px] font-semibold">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.lineId, 1)}
                                    aria-label={t.cart.increaseQty}
                                    className="flex h-9 w-9 items-center justify-center transition-colors hover:text-peony"
                                  >
                                    <Plus className="h-4 w-4" />
                                  </button>
                                </div>
                                <span className="tabular text-[16px] font-semibold whitespace-nowrap">
                                  {formatPrice(item.unitPrice * item.quantity, lang)}
                                </span>
                              </div>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>

                  {/* Checkout */}
                  <div className="mt-8 space-y-7">
                    <div>
                      <FieldLabel>{t.cart.fulfillmentLabel}</FieldLabel>
                      <div className="grid grid-cols-2 gap-1.5">
                        <Segment
                          active={fulfillment === "delivery"}
                          onClick={() => {
                            setFulfillment("delivery");
                            clearError();
                          }}
                        >
                          {t.cart.deliveryOption}
                        </Segment>
                        <Segment
                          active={fulfillment === "pickup"}
                          onClick={() => {
                            setFulfillment("pickup");
                            clearError();
                          }}
                        >
                          {t.cart.pickupOption}
                        </Segment>
                      </div>
                      {fulfillment === "pickup" ? (
                        <p className="mt-3 text-[15px] leading-[1.45] text-ink-soft">
                          {BRAND.address[lang]} · {BRAND.dailyHours}
                        </p>
                      ) : (
                        <div className="mt-4">
                          <FieldLabel htmlFor="cart-address">{t.cart.addressLabel} *</FieldLabel>
                          <input
                            id="cart-address"
                            type="text"
                            autoComplete="street-address"
                            value={address}
                            onChange={(e) => {
                              setAddress(e.target.value);
                              clearError();
                            }}
                            placeholder={t.cart.addressPlaceholder}
                            aria-invalid={addressInvalid}
                            className={`${FIELD} ${addressInvalid ? INVALID : ""}`}
                          />
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="cart-recipient">{t.cart.recipientLabel}</FieldLabel>
                        <input
                          id="cart-recipient"
                          type="text"
                          autoComplete="name"
                          value={recipient}
                          onChange={(e) => setRecipient(e.target.value)}
                          placeholder={t.cart.recipientPlaceholder}
                          className={FIELD}
                        />
                      </div>
                      <div>
                        <FieldLabel htmlFor="cart-phone">{t.cart.phoneLabel} *</FieldLabel>
                        <input
                          id="cart-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            clearError();
                          }}
                          placeholder={t.cart.phonePlaceholder}
                          aria-invalid={phoneInvalid}
                          className={`${FIELD} ${phoneInvalid ? INVALID : ""}`}
                        />
                      </div>
                    </div>

                    <div>
                      <FieldLabel>{t.cart.dateLabel}</FieldLabel>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(["today", "tomorrow", "custom"] as const).map((d) => (
                          <Segment
                            key={d}
                            active={effectiveDate === d}
                            disabled={d === "today" && !todayOpen}
                            onClick={() => {
                              setDateChoice(d);
                              clearError();
                            }}
                          >
                            {d === "today"
                              ? t.cart.todayLabel
                              : d === "tomorrow"
                                ? t.cart.tomorrowLabel
                                : t.cart.customDateLabel}
                          </Segment>
                        ))}
                      </div>
                      {effectiveDate === "custom" && (
                        <input
                          type="date"
                          aria-label={t.cart.customDateLabel}
                          min={todayIso || undefined}
                          value={customDate}
                          onChange={(e) => {
                            setCustomDate(e.target.value);
                            clearError();
                          }}
                          className={`${FIELD} mt-2`}
                        />
                      )}
                      <p className="label mt-5 mb-2 text-ink-soft">{t.cart.slotLabel}</p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {t.cart.slots.map((slot, idx) => (
                          <Segment
                            key={slot}
                            active={effectiveSlot === idx}
                            disabled={!slots[idx]}
                            onClick={() => setSlotIdx(idx)}
                          >
                            <span className="tabular">{slot}</span>
                          </Segment>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      {[
                        { checked: photoBefore, set: setPhotoBefore, label: t.cart.photoBeforeToggle },
                        { checked: anonymous, set: setAnonymous, label: t.cart.anonymousToggle },
                      ].map((opt) => (
                        <label
                          key={opt.label}
                          className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-[15px] leading-[1.4]"
                        >
                          <span>{opt.label}</span>
                          <input
                            type="checkbox"
                            checked={opt.checked}
                            onChange={(e) => opt.set(e.target.checked)}
                            className="h-5 w-5 shrink-0 accent-midnight"
                          />
                        </label>
                      ))}
                    </div>

                    <div>
                      <FieldLabel htmlFor="cart-card-note">{t.cart.cardNoteLabel}</FieldLabel>
                      <textarea
                        id="cart-card-note"
                        rows={2}
                        maxLength={180}
                        value={cardNote}
                        onChange={(e) => setCardNote(e.target.value)}
                        placeholder={t.cart.cardNotePlaceholder}
                        className={`${FIELD} h-auto resize-none py-3 leading-[1.4]`}
                      />
                    </div>

                    <div>
                      <FieldLabel>{t.cart.paymentLabel}</FieldLabel>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {SELECTABLE_PAYMENTS.map((idx) => (
                          <Segment key={idx} active={paymentIdx === idx} onClick={() => setPaymentIdx(idx)}>
                            {t.cart.payments[idx]}
                          </Segment>
                        ))}
                      </div>
                      <p className="mt-3 text-[14px] leading-[1.5] text-ink-soft">{t.cart.paymentHint}</p>
                    </div>

                    {errorKey && (
                      <p
                        ref={errorRef}
                        role="alert"
                        className="bg-peony/10 px-4 py-3 text-[15px] leading-[1.45] text-peony"
                      >
                        {t.cart[errorKey]}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="shrink-0 bg-paper-deep px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="label text-ink-soft">{t.cart.subtotalLabel}</span>
                  <span className="tabular font-display text-[26px] whitespace-nowrap">
                    {formatPrice(subtotal, lang)}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-[1.45] text-ink-soft">{t.cart.deliveryNote}</p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={handleTelegramOrder}
                    className="label flex h-12 min-w-0 flex-1 items-center justify-center gap-2 bg-midnight px-4 text-paper transition-colors hover:bg-peony"
                  >
                    <span className="truncate">{t.cart.sendTelegramBtn}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[1.5]" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    aria-label={copied ? t.cart.copiedConfirm : t.cart.copyOrderBtn}
                    title={t.cart.copyOrderBtn}
                    className="flex h-12 w-12 shrink-0 items-center justify-center bg-porcelain transition-colors hover:text-peony"
                  >
                    {copied ? <Check className="h-4 w-4 text-peony" /> : <Copy className="h-4 w-4 stroke-[1.5]" />}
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
