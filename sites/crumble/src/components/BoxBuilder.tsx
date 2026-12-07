"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Dices, Eraser, Send, ShoppingBag, Sparkles, X } from "lucide-react";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { useBox } from "@/context/BoxContext";
import { useCart } from "@/context/CartContext";
import { BOXES, COOKIES, findCookie, type BoxSize } from "@/data/catalog";
import { telegramOrderLink } from "@/data/brand";
import { Reveal } from "@/components/Reveal";

const CRUMB_COLORS = ["#C98B4A", "#8A5A2B", "#E7C08A", "#5B3420", "#F3DDB5"];

function CrumbBurst({ seed }: { seed: number }) {
  const crumbs = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + ((seed * 7) % 10) / 10;
        const d = 34 + ((i * 53 + seed * 11) % 30);
        return {
          x: Math.cos(a) * d,
          y: Math.sin(a) * d,
          s: 3 + ((i * 29 + seed) % 5),
          c: CRUMB_COLORS[(i + seed) % CRUMB_COLORS.length],
          r: (i * 47) % 180,
        };
      }),
    [seed],
  );
  return (
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-20">
      {crumbs.map((c, i) => (
        <motion.span
          key={i}
          className="absolute rounded-[35%]"
          style={{ width: c.s, height: c.s, background: c.c, left: -c.s / 2, top: -c.s / 2 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{ x: c.x, y: c.y + 18, opacity: 0, rotate: c.r, scale: 0.6 }}
          transition={{ duration: 0.75, ease: [0.2, 0.8, 0.3, 1] }}
        />
      ))}
    </span>
  );
}

