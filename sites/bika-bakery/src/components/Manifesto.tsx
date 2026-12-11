"use client";

import React, { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/gl";
import { COPY } from "@/data/copy";
import { BRAND } from "@/data/brand";
import { useLanguage } from "@/context/LanguageContext";

// Drips that hang from the cocoa section into the next one. x in %, width in px, length in px.
const EDGE_DRIPS: [number, number, number][] = [
  [6, 16, 46],
  [14, 26, 120],
  [23, 12, 34],
  [31, 20, 78],
  [44, 30, 168],
  [52, 14, 52],
  [61, 22, 96],
  [72, 12, 40],
  [79, 28, 142],
  [88, 16, 62],
  [95, 20, 88],
];

export function Manifesto() {
  const { lang } = useLanguage();
  const c = COPY[lang].manifesto;
  const rootRef = useRef<HTMLElement>(null);
  const words = c.text.split(" ");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const { gsap } = getGsap();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: {
            trigger: "[data-words]",
            start: "top 78%",
            end: "bottom 42%",
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        "[data-drip]",
        { scaleY: 0.08 },
        {
          scaleY: 1,
          ease: "none",
          stagger: { each: 0.03, from: "random" },
          scrollTrigger: {
            trigger: root,
            start: "bottom 95%",
            end: "bottom 35%",
            scrub: true,
          },
        }
      );
    }, root);
    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      ref={rootRef}
      data-tone="dark"
      className="relative z-10 bg-cocoa pt-[14vh] pb-[18vh] text-porcelain lg:pt-[18vh] lg:pb-[22vh]"
    >
      <div className="page-x">
        <p
          data-words
          className="f-semi max-w-[19ch] text-[clamp(36px,6.3vw,112px)] leading-[1.0] font-[300] tracking-[-0.012em] [text-wrap:pretty]"
        >
          {words.map((w, i) => (
            <span key={`${lang}-${i}`} data-word className="inline-block whitespace-pre">
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        <p className="mt-10 max-w-[44ch] text-[15px] leading-[1.6] text-porcelain/65 lg:mt-14 lg:ml-[calc(100%/12*5)] lg:text-[16px]">
          {c.credit}{" "}
          <a
            href={BRAND.founderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-under text-porcelain"
          >
            {BRAND.founderHandle}
          </a>
        </p>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-0">
        {EDGE_DRIPS.map(([x, w, len], i) => (
          <span
            key={i}
            data-drip
            className="absolute top-[-2px] origin-top rounded-b-full bg-cocoa"
            style={{ left: `${x}%`, width: w, height: len }}
          >
            <span
              className="absolute bottom-[-0.32em] left-1/2 block -translate-x-1/2 rounded-full bg-cocoa"
              style={{ width: w * 1.28, height: w * 1.28, fontSize: w }}
            />
          </span>
        ))}
      </div>
    </section>
  );
}
