"use client";

import React, { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/gl";
import { COPY } from "@/data/copy";
import { getTashkentNowParts } from "@/data/brand";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

interface Spot {
  cx: number;
  cy: number;
  core: number;
  arcs: { d: string; w: number }[];
  dot: boolean;
}

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Leopard rosettes: broken rings of cinnamon around a warmer centre, plus a few solid spots. */
function makeRosettes(): Spot[] {
  const r = rng(20261212);
  const spots: Spot[] = [];
  const R = 26;
  let tries = 0;
  while (spots.length < 30 && tries < 4000) {
    tries++;
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * R;
    const cx = 50 + Math.cos(a) * d;
    const cy = 50 + Math.sin(a) * d;
    const dot = spots.length >= 17;
    const size = dot ? 0.7 + r() * 0.6 : 3 + r() * 1.6;
    const gap = dot ? 1.4 : 2.2;
    if (spots.some((s) => Math.hypot(s.cx - cx, s.cy - cy) < size + (s.dot ? s.core : s.core / 0.7) + gap)) continue;
    const arcs: { d: string; w: number }[] = [];
    if (!dot) {
      const count = 3 + Math.floor(r() * 3);
      let ang = r() * Math.PI * 2;
      for (let i = 0; i < count; i++) {
        const span = ((Math.PI * 2) / count) * (0.5 + r() * 0.28);
        const rad = size * (0.9 + r() * 0.2);
        const x0 = cx + Math.cos(ang) * rad;
        const y0 = cy + Math.sin(ang) * rad;
        const x1 = cx + Math.cos(ang + span) * rad;
        const y1 = cy + Math.sin(ang + span) * rad;
        arcs.push({
          d: `M${r2(x0)} ${r2(y0)}A${r2(rad)} ${r2(rad)} 0 0 1 ${r2(x1)} ${r2(y1)}`,
          w: r2(1.05 + r() * 0.75),
        });
        ang += (Math.PI * 2) / count;
      }
    }
    spots.push({ cx: r2(cx), cy: r2(cy), core: r2(dot ? size : size * 0.7), arcs, dot });
  }
  return spots;
}

const SPOTS = makeRosettes();

export function Thursday() {
  const { lang } = useLanguage();
  const c = COPY[lang].thursday;
  const { scrollToHash } = useSmoothScroll();
  const rootRef = useRef<HTMLElement>(null);
  const spots = SPOTS;
  const [daysTo, setDaysTo] = useState<number | null>(null);

  useEffect(() => {
    const { dayOfWeek } = getTashkentNowParts();
    queueMicrotask(() => setDaysTo((4 - dayOfWeek + 7) % 7));
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-spot]",
        { scale: 0, opacity: 0, transformOrigin: "50% 50%" },
        {
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          stagger: { each: 0.04, from: "random" },
          scrollTrigger: { trigger: "[data-cup]", start: "top 80%", end: "center 45%", scrub: 0.8 },
        }
      );
      gsap.fromTo(
        "[data-foam]",
        { rotate: -28 },
        {
          rotate: 12,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const status =
    daysTo === null ? " " : daysTo === 0 ? c.today : daysTo === 1 ? c.tomorrow : c.countdown(daysTo);

  return (
    <section
      ref={rootRef}
      id="thursday"
      data-tone="dark"
      className="relative overflow-hidden bg-cocoa py-[16vh] text-porcelain lg:py-[20vh]"
    >
      <div className="grid items-center gap-14 page-x lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:col-start-1">
          <h2 className="f-display text-[clamp(44px,7.4vw,124px)] leading-[0.95] font-[300] tracking-[-0.02em] italic">
            {c.title}
          </h2>
          <p className="mt-8 max-w-[38ch] text-[16px] leading-[1.6] text-porcelain/75 lg:mt-10 lg:text-[18px]">
            {c.text}
          </p>
          <p className="mt-6 flex items-center gap-3 text-[16px] text-pink lg:text-[18px]">
            {daysTo === 0 && (
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pink" />
              </span>
            )}
            <span>{status}</span>
          </p>
          <button
            type="button"
            onClick={() => scrollToHash("#addresses")}
            className="link-under mt-10 text-[15px] text-porcelain"
          >
            {c.cta}
          </button>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <svg
            data-cup
            viewBox="0 0 100 100"
            role="img"
            aria-label={c.title}
            className="mx-auto block w-[min(86vw,520px)] overflow-visible"
          >
            <defs>
              <radialGradient id="saucer" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#FFF8F2" />
                <stop offset="70%" stopColor="#F1E3D8" />
                <stop offset="100%" stopColor="#D9C4B5" />
              </radialGradient>
              <radialGradient id="crema" cx="46%" cy="44%" r="60%">
                <stop offset="0%" stopColor="#F2DEC3" />
                <stop offset="55%" stopColor="#E3C29C" />
                <stop offset="88%" stopColor="#C38D5E" />
                <stop offset="100%" stopColor="#7A4A2C" />
              </radialGradient>
              <radialGradient id="cupShade" cx="50%" cy="50%" r="50%">
                <stop offset="80%" stopColor="#000" stopOpacity="0" />
                <stop offset="100%" stopColor="#3A1D16" stopOpacity="0.28" />
              </radialGradient>
              <clipPath id="foamClip">
                <circle cx="50" cy="50" r="29.4" />
              </clipPath>
              <filter id="dust" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="2" seed="7" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="0.7" result="d" />
                <feGaussianBlur in="d" stdDeviation="0.12" />
              </filter>
            </defs>
            {/* saucer */}
            <ellipse cx="51.5" cy="53" rx="48" ry="48" fill="#120806" opacity="0.45" />
            <circle cx="50" cy="50" r="47" fill="url(#saucer)" />
            <circle cx="50" cy="50" r="38.5" fill="#EADBD0" opacity="0.6" />
            {/* handle */}
            <rect x="82" y="45.5" width="15" height="9" rx="4.5" fill="#F7EDE6" />
            <rect x="82" y="45.5" width="15" height="9" rx="4.5" fill="url(#cupShade)" />
            {/* cup */}
            <circle cx="50" cy="50" r="34" fill="#FBF4EF" />
            <circle cx="50" cy="50" r="34" fill="url(#cupShade)" />
            <circle cx="50" cy="50" r="30" fill="url(#crema)" />
            <g data-foam style={{ transformOrigin: "50px 50px", transformBox: "view-box" }}>
              <g filter="url(#dust)" clipPath="url(#foamClip)">
                {spots.map((s, i) => (
                  <g key={i} data-spot style={{ transformBox: "fill-box" }}>
                    {s.dot ? (
                      <circle cx={s.cx} cy={s.cy} r={s.core} fill="#4E2614" opacity="0.85" />
                    ) : (
                      <>
                        <circle cx={s.cx} cy={s.cy} r={s.core} fill="#A9693D" opacity="0.5" />
                        {s.arcs.map((a, j) => (
                          <path
                            key={j}
                            d={a.d}
                            fill="none"
                            stroke="#4A2312"
                            strokeWidth={a.w}
                            strokeLinecap="round"
                            opacity="0.92"
                          />
                        ))}
                      </>
                    )}
                  </g>
                ))}
              </g>
              <circle cx="50" cy="50" r="30" fill="none" stroke="#6B3B21" strokeOpacity="0.35" strokeWidth="1.2" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
