"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useBox } from "@/context/BoxContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { COOKIES, type CookieFlavour } from "@/data/catalog";
import { getGsap } from "@/lib/gsap";

/** The brand's own swatch card, rebuilt as live HTML over the ingredient bed. */
export function SwatchCard({ cookie, className = "" }: { cookie: CookieFlavour; className?: string }) {
  return (
    <div className={`@container flex flex-col bg-paper p-[5%] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)] ${className}`}>
      <div className="relative flex-1" style={{ background: cookie.swatch }}>
        <div className="absolute inset-[7%]">
          <Image src={cookie.image} alt="" fill sizes="200px" className="object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]" />
        </div>
      </div>
      <div className="flex items-end justify-between gap-1 pt-[6%] text-espresso">
        <div className="leading-[1.05]">
          <div className="font-display text-[8.5cqw] font-bold tracking-[0.04em]">CRUMBLE</div>
          <div className="text-[7cqw] tracking-[0.02em]">№ {cookie.no}</div>
        </div>
        <div className="text-right text-[6cqw] uppercase leading-[1.15] text-espresso/70 tabular-nums">
          {cookie.swatch.replace("#", "")}
        </div>
      </div>
    </div>
  );
}

function FlavourCard({ cookie }: { cookie: CookieFlavour }) {
  const { t, lang } = useLanguage();
  const { addFlavour, countOf, isFull } = useBox();
  const { scrollToHash } = useSmoothScroll();
  const count = countOf(cookie.id);
  const [bump, setBump] = useState(0);

  const onAdd = () => {
    if (isFull) {
      scrollToHash("box");
      return;
    }
    if (addFlavour(cookie.id)) setBump((b) => b + 1);
  };

  return (
    <article
      data-card
      className="flex w-[min(68vw,calc((100svh-23rem)*0.8),400px)] shrink-0 flex-col sm:w-[min(40vw,calc((100svh-22rem)*0.8),400px)] lg:w-[min(25vw,calc((100svh-20rem)*0.8),400px)]"
      aria-label={cookie.name}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
        <Image
          src={cookie.bed}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 68vw"
          className="object-cover"
        />
        <SwatchCard cookie={cookie} className="absolute left-[25.2%] top-[23.25%] h-[53.5%] w-[49.6%]" />
        {cookie.top3 && (
          <span className="absolute left-3 top-3 rounded-full bg-paper px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-crimson">
            {t.index.top3}
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-xs opacity-60 tabular-nums">{cookie.no}</span>
          <h3 className="font-display text-lg font-semibold leading-tight tracking-[-0.03em] sm:text-xl">{cookie.name}</h3>
        </div>
        <p className="mt-1.5 line-clamp-3 text-[13px] leading-snug opacity-75 sm:text-sm">{cookie.notes[lang]}</p>
        {cookie.nutrition && (
          <p className="mt-1.5 text-[11px] opacity-60 tabular-nums">
            {t.index.per100}: {t.index.nutrition.protein} {cookie.nutrition.protein} · {t.index.nutrition.fat}{" "}
            {cookie.nutrition.fat} · {t.index.nutrition.carbs} {cookie.nutrition.carbs} · {cookie.nutrition.kcal}{" "}
            {t.index.nutrition.kcal}
          </p>
        )}
        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={onAdd}
            className="relative flex h-11 items-center gap-2 overflow-hidden rounded-full bg-[var(--ink)] pl-4 pr-3 text-[13px] font-semibold text-[var(--sw)] transition-transform active:scale-[0.97]"
          >
            {isFull && count === 0 ? <ArrowRight className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{isFull && count === 0 ? t.box.boxFull : t.index.addToBox}</span>
            <AnimatePresence initial={false}>
              {count > 0 && (
                <motion.span
                  key={bump}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 520, damping: 24 }}
                  className="grid h-6 min-w-6 place-items-center rounded-full bg-[var(--sw)] px-1.5 text-[11px] text-[var(--ink)] tabular-nums"
                  aria-label={`${t.index.inBox}: ${count}`}
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </article>
  );
}

function BoxDock() {
  const { t } = useLanguage();
  const { slots, filled, size, isFull } = useBox();
  const { scrollToHash } = useSmoothScroll();
  return (
    <div className="flex items-center justify-between gap-3 rounded-full bg-[var(--ink)]/10 py-1.5 pl-4 pr-1.5 backdrop-blur-sm">
      <div className="flex min-w-0 items-center gap-3">
        <span className="hidden truncate text-[12px] font-semibold uppercase tracking-[0.14em] min-[420px]:inline">
          {size === "mini" ? t.box.mini : t.box.big}
        </span>
        <span className="flex gap-1" aria-label={`${filled} / ${slots.length}`}>
          {slots.map((s, i) => {
            const c = s ? COOKIES.find((k) => k.id === s) : null;
            return (
              <span
                key={i}
                className="h-3 w-3 rounded-full transition-colors duration-300"
                style={{ background: c ? c.swatch : "transparent", boxShadow: c ? "0 0 0 1.5px var(--ink)" : "inset 0 0 0 1.5px var(--ink)", opacity: c ? 1 : 0.4 }}
              />
            );
          })}
        </span>
        <span className="text-[12px] opacity-70 tabular-nums">
          {filled}/{slots.length}
        </span>
      </div>
      <button
        type="button"
        onClick={() => scrollToHash("box")}
        className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 text-[12px] font-semibold text-[var(--sw)]"
      >
        {isFull ? t.box.boxFull : t.nav.box}
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function FlavourIndex() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const { gsap } = getGsap();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paint = (i: number) => {
      const c = COOKIES[i];
      gsap.to(section, {
        "--sw": c.swatch,
        "--ink": c.ink,
        duration: reduced ? 0 : 0.7,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      // Active card follows the *rendered* track position (the scrubbed tween), not raw scroll.
      const syncActive = () => {
        const cards = track.querySelectorAll<HTMLElement>("[data-card]");
        const x = Number(gsap.getProperty(track, "x")) || 0;
        const dist = distance();
        const center = track.clientWidth * (track.clientWidth < 640 ? 0.5 : 0.42);
        let best = 0;
        let bestD = Infinity;
        cards.forEach((card, i) => {
          const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 + x - center);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        if (dist > 0 && -x >= dist - 2) best = cards.length - 1;
        if (best !== activeRef.current) {
          activeRef.current = best;
          setActive(best);
          paint(best);
        }
      };
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        onUpdate: syncActive,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(distance(), window.innerHeight * 0.5)}`,
          pin: true,
          scrub: reduced ? true : 0.6,
          invalidateOnRefresh: true,
          onRefresh: syncActive,
          snap: reduced
            ? undefined
            : {
                snapTo: (value: number) => {
                  const dist = distance();
                  if (dist <= 0) return value;
                  const center = track.clientWidth * (track.clientWidth < 640 ? 0.5 : 0.42);
                  const points = Array.from(track.querySelectorAll<HTMLElement>("[data-card]")).map((card) =>
                    Math.min(1, Math.max(0, (card.offsetLeft + card.offsetWidth / 2 - center) / dist)),
                  );
                  return points.reduce((a, b) => (Math.abs(b - value) < Math.abs(a - value) ? b : a), points[0]);
                },
                duration: { min: 0.2, max: 0.6 },
                delay: 0.08,
                // nearest card only: a fast fling or an anchor jump must not overshoot to another card
                inertia: false,
                ease: "power2.inOut",
              },
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const current = COOKIES[active];

  return (
    <section
      id="index"
      ref={sectionRef}
      aria-labelledby="index-title"
      className="relative flex h-[100svh] min-h-[620px] flex-col overflow-hidden text-[var(--ink)]"
      style={{ "--sw": COOKIES[0].swatch, "--ink": COOKIES[0].ink, background: "var(--sw)" } as React.CSSProperties}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 pb-5 pt-24 sm:px-8 lg:pt-28">
        <div className="max-w-xl">
          <p className="eyebrow opacity-70">{t.index.eyebrow}</p>
          <h2 id="index-title" className="display mt-2 text-[clamp(1.7rem,6.4vw,3.6rem)]">
            {t.index.title}
          </h2>
          <p className="mt-3 hidden max-w-md text-sm leading-relaxed opacity-75 md:block">{t.index.lead}</p>
        </div>
        <div className="shrink-0 text-right">
          <div className="font-display text-[clamp(2.2rem,7vw,4.5rem)] font-bold leading-none tracking-[-0.05em] tabular-nums">
            {current.no}
          </div>
          <div className="mt-1 text-[11px] uppercase tracking-[0.16em] opacity-60 tabular-nums">
            {t.index.progress} {COOKIES.length}
          </div>
        </div>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          ref={trackRef}
          className="flex h-full items-start gap-4 px-5 will-change-transform sm:gap-6 sm:px-8 lg:gap-8 lg:pl-[max(2rem,calc((100vw-1400px)/2+2rem))]"
        >
          {COOKIES.map((c) => (
            <FlavourCard key={c.id} cookie={c} />
          ))}
          <div aria-hidden className="w-1 shrink-0 sm:w-4" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1400px] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-8 sm:pb-6">
        <div className="mx-auto max-w-md sm:mx-0">
          <BoxDock />
        </div>
      </div>
    </section>
  );
}
