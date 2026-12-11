"use client";

import React, { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/gl";
import { BRAND } from "@/data/brand";
import { COPY } from "@/data/copy";
import { useLanguage } from "@/context/LanguageContext";

function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (n: number) => Math.round(n * 10) / 10;

/** One loaded brush pass: many bristles along a soft S-curve, drying out at the tail. */
function makeBristles() {
  const rand = rng(23);
  const out: { d: string; w: number; o: number; dash?: string }[] = [];
  const N = 54;
  for (let i = 0; i < N; i++) {
    const k = i / (N - 1); // 0..1 across the brush width
    const edge = Math.abs(k - 0.5) * 2; // 0 centre, 1 edge
    const dy = -92 + k * 184 + (rand() - 0.5) * 5;
    const x0 = 36 + rand() * 28 + edge * edge * 50;
    const x1 = 968 - rand() * 60 - edge * edge * (120 + rand() * 160);
    const pts: string[] = [];
    for (let x = x0; x <= x1; x += 18) {
      const y = 128 + 30 * Math.sin((x / 1000) * Math.PI * 1.7 + 0.5) + dy * (1 - 0.12 * (x / 1000));
      pts.push(`${f1(x)} ${f1(y)}`);
    }
    let dash: string | undefined;
    if (edge > 0.55 || rand() < 0.22) {
      const segs: number[] = [];
      let total = 0;
      const len = x1 - x0;
      while (total < len * 1.1) {
        const on = 40 + rand() * (total < len * 0.45 ? 260 : 90);
        const off = 4 + rand() * (total < len * 0.45 ? 14 : 46) * (0.4 + edge);
        segs.push(f1(on), f1(off));
        total += on + off;
      }
      dash = segs.join(" ");
    }
    out.push({
      d: `M${pts.join(" L")}`,
      w: f1(3.2 + rand() * 4.6 - edge * 1.4),
      o: f1(0.5 + rand() * 0.5 - edge * 0.18),
      dash,
    });
  }
  return out;
}

const BRISTLES = makeBristles();

/** A dry-brush stroke, like the one on Bika's bags and boxes. */
export function BrushStroke({ className = "", color = "#FAF2EC" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 1000 256" className={className} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <filter id="brush-rough" x="-2%" y="-10%" width="104%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.09" numOctaves="2" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#brush-rough)" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
        {BRISTLES.map((b, i) => (
          <path key={i} d={b.d} strokeWidth={b.w} strokeOpacity={b.o} strokeDasharray={b.dash} />
        ))}
      </g>
    </svg>
  );
}

export function Finale() {
  const { lang } = useLanguage();
  const c = COPY[lang].finale;
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-brush]",
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "power2.inOut",
          scrollTrigger: { trigger: "[data-mark]", start: "top 90%", end: "center 60%", scrub: 0.8 },
        }
      );
      gsap.fromTo(
        "[data-mark-char]",
        { yPercent: 100 },
        {
          yPercent: 0,
          ease: "expo.out",
          duration: 1.4,
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-mark]", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={rootRef}
      data-tone="light"
      className="relative overflow-hidden bg-pink pt-[14vh] text-claret lg:pt-[18vh]"
    >
      <div className="page-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="f-semi text-[clamp(40px,9vw,64px)] leading-[0.98] font-[340] lg:col-span-6 lg:text-[clamp(56px,5.2vw,96px)]">
            {c.line}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:col-span-6 lg:justify-end lg:pb-2">
            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center bg-claret px-6 text-[15px] font-medium text-porcelain transition-colors duration-300 hover:bg-cocoa"
            >
              {c.order}
            </a>
            <a href={`tel:${BRAND.phoneRaw}`} className="link-under text-[15px] tabular">
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div data-mark className="relative mt-[8vh] select-none" aria-hidden="true">
        <div data-brush className="absolute inset-x-[2%] top-[18%] bottom-[8%]">
          <BrushStroke className="h-full w-full" />
        </div>
        <p className="f-display relative text-center text-[38vw] leading-[0.78] font-[440] tracking-[-0.04em] text-claret">
          {["B", "i", "k", "a"].map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.05em] align-bottom">
              <span data-mark-char className="inline-block">
                {ch}
              </span>
            </span>
          ))}
        </p>
      </div>

      <div className="relative mt-4 page-x pb-8 lg:pb-10">
        <span className="hairline absolute inset-x-[clamp(20px,4vw,64px)] top-0" aria-hidden="true" />
        <div className="flex flex-col gap-6 pt-6 text-[14px] lg:flex-row lg:items-baseline lg:justify-between">
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-draw">
              Instagram {BRAND.instagramHandle}
            </a>
            <a href={BRAND.telegramUrl} target="_blank" rel="noopener noreferrer" className="link-draw">
              Telegram {BRAND.telegramOrderDisplay}
            </a>
            <a href={BRAND.uaeUrl} target="_blank" rel="noopener noreferrer" className="link-draw">
              Dubai {BRAND.uaeHandle}
            </a>
            <span>{c.deliveryHours}</span>
          </div>
          <div className="flex flex-col gap-1 text-claret/70 lg:items-end">
            <span>{c.rights}</span>
            <span className="text-[13px]">{c.note}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
