"use client";

import React, { useEffect, useRef } from "react";
import { Instagram, Phone, Send } from "lucide-react";
import { BRAND } from "@/data/brand";
import { useLanguage } from "@/context/LanguageContext";
import { getGsap } from "@/lib/gsap";
import { CelestialSeal, SplendoroRibbonCrest } from "./CelestialMotifs";

export function Footer() {
  const { t } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || !wordmarkRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 32, opacity: 0.25 },
        {
          yPercent: 0,
          opacity: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            end: "bottom bottom",
            scrub: 0.7,
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="paper-grain relative overflow-hidden bg-[#110D0B] pb-24 pt-16 text-[#F5EFE4] md:pb-12"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Concierge Directory Band */}
        <div className="grid gap-10 border-b border-[#C5A059]/20 pb-12 md:grid-cols-12 md:items-center">
          {/* Seal + Real Ribbon Crest + Signature */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 md:col-span-5">
            <CelestialSeal
              light
              className="h-20 w-20 shrink-0 animate-celestial-slow"
            />
            <div>
              <SplendoroRibbonCrest light showMotto className="w-48" />
              <p className="mt-2 font-signature text-2xl text-[#D6B572]">
                With love from Gulshoda Gulyamova
              </p>
            </div>
          </div>

          {/* Direct Contacts */}
          <div className="space-y-2.5 text-sm md:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D6B572]">
              {t.footer.hoursLabel} ·{" "}
              <span className="whitespace-nowrap">{BRAND.hours}</span>
            </p>
            <div className="flex flex-col gap-2 text-[#F5EFE4]/85">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2.5 hover:text-[#D6B572]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D6B572]" />
                <span className="price-figure">{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={BRAND.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#D6B572]"
              >
                <Send className="h-3.5 w-3.5 text-[#D6B572]" />
                <span>
                  {t.footer.preOrderLabel}: @{BRAND.telegramHandle}
                </span>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 hover:text-[#D6B572]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#D6B572]" />
                <span>@{BRAND.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Sister Houses */}
          <div className="space-y-2.5 md:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D6B572]">
              {t.footer.sisterLabel}
            </p>
            <ul className="space-y-1.5 text-sm text-[#F5EFE4]/75">
              {BRAND.sisterBrands.map((sb) => (
                <li key={sb.label}>
                  <a
                    href={sb.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D6B572]"
                  >
                    {sb.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monumental Full-Bleed Scrubbed Oversized Wordmark */}
        <div className="overflow-hidden border-b border-[#C5A059]/18 py-8 sm:py-10 text-center select-none">
          <p
            ref={wordmarkRef}
            aria-hidden="true"
            className="font-editorial inline-flex items-baseline justify-center whitespace-nowrap text-[clamp(2.55rem,12.5vw,11.8rem)] font-normal leading-[0.88] tracking-[0.12em] text-[#F5EFE4]/[0.94]"
          >
            <span>SPLEND</span>
            <span className="relative inline-block mr-[0.12em]">
              <span>O</span>
              <span className="pointer-events-none absolute left-1/2 top-1/2 h-[1.06em] w-[1.8px] sm:w-[2.6px] lg:w-[3.4px] -translate-x-1/2 -translate-y-[49%] rotate-[28deg] bg-[#D6B572]" />
            </span>
            <span className="-ml-[0.12em]">RO</span>
          </p>
        </div>

        {/* Bottom Copyright & Subtle Flagship Signature */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center text-xs text-[#F5EFE4]/55 sm:flex-row sm:text-left">
          <p>{t.footer.rights}</p>
          <p>{t.footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
