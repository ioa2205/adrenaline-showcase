"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Send } from "lucide-react";
import { ArtFruit3D, type AnchorPoint, type FruitId } from "@/components/ArtFruit3D";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { ART_DESSERTS } from "@/data/catalog";
import { telegramOrderLink } from "@/data/brand";
import { getGsap } from "@/lib/gsap";
import { useIsClient } from "@/lib/useIsClient";

const EASE = [0.22, 1, 0.36, 1] as const;
/** Auto-cycle: each art dessert stays on stage this long before the next one spins in. */
const CYCLE_MS = 6500;
/** After the visitor picks or spins a dessert, auto-cycling waits this long. */
const HOLD_MS = 12000;
const ORDER = ART_DESSERTS.map((a) => a.id as FruitId);
/** Backdrop glow behind the dessert, tinted per fruit and cross-faded. */
const GLOW: Record<FruitId, string> = {
  raspberry: "rgba(255, 92, 112, 0.36)",
  mango: "rgba(255, 166, 60, 0.32)",
  blueberry: "rgba(128, 138, 255, 0.3)",
};

export function Hero() {
  const { t, lang } = useLanguage();
  const { scrollToHash } = useSmoothScroll();
  const reduced = useReducedMotion() ?? false;
  const isClient = useIsClient();
  const [fruit, setFruit] = useState<FruitId>("raspberry");
  const [fallback, setFallback] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<HTMLOListElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGGElement>(null);
  const progressRef = useRef(0);
  const barRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const holdUntilRef = useRef(0);
  const hoverRef = useRef(false);
  const readyRef = useRef(false); // the countdown starts once the first dessert is actually on screen

  const art = ART_DESSERTS.find((a) => a.id === fruit)!;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const portrait = () => window.innerWidth / window.innerHeight < 0.85;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * (portrait() ? 1.05 : 1.35))}`,
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        },
      });
      tl.to(hintRef.current, { opacity: 0, duration: 0.08 }, 0)
        .to(copyRef.current, { yPercent: -10, autoAlpha: 0, duration: 0.3 }, 0.12)
        .fromTo(
          layersRef.current ? Array.from(layersRef.current.children) : [],
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.07, duration: 0.18 },
          0.5,
        )
        .to({}, { duration: 0.12 });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  const onReady = useCallback(() => {
    readyRef.current = true;
  }, []);

  /** Pause auto-cycling for a while after the visitor takes control. */
  const hold = useCallback(() => {
    holdUntilRef.current = performance.now() + HOLD_MS;
    elapsedRef.current = 0;
  }, []);

  // Auto-cycle the art desserts while the hero sits closed at the top; the active chip shows the countdown.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) return;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(100, now - last);
      last = now;
      const paused =
        !readyRef.current || hoverRef.current || now < holdUntilRef.current || (progressRef.current ?? 0) > 0.02 || document.hidden;
      if (!paused) elapsedRef.current += dt;
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, elapsedRef.current / CYCLE_MS)})`;
      if (elapsedRef.current >= CYCLE_MS) {
        elapsedRef.current = 0;
        setFruit((f) => ORDER[(ORDER.indexOf(f) + 1) % ORDER.length]);
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(section);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced]);

  // Leader lines from each layer label to its layer on the 3D cut face.
  const onAnchors = useCallback((points: AnchorPoint[], open: number) => {
    const group = linesRef.current;
    const list = layersRef.current;
    const section = sectionRef.current;
    if (!group || !list || !section) return;
    const fade = Math.min(1, Math.max(0, (open - 0.72) / 0.22));
    group.style.opacity = String(fade);
    if (fade <= 0) return;
    const base = section.getBoundingClientRect();
    const dots = list.querySelectorAll<HTMLElement>("[data-dot]");
    const lines = group.querySelectorAll("line");
    const circles = group.querySelectorAll("circle");
    dots.forEach((dot, i) => {
      const r = dot.getBoundingClientRect();
      const x1 = r.left + r.width / 2 - base.left;
      const y1 = r.top + r.height / 2 - base.top;
      const p = points[i];
      lines[i]?.setAttribute("x1", String(x1));
      lines[i]?.setAttribute("y1", String(y1));
      lines[i]?.setAttribute("x2", String(p.x));
      lines[i]?.setAttribute("y2", String(p.y));
      circles[i]?.setAttribute("cx", String(p.x));
      circles[i]?.setAttribute("cy", String(p.y));
    });
  }, []);

  const goBox = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToHash("box");
  };

  const showCanvas = isClient && !fallback;

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-cherry text-cream"
    >
      {/* velvet backdrop with a glow behind the fruit */}
      <div aria-hidden className="velvet absolute inset-0 opacity-90" />
      {ART_DESSERTS.map((a) => (
        <div
          key={a.id}
          aria-hidden
          className="glow-breathe absolute inset-0 transition-opacity duration-[1400ms] ease-out [--gx:50%] [--gy:30%] lg:[--gx:72%] lg:[--gy:47%]"
          style={{
            opacity: a.id === fruit ? 1 : 0,
            transformOrigin: "var(--gx) var(--gy)",
            background: `radial-gradient(54% 44% at var(--gx) var(--gy), ${GLOW[a.id as FruitId]}, transparent 68%)`,
          }}
        />
      ))}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(43,10,14,0.55) 0%, rgba(43,10,14,0) 30%, rgba(43,10,14,0.0) 60%, rgba(43,10,14,0.75) 100%)",
        }}
      />

      {showCanvas && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <ArtFruit3D
            fruit={fruit}
            progressRef={progressRef}
            reduced={reduced}
            label={t.hero.canvasLabel}
            onFallback={() => {
              readyRef.current = true;
              setFallback(true);
            }}
            onAnchors={reduced ? undefined : onAnchors}
            onInteract={hold}
            onReady={onReady}
          />
        </motion.div>
      )}

      {fallback && (
        <div className="absolute inset-x-0 top-[13%] flex justify-center lg:inset-y-0 lg:left-auto lg:right-[8%] lg:top-0 lg:items-center">
          <div className="relative aspect-square w-[min(62vw,420px)] overflow-hidden rounded-full">
            <Image
              src={art.art}
              alt={t.hero.fallbackAlt}
              fill
              sizes="(min-width: 1024px) 420px, 62vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
        <g ref={linesRef} style={{ opacity: 0 }} stroke="#FBF7F1" strokeWidth="1" fill="#FBF7F1">
          {[0, 1, 2].map((i) => (
            <React.Fragment key={i}>
              <line strokeOpacity="0.55" />
              <circle r="3.5" />
            </React.Fragment>
          ))}
        </g>
      </svg>

      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24 sm:px-8 lg:justify-center lg:pb-16">
        <div ref={copyRef} className="max-w-[46rem] lg:max-w-[52%]">
          <div
            className="fade-up pointer-events-auto isolate mb-5 flex flex-wrap items-center gap-1.5 sm:gap-2 lg:mb-7"
            style={{ animationDelay: "0.05s" }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") hoverRef.current = true;
            }}
            onPointerLeave={() => (hoverRef.current = false)}
            onFocus={() => (hoverRef.current = true)}
            onBlur={() => (hoverRef.current = false)}
          >
            <span className="eyebrow mr-1 hidden text-cream/60 sm:inline">{t.hero.fruitLabel}</span>
            {ART_DESSERTS.map((a) => {
              const active = a.id === fruit;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    setFruit(a.id);
                    hold();
                  }}
                  aria-pressed={active}
                  className={`relative flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[12px] transition-colors duration-300 sm:h-9 sm:gap-2 sm:px-3 sm:text-[13px] ${
                    active ? "text-cherry" : "bg-white/10 text-cream/80 hover:bg-white/15"
                  }`}
                >
                  {/* The pill stacks in the group (isolate), not per button, so while it slides it stays under every label. */}
                  {active && (
                    <motion.span
                      layoutId="hero-fruit-chip"
                      aria-hidden
                      className="absolute inset-0 -z-10 overflow-hidden rounded-full bg-cream"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    >
                      {!reduced && (
                        <span
                          ref={barRef}
                          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-crimson/50"
                          style={{ transform: "scaleX(0)" }}
                        />
                      )}
                    </motion.span>
                  )}
                  <span className="h-3 w-3 rounded-full" style={{ background: a.swatch }} />
                  {a.name[lang]}
                </button>
              );
            })}
          </div>

          <p className="fade-up eyebrow text-cream/70" style={{ animationDelay: "0.1s" }}>
            {t.hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="display mt-3 text-[clamp(2.35rem,9.6vw,5.4rem)] lg:text-[min(6.1vw,7.4rem)]"
          >
            {t.hero.title.map((line, i) => (
              <span key={`${lang}-${i}`} className="block overflow-hidden pb-[0.06em]">
                <span
                  className={`rise block ${i === 1 ? "text-[#F6B3BB]" : ""}`}
                  style={{ animationDelay: `${0.15 + i * 0.1}s` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p
            className="fade-up mt-4 max-w-[30rem] text-pretty text-[14px] leading-relaxed text-cream/75 sm:mt-5 sm:text-base"
            style={{ animationDelay: "0.42s" }}
          >
            {t.hero.lead}
          </p>
          <div className="fade-up pointer-events-auto mt-6 flex gap-2 sm:mt-7 sm:gap-3" style={{ animationDelay: "0.52s" }}>
            <a
              href="#box"
              onClick={goBox}
              className="flex h-12 items-center gap-2 rounded-full bg-cream px-5 text-sm font-semibold text-crimson transition-transform active:scale-[0.97] sm:h-13 sm:px-6"
            >
              {t.hero.ctaBox}
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={telegramOrderLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-medium text-cream transition-colors hover:bg-white/15 sm:h-13 sm:px-6"
            >
              <Send className="h-4 w-4" />
              <span className="sm:hidden">Telegram</span>
              <span className="hidden sm:inline">{t.hero.ctaTelegram}</span>
            </a>
          </div>
        </div>

        {/* Layer labels: revealed as the dessert splits open */}
        {!reduced && (
          <div className="pointer-events-none absolute inset-x-5 bottom-[max(1.75rem,env(safe-area-inset-bottom))] sm:inset-x-8 lg:bottom-auto lg:left-8 lg:right-auto lg:top-1/2 lg:w-[34%] lg:-translate-y-1/2">
            <ol ref={layersRef} className="flex flex-col gap-3.5 sm:gap-5">
              <li className="invisible opacity-0">
                <p className="eyebrow text-cream/60">
                  {t.hero.layersTitle} · {art.name[lang]}
                </p>
              </li>
              {t.hero.layers.map((layer, i) => (
                <li key={i} className="invisible flex items-start gap-4 opacity-0">
                  <span className="font-display text-xs text-cream/50 tabular-nums">0{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg font-semibold tracking-[-0.03em] sm:text-2xl">
                        {layer.title}
                      </span>
                      <span data-dot className="h-1.5 w-1.5 rounded-full bg-cream" />
                    </div>
                    <p className="mt-1 text-[13px] text-cream/65 sm:text-sm">{layer.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div
          ref={hintRef}
          className="absolute bottom-6 right-5 hidden items-center gap-3 text-cream/60 sm:right-8 lg:flex"
        >
          <span className="eyebrow">{t.hero.scrollHint}</span>
          <span className="relative block h-10 w-px overflow-hidden bg-cream/20">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-cream"
              animate={reduced ? undefined : { y: [-16, 40] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
