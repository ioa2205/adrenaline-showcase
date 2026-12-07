"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, CreditCard, Send, ShoppingBag, X } from "lucide-react";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { resolveLine, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { addDays, formatDdMm, isoToYmd, tashkentToday, telegramOrderLink, ymdToIso, type YMD } from "@/data/brand";
import {
  buildOrderMessage,
  dateBounds,
  formatPhone,
  normalisePhone,
  validateOrder,
  weekdayLabel,
  type OrderDetails,
  type OrderErrors,
} from "@/lib/order";
import { useIsClient } from "@/lib/useIsClient";

const EASE = [0.22, 1, 0.36, 1] as const;
const FORM_KEY = "crumble_checkout_v1";

const emptyDetails: OrderDetails = { name: "", phoneDigits: "", address: "", dateIso: "", window: null, note: "" };

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-espresso/60">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[12.5px] text-crimson">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-xl bg-espresso/[0.05] px-4 text-[15px] text-espresso placeholder:text-espresso/35 outline-none transition-colors focus:bg-espresso/[0.08] aria-[invalid=true]:bg-crimson/[0.08]";

export function CartDrawer() {
  const { t, lang } = useLanguage();
  const cart = useCart();
  const { lockScroll, unlockScroll, scrollToHash } = useSmoothScroll();
  const isClient = useIsClient();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [details, setDetails] = useState<OrderDetails>(emptyDetails);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [copied, setCopied] = useState(false);
  const [customDate, setCustomDate] = useState(false);
  const [today, setToday] = useState<YMD | null>(null);

  const { isOpen, closeCart } = cart;

  // restore contact details (never the cart itself — that lives in CartContext)
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.sessionStorage.getItem(FORM_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as Partial<OrderDetails>;
          setDetails((d) => ({
            ...d,
            name: typeof saved.name === "string" ? saved.name : "",
            phoneDigits: typeof saved.phoneDigits === "string" ? normalisePhone(saved.phoneDigits) : "",
            address: typeof saved.address === "string" ? saved.address : "",
            note: typeof saved.note === "string" ? saved.note : "",
          }));
        }
      } catch {
        // ignore
      }
    });
  }, []);

  useEffect(() => {
    try {
      const { name, phoneDigits, address, note } = details;
      window.sessionStorage.setItem(FORM_KEY, JSON.stringify({ name, phoneDigits, address, note }));
    } catch {
      // ignore
    }
  }, [details]);

  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    const now = tashkentToday();
    queueMicrotask(() => {
      setToday(now);
      // drop a stale date (e.g. drawer reopened the next day)
      setDetails((d) => {
        const day = isoToYmd(d.dateIso);
        const { min } = dateBounds(now);
        return day && ymdToIso(day) >= ymdToIso(min) ? d : { ...d, dateIso: "" };
      });
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
      unlockScroll();
    };
  }, [isOpen, closeCart, lockScroll, unlockScroll]);

  const quickDates = useMemo(() => {
    if (!today) return [];
    const { min } = dateBounds(today);
    return Array.from({ length: 7 }, (_, i) => addDays(min, i));
  }, [today]);

  const bounds = today ? dateBounds(today) : null;

  const set = <K extends keyof OrderDetails>(key: K, value: OrderDetails[K]) => {
    setDetails((d) => ({ ...d, [key]: value }));
    const errKey = key === "phoneDigits" ? "phone" : key === "dateIso" ? "date" : key;
    if (errKey in errors) setErrors((e) => ({ ...e, [errKey]: undefined }));
  };

  const message = () => buildOrderMessage(cart.items, details, lang);

  const submit = () => {
    if (!today) return;
    const found = validateOrder(details, today, lang);
    setErrors(found);
    const first = (["name", "phone", "address", "date"] as const).find((k) => found[k]);
    if (first) {
      document.getElementById(`checkout-${first}`)?.focus();
      document.getElementById(`checkout-${first}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    const url = telegramOrderLink(message());
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
  };

  const copy = async () => {
    const text = message();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const goBuild = () => {
    closeCart();
    window.setTimeout(() => scrollToHash("box"), 120);
  };

  if (!isClient) return null;

  const empty = cart.items.length === 0;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-[65]" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.button
            type="button"
            aria-label={t.nav.close}
            tabIndex={-1}
            onClick={closeCart}
            className="absolute inset-0 bg-cherry/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-paper text-espresso shadow-[-30px_0_80px_-30px_rgba(43,10,14,0.5)] sm:rounded-l-[1.75rem]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <header className="flex items-center justify-between gap-3 px-5 pb-3 pt-[max(1rem,env(safe-area-inset-top))] sm:px-7 sm:pt-6">
              <h2 id="cart-title" className="font-display text-2xl font-semibold tracking-[-0.03em]">
                {t.cart.title}
                <span className="ml-2 align-middle text-sm font-normal text-muted tabular-nums">{cart.totalCount}</span>
              </h2>
              <div className="flex items-center gap-1">
                {!empty && (
                  <button
                    type="button"
                    onClick={cart.clearCart}
                    className="h-10 rounded-full px-3 text-[13px] text-muted transition-colors hover:text-crimson"
                  >
                    {t.cart.clear}
                  </button>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeCart}
                  aria-label={t.nav.close}
                  className="grid h-11 w-11 place-items-center rounded-full bg-espresso/[0.06] transition-colors hover:bg-espresso/[0.1]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            {empty ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 pb-16 text-center">
                <div className="relative h-36 w-36 overflow-hidden rounded-full bg-cream">
                  <Image src="/images/boxes/box-six.webp" alt="" fill sizes="144px" className="object-cover opacity-90" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.03em]">{t.cart.emptyTitle}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{t.cart.emptyText}</p>
                <button
                  type="button"
                  onClick={goBuild}
                  className="mt-6 flex h-12 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-semibold text-cream"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {t.cart.explore}
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7" data-lenis-prevent>
                <ul className="flex flex-col">
                  <AnimatePresence initial={false}>
                    {cart.items.map((item, i) => {
                      const r = resolveLine(item.line, lang);
                      if (!r) return null;
                      return (
                        <motion.li
                          key={item.lineId}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="relative overflow-hidden"
                        >
                          {i > 0 && <span aria-hidden className="hairline absolute inset-x-0 top-0 text-espresso" />}
                          <div className="flex gap-4 py-4">
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl" style={{ background: r.swatch }}>
                              {r.image && <Image src={r.image} alt="" fill sizes="80px" className="object-cover" />}
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <div className="flex items-start justify-between gap-3">
                                <h3 className="text-[14.5px] font-semibold leading-snug">{r.title}</h3>
                                <span className="shrink-0 text-[13.5px] font-semibold tabular-nums">
                                  {r.unitPrice === null ? t.cart.onRequest : formatPrice(r.unitPrice * item.quantity, lang)}
                                </span>
                              </div>
                              {r.detail && <p className="mt-1 line-clamp-3 text-[12.5px] leading-snug text-muted">{r.detail}</p>}
                              <div className="mt-3 flex items-center justify-between gap-3">
                                <QuantityStepper
                                  qty={item.quantity}
                                  onIncrement={() => cart.updateQuantity(item.lineId, 1)}
                                  onDecrement={() => cart.updateQuantity(item.lineId, -1)}
                                  incrementLabel={`${t.cart.increase}: ${r.title}`}
                                  decrementLabel={`${item.quantity <= 1 ? t.cart.remove : t.cart.decrease}: ${r.title}`}
                                />
                                <button
                                  type="button"
                                  onClick={() => cart.removeItem(item.lineId)}
                                  className="text-[12.5px] text-muted underline decoration-espresso/20 underline-offset-4 hover:text-crimson"
                                >
                                  {t.cart.remove}
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>

                <div className="mt-2 rounded-2xl bg-cream p-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-sm text-muted">{t.cart.subtotal}</span>
                    <span className="font-display text-xl font-bold tracking-[-0.03em] tabular-nums">
                      {formatPrice(cart.subtotal, lang)}
                    </span>
                  </div>
                  {cart.hasUnpriced && <p className="mt-1 text-right text-[12px] text-muted">{t.cart.includesOnRequest}</p>}
                </div>

                <form
                  className="mt-8 flex flex-col gap-5"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    submit();
                  }}
                >
                  <h3 className="font-display text-lg font-semibold tracking-[-0.03em]">{t.cart.details}</h3>

                  <Field id="checkout-name" label={t.cart.name} error={errors.name}>
                    <input
                      id="checkout-name"
                      className={inputClass}
                      value={details.name}
                      onChange={(e) => set("name", e.target.value.slice(0, 60))}
                      placeholder={t.cart.namePlaceholder}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "checkout-name-error" : undefined}
                    />
                  </Field>

                  <Field id="checkout-phone" label={t.cart.phone} error={errors.phone}>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-espresso/70">
                        +998
                      </span>
                      <input
                        id="checkout-phone"
                        type="tel"
                        inputMode="numeric"
                        className={`${inputClass} pl-[4.1rem] tabular-nums`}
                        value={formatPhone(details.phoneDigits)}
                        onChange={(e) => set("phoneDigits", normalisePhone(e.target.value))}
                        placeholder="90 123 45 67"
                        autoComplete="tel-national"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
                      />
                    </div>
                  </Field>

                  <Field id="checkout-address" label={t.cart.address} error={errors.address}>
                    <input
                      id="checkout-address"
                      className={inputClass}
                      value={details.address}
                      onChange={(e) => set("address", e.target.value.slice(0, 160))}
                      placeholder={t.cart.addressPlaceholder}
                      autoComplete="street-address"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? "checkout-address-error" : undefined}
                    />
                  </Field>

                  <Field id="checkout-date" label={t.cart.date} error={errors.date}>
                    <div
                      id="checkout-date"
                      tabIndex={-1}
                      role="radiogroup"
                      aria-label={t.cart.date}
                      aria-invalid={Boolean(errors.date)}
                      className="grid grid-cols-4 gap-1.5 outline-none"
                    >
                      {quickDates.map((day) => {
                        const iso = ymdToIso(day);
                        const active = !customDate && details.dateIso === iso;
                        return (
                          <button
                            key={iso}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            aria-label={`${weekdayLabel(day, lang)} ${formatDdMm(day)}`}
                            onClick={() => {
                              setCustomDate(false);
                              set("dateIso", iso);
                            }}
                            className={`flex h-14 flex-col items-center justify-center rounded-xl text-center transition-colors ${
                              active ? "bg-crimson text-cream" : "bg-espresso/[0.05] text-espresso hover:bg-espresso/[0.08]"
                            }`}
                          >
                            <span className="text-[11px] uppercase tracking-[0.08em] opacity-70">{weekdayLabel(day, lang)}</span>
                            <span className="text-[14px] font-semibold tabular-nums">{formatDdMm(day)}</span>
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        role="radio"
                        aria-checked={customDate}
                        onClick={() => {
                          setCustomDate(true);
                          set("dateIso", "");
                        }}
                        className={`flex h-14 items-center justify-center rounded-xl px-1 text-center text-[12px] font-semibold leading-tight transition-colors ${
                          customDate ? "bg-crimson text-cream" : "bg-espresso/[0.05] text-espresso hover:bg-espresso/[0.08]"
                        }`}
                      >
                        {t.cart.otherDate}
                      </button>
                    </div>
                    {customDate && bounds && (
                      <input
                        type="date"
                        aria-label={t.cart.otherDate}
                        className={`${inputClass} mt-2`}
                        min={ymdToIso(bounds.min)}
                        max={ymdToIso(bounds.max)}
                        value={details.dateIso}
                        onChange={(e) => set("dateIso", e.target.value)}
                      />
                    )}
                  </Field>

                  <div>
                    <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-espresso/60">
                      {t.cart.window}
                    </span>
                    <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label={t.cart.window}>
                      {t.cart.windows.map((w, i) => {
                        const active = details.window === i;
                        return (
                          <button
                            key={w}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => set("window", active ? null : i)}
                            className={`h-11 rounded-xl text-[13.5px] font-medium transition-colors ${
                              active ? "bg-espresso text-cream" : "bg-espresso/[0.05] text-espresso hover:bg-espresso/[0.08]"
                            }`}
                          >
                            {w}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-1.5 text-[12px] text-muted">{t.cart.windowNote}</p>
                  </div>

                  <Field id="checkout-note" label={t.cart.note}>
                    <textarea
                      id="checkout-note"
                      rows={3}
                      className={`${inputClass} h-auto resize-none py-3 leading-relaxed`}
                      value={details.note}
                      onChange={(e) => set("note", e.target.value.slice(0, 400))}
                      placeholder={t.cart.notePlaceholder}
                    />
                  </Field>

                  <div className="rounded-2xl bg-cream p-4">
                    <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-espresso/60">
                      <CreditCard className="h-4 w-4" />
                      {t.cart.payment}
                    </div>
                    <p className="mt-2 text-sm text-espresso">{t.cart.paymentText}</p>
                    <div className="mt-3 flex items-center gap-2">
                      {["Click", "Payme"].map((p) => (
                        <span key={p} className="rounded-full bg-espresso/[0.06] px-3 py-1 text-[12px] font-semibold text-espresso/50">
                          {p}
                        </span>
                      ))}
                      <span className="text-[12px] text-muted">{t.cart.paymentSoon}</span>
                    </div>
                  </div>

                  <div className="sticky bottom-0 -mx-5 flex flex-col gap-2 bg-paper/95 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:-mx-7 sm:px-7">
                    <button
                      type="submit"
                      className="flex h-14 items-center justify-center gap-2 rounded-full bg-crimson text-[15px] font-semibold text-cream transition-transform active:scale-[0.98]"
                    >
                      <Send className="h-4 w-4" />
                      {t.cart.send}
                    </button>
                    <button
                      type="button"
                      onClick={copy}
                      aria-label={copied ? t.cart.copied : t.cart.copy}
                      className="flex h-11 items-center justify-center gap-2 rounded-full text-[13.5px] font-medium text-espresso/75 hover:text-espresso"
                    >
                      {copied ? <Check className="h-4 w-4 text-crimson" /> : <Copy className="h-4 w-4" />}
                      <span>{copied ? t.cart.copied : t.cart.copy}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
