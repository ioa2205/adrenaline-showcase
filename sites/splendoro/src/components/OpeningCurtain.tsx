"use client";

import React, { useEffect, useRef, useState } from "react";
import { BRAND } from "@/data/brand";
import { getGsap } from "@/lib/gsap";
import { CelestialSeal, SplendoroWordmark } from "./CelestialMotifs";

const STORAGE_KEY = "splendoro_intro_v3";

export function OpeningCurtain() {
  const [visible, setVisible] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadySeen = true;
    }

    if (reduced || alreadySeen) return;

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !curtainRef.current) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.fromTo(
        innerRef.current,
        { opacity: 0, y: 18, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: "power2.inOut" },
          "-=0.25"
        )
        .to(curtainRef.current, {
          yPercent: -100,
          duration: 0.85,
          delay: 0.2,
          ease: "power4.inOut",
        });
    }, curtainRef);

    return () => ctx.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      onClick={() => setVisible(false)}
      aria-hidden="true"
      className="paper-grain fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#110D0B] px-6 text-[#F5EFE4] select-none cursor-pointer"
    >
      <div
        ref={innerRef}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <CelestialSeal
          light
          className="h-24 w-24 sm:h-28 sm:w-28 animate-celestial-slow"
        />
        <div className="mt-6">
          <SplendoroWordmark
            light
            className="text-2xl sm:text-3xl md:text-4xl"
          />
        </div>
        <div
          ref={lineRef}
          className="mt-4 h-px w-28 origin-center bg-gradient-to-r from-transparent via-[#D6B572] to-transparent"
        />
        <p className="mt-3 font-editorial italic text-sm tracking-[0.08em] text-[#D6B572]/90">
          {BRAND.motto}
        </p>
      </div>
    </div>
  );
}
