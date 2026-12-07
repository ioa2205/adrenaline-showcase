"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, ArrowDownRight, Sparkles } from "lucide-react";
import { BRAND } from "@/data/brand";
import { CATALOG } from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { getGsap } from "@/lib/gsap";
import { CelestialSeal } from "./CelestialMotifs";
import { MagneticButton } from "./MagneticButton";

const CelestialCanvas3D = dynamic(
  () => import("./CelestialCanvas3D").then((m) => m.CelestialCanvas3D),
  { ssr: false }
);

export function Hero() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const archFrameRef = useRef<HTMLAnchorElement>(null);
  const archImgRef = useRef<HTMLDivElement>(null);
  const medallionRef = useRef<HTMLAnchorElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);
  const marqueeWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap, ScrollTrigger } = getGsap();

    const ctx = gsap.context(() => {
      // Choreographed mount entrance
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        ".hero-eyebrow-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, ease: "power3.out" }
      )
        .fromTo(
          ".hero-word-inner",
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.055,
            ease: "power4.out",
          },
          "-=0.45"
        )
        .fromTo(
          ".hero-fade-up",
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
          },
          "-=0.55"
        );

      if (archFrameRef.current && archImgRef.current) {
        tl.fromTo(
          archFrameRef.current,
          { clipPath: "inset(16% 0% 0% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: "power4.out",
          },
          0.12
        ).fromTo(
          archImgRef.current,
          { scale: 1.18 },
          { scale: 1.03, duration: 1.25, ease: "power3.out" },
          0.12
        );
      }

      if (medallionRef.current) {
        tl.fromTo(
          medallionRef.current,
          { y: 40, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" },
          0.45
        );
      }

      // Scrubbed ScrollTrigger parallax (mobile touch + desktop wheel)
      if (archImgRef.current) {
        gsap.to(archImgRef.current, {
          scale: 1.14,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }

      if (medallionRef.current) {
        gsap.to(medallionRef.current, {
          y: -48,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      if (copyColRef.current) {
        gsap.to(copyColRef.current, {
          y: 28,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      // Press strip staggered entrance
      gsap.fromTo(
        ".press-col",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".press-strip",
            start: "top 90%",
            once: true,
          },
        }
      );

      // Subtle velocity skew on kinetic marquee (debounced reset)
      let skewResetTimer: number | null = null;
      if (marqueeWrapRef.current) {
        const skewSetter = gsap.quickTo(marqueeWrapRef.current, "skewX", {
          duration: 0.4,
          ease: "power3.out",
        });
        ScrollTrigger.create({
          trigger: marqueeWrapRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = Math.max(-4.5, Math.min(4.5, self.getVelocity() / 460));
            skewSetter(v);
            if (skewResetTimer) window.clearTimeout(skewResetTimer);
            skewResetTimer = window.setTimeout(() => skewSetter(0), 150);
          },
        });
      }

      return () => {
        if (skewResetTimer) window.clearTimeout(skewResetTimer);
      };
    }, section);

    return () => ctx.revert();
  }, [lang]);

  const titleWords = t.hero.title.split(" ");
  const marqueeItems = [
    ...CATALOG.slice(0, 6).map((item) => item.copy[lang].name),
    BRAND.motto,
    "Grand · Petite",
    "Tashkent · Atelier",
  ];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#120E0C] text-[#F5EFE4]"
    >
      {/* Full-Viewport Cinematic Espresso & Three.js WebGL Hero */}
      <div className="paper-grain relative flex min-h-[100svh] flex-col justify-between pt-16 sm:pt-24">
        {/* Live Interactive Three.js 3D Celestial Orbits & Gold Dust */}
        <CelestialCanvas3D />

        {/* Ambient radial bronze warmth behind focal portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "radial-gradient(ellipse 68% 54% at 72% 46%, rgba(197, 160, 89, 0.16), transparent 65%)",
          }}
        />

        {/* Top Seasonal Ribbon */}
        <div className="relative z-10 border-b border-[#C5A059]/15 px-4 py-2 text-center">
          <p className="inline-flex items-center justify-center gap-1.5 text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.22em] text-[#D6B572]/90 leading-snug">
            <Sparkles className="h-3 w-3 shrink-0" />
            <span>{t.hero.announcement}</span>
          </p>
        </div>

        {/* 12-Column Asymmetric Editorial Composition (Mobile Shows Arch Portrait Immediately!) */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-7 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:px-10">
          {/* Left Copy Column */}
          <div
            ref={copyColRef}
            className="order-2 lg:order-1 lg:col-span-6 space-y-4 sm:space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="hero-eyebrow-line h-px w-8 origin-left bg-[#D6B572]" />
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#D6B572]">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1 className="font-editorial text-[clamp(2.15rem,5.2vw,5.1rem)] font-normal leading-[0.99] tracking-[-0.015em] text-[#F5EFE4]">
              {titleWords.map((word, idx) => (
                <span
                  key={`${lang}-${idx}`}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em] pb-[0.04em]"
                >
                  <span className="hero-word-inner inline-block">{word}</span>
                </span>
              ))}
            </h1>

            <p className="hero-fade-up max-w-xl text-sm leading-relaxed text-[#F5EFE4]/76 sm:text-base lg:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Authentic Tin-Lid Dedication & Handwritten Signature */}
            <div className="hero-fade-up space-y-0.5 pt-0.5">
              <p className="font-editorial italic text-xs sm:text-sm tracking-[0.06em] text-[#F5EFE4]/60">
                {BRAND.motto}
              </p>
              <p className="font-signature text-2xl sm:text-3xl text-[#D6B572]">
                With love from Gulshoda Gulyamova
              </p>
            </div>

            {/* Primary & Secondary Magnetic CTAs */}
            <div className="hero-fade-up flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton>
                <a
                  href="#collection"
                  className="group inline-flex min-h-[46px] items-center gap-3 rounded-full bg-[#D6B572] px-6 sm:px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#120E0C] transition-colors duration-300 hover:bg-[#F5EFE4]"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#gift-sets"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#C5A059]/35 bg-[#F5EFE4]/8 px-6 sm:px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F5EFE4] transition-colors duration-300 hover:bg-[#F5EFE4]/16"
                >
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right Multi-Layer Roman Arch Sculpture Column (First Above-The-Fold Visual on Mobile!) */}
          <div className="order-1 lg:order-2 relative lg:col-span-6 flex items-center justify-center">
            <div className="pointer-events-none absolute -right-4 -top-6 sm:-right-4 sm:-top-6 z-0 opacity-35">
              <CelestialSeal
                light
                className="h-40 w-40 sm:h-64 sm:w-64 animate-celestial-slow"
              />
            </div>

            <div className="relative z-10 w-full max-w-[235px] sm:max-w-[340px] lg:max-w-[420px]">
              {/* Main Roman Arch Frame */}
              <a
                ref={archFrameRef}
                href="#collection"
                data-cursor="view"
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-[4px] bg-[#211B18] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] ring-1 ring-[#C5A059]/30"
              >
                <div ref={archImgRef} className="relative h-full w-full">
                  <Image
                    src="/images/hero-tin.jpg"
                    alt="SPLENDØRO signature metal tin dessert on honed travertine"
                    fill
                    priority
                    sizes="(max-width: 640px) 235px, (max-width: 1024px) 340px, 420px"
                    className="object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C]/55 via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-4 sm:bottom-5 px-4 text-center">
                  <p className="text-[9px] sm:text-[9.5px] uppercase tracking-[0.22em] text-[#D6B572]">
                    PARIS DARK · GRAND EDITION
                  </p>
                  <p className="mt-0.5 price-figure text-[11px] sm:text-xs text-[#F5EFE4]">
                    1 000 000 UZS
                  </p>
                </div>
              </a>

              {/* Floating Secondary Counter-Parallax Medallion */}
              <a
                ref={medallionRef}
                href="#collection"
                data-cursor="view"
                aria-label="Dubai Sunrise preview"
                className="hidden sm:block absolute -bottom-5 -left-10 z-20 h-44 w-32 overflow-hidden rounded-t-[999px] rounded-b-[4px] bg-[#262D1F] shadow-[0_24px_56px_rgba(0,0,0,0.65)] ring-1 ring-[#D6B572]/45 transition-transform duration-500 hover:scale-105"
              >
                <Image
                  src="/images/dubai-sunrise.jpg"
                  alt="Dubai Sunrise pistachio raspberry tin"
                  fill
                  sizes="128px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C]/65 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 inset-x-0 text-center text-[9px] uppercase tracking-[0.2em] text-[#D6B572]">
                  Dubai Sunrise
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Hero Rail */}
        <div className="relative z-10 border-t border-[#C5A059]/20">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs tracking-[0.06em] text-[#F5EFE4]/72 price-figure">
              <span>{t.hero.grandLabel}</span>
              <span className="hidden sm:inline text-[#C5A059]">·</span>
              <span>{t.hero.petiteLabel}</span>
            </div>

            <a
              href="#collection"
              className="group inline-flex items-center gap-2 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#D6B572] transition-colors hover:text-[#F5EFE4]"
            >
              <span>{t.ui.scrollCue}</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>

      {/* Kinetic Editorial Marquee Ribbon with Scroll Velocity Skew */}
      <div
        ref={marqueeWrapRef}
        className="marquee-wrapper overflow-hidden border-y border-[#C5A059]/22 bg-[#1A1410] py-4 select-none"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center"
            >
              {marqueeItems.map((label, idx) => (
                <React.Fragment key={`${dup}-${idx}`}>
                  <span
                    className={`font-editorial whitespace-nowrap px-6 text-xl sm:text-2xl tracking-[0.04em] ${
                      idx % 2 === 1
                        ? "italic text-[#D6B572]"
                        : "text-[#F5EFE4]/88"
                    }`}
                  >
                    {label}
                  </span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="shrink-0 opacity-75"
                  >
                    <path
                      d="M7 0L8.2 5.8L14 7L8.2 8.2L7 14L5.8 8.2L0 7L5.8 5.8L7 0Z"
                      fill="#C5A059"
                    />
                  </svg>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Verified Press & Acclaim Strip on Warm Alabaster */}
      <div className="press-strip bg-[#EFE8D9] text-[#1C1917]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4 md:divide-x md:divide-[#C5A059]/25">
          {t.hero.pressStrip.map((item) => (
            <div key={item.label} className="press-col px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E7B3B]">
                {item.label}
              </p>
              <p className="mt-1.5 font-editorial text-lg sm:text-xl font-medium text-[#1C1917]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