function BoxVisual() {
  const { t } = useLanguage();
  const { slots, size, removeAt, pulse, filled } = useBox();
  const [burst, setBurst] = useState<{ key: number; index: number } | null>(null);
  const lastPulse = useRef(pulse);

  useEffect(() => {
    if (pulse === lastPulse.current) return;
    lastPulse.current = pulse;
    const index = Math.max(0, filled - 1);
    queueMicrotask(() => setBurst({ key: pulse, index }));
  }, [pulse, filled]);

  const cols = 3;
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* lid, hinged open behind the tray */}
      <div
        className="relative mx-[4%] flex h-24 items-center justify-center rounded-t-[1.6rem] sm:h-28"
        style={{
          background: "linear-gradient(180deg, #c9c8c1 0%, #b3b2aa 100%)",
          transform: "perspective(900px) rotateX(38deg)",
          transformOrigin: "bottom",
        }}
      >
        <div className="flex flex-col items-center leading-none text-white">
          <span className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Crumble</span>
          <span className="-mt-0.5 self-end pr-1 font-script text-lg">pastry</span>
        </div>
      </div>
      <div
        className="relative rounded-[1.6rem] p-[5%] shadow-[0_40px_80px_-40px_rgba(42,23,18,0.55)]"
        style={{ background: "linear-gradient(160deg, #d3d2cb 0%, #b9b8b0 55%, #a4a39a 100%)" }}
      >
        <div
          className="grid gap-[4%] rounded-[1.1rem] p-[4%]"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            background: "linear-gradient(180deg, #e7e5df, #dcdad3)",
            boxShadow: "inset 0 2px 10px rgba(0,0,0,0.12)",
          }}
        >
          {slots.map((id, i) => {
            const cookie = id ? findCookie(id) : null;
            return (
              <div key={`${size}-${i}`} className="relative aspect-square">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: "radial-gradient(circle at 50% 40%, #d6d4cc, #c4c2ba)", boxShadow: "inset 0 4px 10px rgba(0,0,0,0.18)" }}
                />
                <AnimatePresence>
                  {cookie ? (
                    <motion.button
                      key={cookie.id + i}
                      type="button"
                      onClick={() => removeAt(i)}
                      aria-label={`${t.box.removeSlot}: ${cookie.name}`}
                      className="group absolute inset-[3%] rounded-full"
                      initial={{ y: -60, scale: 1.25, opacity: 0, rotate: -25 }}
                      animate={{ y: 0, scale: 1, opacity: 1, rotate: (i * 37) % 30 - 15 }}
                      exit={{ scale: 0.6, opacity: 0, y: -20 }}
                      transition={{ type: "spring", stiffness: 380, damping: 22 }}
                    >
                      <Image
                        src={cookie.image}
                        alt={cookie.name}
                        fill
                        sizes="160px"
                        className="rounded-full object-cover drop-shadow-[0_8px_10px_rgba(0,0,0,0.3)]"
                      />
                      <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-paper text-espresso opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <X className="h-3.5 w-3.5" />
                      </span>
                    </motion.button>
                  ) : (
                    <motion.span
                      key={`empty-${i}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 grid place-items-center text-[10px] uppercase tracking-[0.14em] text-espresso/35"
                      aria-label={t.box.emptySlot}
                    >
                      {i + 1}
                    </motion.span>
                  )}
                </AnimatePresence>
                {burst && burst.index === i && <CrumbBurst key={burst.key} seed={burst.key} />}
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-4 text-center text-xs uppercase tracking-[0.16em] text-muted tabular-nums">
        {size === "mini" ? t.box.mini : t.box.big} · {filled}/{slots.length} {t.box.filled}
      </p>
    </div>
  );
}

export function BoxBuilder() {
  const { t, lang } = useLanguage();
  const box = useBox();
  const { addLine } = useCart();
  const sizes: BoxSize[] = ["mini", "big"];

  const addToCart = () => {
    addLine({ kind: "box", size: box.size, flavours: [...box.slots] });
    box.clear();
  };

  const empty = box.slots.length - box.filled;

  return (
    <section id="box" aria-labelledby="box-title" className="relative bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-crimson">{t.box.eyebrow}</p>
          <h2 id="box-title" className="display mt-3 text-[clamp(2rem,7vw,4.6rem)] text-espresso">
            {t.box.title}
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">{t.box.lead}</p>
        </Reveal>

        <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28">
            <BoxVisual />
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label={t.box.eyebrow}>
              {sizes.map((s) => {
                const active = box.size === s;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => box.setSize(s)}
                    className={`flex flex-col items-start rounded-2xl p-4 text-left transition-colors duration-300 sm:p-5 ${
                      active ? "bg-crimson text-cream" : "bg-espresso/[0.05] text-espresso hover:bg-espresso/[0.08]"
                    }`}
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-75">
                      {s === "mini" ? t.box.mini : t.box.big}
                    </span>
                    <span className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                      {BOXES[s].slots}
                      <span className="ml-1 text-sm font-medium tracking-normal opacity-70">{t.box.pieces}</span>
                    </span>
                    <span className="mt-1 text-sm tabular-nums opacity-85">{formatPrice(BOXES[s].price, lang)}</span>
                  </button>
                );
              })}
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="eyebrow text-espresso/70">{t.box.pickTitle}</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={box.presetTop3}
                    className="flex h-9 items-center gap-1.5 rounded-full bg-espresso/[0.06] px-3.5 text-[13px] text-espresso hover:bg-espresso/[0.1]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-crimson" />
                    {t.box.presetTop3}
                  </button>
                  <button
                    type="button"
                    onClick={box.presetSurprise}
                    className="flex h-9 items-center gap-1.5 rounded-full bg-espresso/[0.06] px-3.5 text-[13px] text-espresso hover:bg-espresso/[0.1]"
                  >
                    <Dices className="h-3.5 w-3.5 text-crimson" />
                    {t.box.presetSurprise}
                  </button>
                  <button
                    type="button"
                    onClick={box.clear}
                    disabled={box.filled === 0}
                    className="flex h-9 items-center gap-1.5 rounded-full bg-espresso/[0.06] px-3.5 text-[13px] text-espresso hover:bg-espresso/[0.1] disabled:opacity-40"
                  >
                    <Eraser className="h-3.5 w-3.5" />
                    {t.box.clear}
                  </button>
                </div>
              </div>
              {/* phones: compact 5×2 grid of cookies */}
              <ul className="mt-4 grid grid-cols-5 gap-x-2 gap-y-3 sm:hidden">
                {COOKIES.map((c) => {
                  const n = box.countOf(c.id);
                  return (
                    <li key={c.id} className="flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => box.addFlavour(c.id)}
                        disabled={box.isFull}
                        aria-label={`${t.index.addToBox}: ${c.name}`}
                        className="relative aspect-square w-full rounded-full transition-transform active:scale-90 disabled:opacity-60"
                        style={{ background: c.swatch }}
                      >
                        <Image src={c.image} alt="" fill sizes="72px" className="rounded-full object-cover p-[6%]" />
                        {n > 0 && (
                          <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-crimson px-1 text-[10px] font-semibold text-cream tabular-nums">
                            {n}
                          </span>
                        )}
                      </button>
                      <span className="mt-1 line-clamp-2 text-center text-[10px] leading-tight text-espresso/75">{c.name}</span>
                    </li>
                  );
                })}
              </ul>
              <ul className="mt-4 hidden grid-cols-2 gap-2 sm:grid">
                {COOKIES.map((c) => {
                  const n = box.countOf(c.id);
                  return (
                    <li key={c.id}>
                      <div className="flex h-14 items-center gap-1 rounded-2xl bg-espresso/[0.04] pr-1.5 transition-colors hover:bg-espresso/[0.07]">
                        <button
                          type="button"
                          onClick={() => box.addFlavour(c.id)}
                          disabled={box.isFull}
                          className="flex h-full min-w-0 flex-1 items-center gap-3 rounded-2xl pl-2 text-left disabled:cursor-not-allowed"
                          aria-label={`${t.index.addToBox}: ${c.name}`}
                        >
                          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full" style={{ background: c.swatch }}>
                            <Image src={c.image} alt="" fill sizes="40px" className="object-cover" />
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-espresso">{c.name}</span>
                        </button>
                        {n > 0 ? (
                          <button
                            type="button"
                            onClick={() => box.removeFlavour(c.id)}
                            aria-label={`${t.box.removeSlot}: ${c.name}`}
                            className="flex h-8 items-center gap-1 rounded-full bg-crimson pl-2.5 pr-2 text-[12px] font-semibold text-cream tabular-nums"
                          >
                            ×{n}
                            <X className="h-3 w-3 opacity-80" />
                          </button>
                        ) : (
                          <span className="pr-2 text-[11px] text-muted tabular-nums">{c.no}</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-3xl bg-cream p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-muted">
                  {box.size === "mini" ? t.box.mini : t.box.big} · {box.filled}/{box.slots.length}
                </span>
                <span className="font-display text-2xl font-bold tracking-[-0.03em] text-espresso tabular-nums">
                  {formatPrice(BOXES[box.size].price, lang)}
                </span>
              </div>
              <button
                type="button"
                onClick={addToCart}
                className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-crimson text-[15px] font-semibold text-cream transition-transform active:scale-[0.98]"
              >
                <ShoppingBag className="h-4 w-4" />
                {t.box.addFull}
              </button>
              <p className="mt-3 min-h-5 text-center text-[13px] text-muted" aria-live="polite">
                {box.isFull
                  ? t.box.boxFull
                  : box.filled === 0
                    ? `${t.box.chefChoice} · ${empty} ${t.box.pieces}`
                    : `${t.box.addPartial} (${empty} ${t.box.pieces})`}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-muted">
              {t.box.guideNote}{" "}
              <a
                href={telegramOrderLink(t.box.guideText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-crimson underline decoration-crimson/30 underline-offset-4 hover:decoration-crimson"
              >
                <Send className="h-3.5 w-3.5" />
                {t.box.guideCta}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
