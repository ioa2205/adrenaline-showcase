"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { BouquetItem, CATALOG, COOLER_SPECIMENS, SizeKey } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

interface CoolerGlassHeroProps {
  onInspectBouquet?: (item: BouquetItem, size: SizeKey) => void;
}

export function CoolerGlassHero({ onInspectBouquet }: CoolerGlassHeroProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { scrollToHash } = useSmoothScroll();

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSpecimen = COOLER_SPECIMENS[activeIdx] ?? COOLER_SPECIMENS[0];

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % COOLER_SPECIMENS.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleInspectActive = () => {
    if (!onInspectBouquet) {
      scrollToHash("#archive");
      return;
    }
    const found = CATALOG.find((b) => b.id === activeSpecimen.bouquetId);
    if (found) {
      onInspectBouquet(found, "M");
    } else {
      scrollToHash("#archive");
    }
  };

  return (
    <section
      id="top"
      className="relative flex w-full flex-col bg-[#FAF7F2] pt-14 text-[#171314] lg:pt-16"
    >
      {/* Full-Bleed Architectural Split Cover */}
      <div className="grid w-full grid-cols-1 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-12">
        {/* Right on Desktop / Top on Mobile: 100% Pure Unobstructed Floral Portrait */}
        <button
          type="button"
          onClick={handleInspectActive}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-label={`${activeSpecimen[lang]} — ${t.hero.clearBtn}`}
          className="group relative order-1 aspect-[4/4.1] max-h-[48svh] w-full overflow-hidden bg-[#EAE2D8] text-left sm:max-h-[56svh] lg:order-2 lg:col-span-7 lg:aspect-auto lg:h-full lg:max-h-none lg:min-h-[580px]"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={activeSpecimen.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeSpecimen.image}
                alt={activeSpecimen[lang]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
              />
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Left on Desktop / Bottom on Mobile: Calm Maison Editorial Composition */}
        <div className="order-2 flex flex-1 flex-col justify-between px-5 pt-7 pb-8 sm:px-8 sm:pt-10 sm:pb-10 lg:order-1 lg:col-span-5 lg:py-12 lg:pl-12 lg:pr-10 xl:pl-[max(3rem,calc((100vw-1440px)/2+3rem))] xl:pr-14">
          <p className="text-[11px] font-normal uppercase tracking-[0.22em] text-[#8C5E3E] tabular-nums">
            {t.hero.coolerTag}
          </p>

          {/* Poised 2-Line Editorial Headline */}
          <div className="my-auto py-7 lg:py-10">
            <h1 className="font-display text-[clamp(2.35rem,3.75vw,4.15rem)] font-normal leading-[1.02] tracking-[-0.015em] text-[#171314]">
              <span className="block">{t.hero.titleLine1}</span>
              <span className="mt-1 block italic text-[#7E5237]">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="mt-5 max-w-sm text-[13.5px] leading-[1.72] text-[#665C5E] sm:mt-6 sm:text-sm">
              {t.hero.subline}
            </p>

            {/* Restrained CTA Pair */}
            <div className="mt-8 flex flex-wrap items-center gap-7 sm:mt-9">
              <button
                type="button"
                onClick={() => scrollToHash("#archive")}
                className="inline-flex min-h-[46px] items-center justify-center bg-[#171314] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF7F2] transition-colors duration-300 hover:bg-[#8C5E3E]"
              >
                {t.hero.ctaCatalog}
              </button>

              <button
                type="button"
                onClick={() => scrollToHash("#lab")}
                className="border-b border-[#171314]/35 pb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171314] transition-colors duration-300 hover:border-[#8C5E3E] hover:text-[#8C5E3E]"
              >
                {t.hero.ctaLab}
              </button>
            </div>
          </div>

          {/* Quiet Hairline Plate Selector + Starting Price */}
          <div className="border-t border-[#171314]/10 pt-5">
            <div className="flex items-center justify-between gap-3 text-[11px]">
              <span className="uppercase tracking-[0.2em] text-[#665C5E]">
                {t.hero.specimenLabel}
              </span>
              <button
                type="button"
                onClick={handleInspectActive}
                className="text-[#8C5E3E] tabular-nums transition-colors hover:text-[#171314]"
              >
                {t.hero.wipeHint} {formatPrice(activeSpecimen.fromPrice, lang)} ·{" "}
                {t.hero.clearBtn}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {COOLER_SPECIMENS.map((spec, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setPaused(true);
                      setActiveIdx(idx);
                    }}
                    className="group text-left"
                  >
                    <div className="h-px w-full bg-[#171314]/12">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isActive
                            ? "w-full bg-[#171314]"
                            : "w-0 bg-[#8C5E3E] group-hover:w-1/2"
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-2.5 text-[10px] tracking-[0.18em] tabular-nums transition-colors ${
                        isActive ? "text-[#8C5E3E]" : "text-[#665C5E]/65"
                      }`}
                    >
                      {spec.code}
                    </p>
                    <p
                      className={`mt-0.5 truncate text-xs transition-colors ${
                        isActive
                          ? "font-medium text-[#171314]"
                          : "text-[#665C5E]/80 group-hover:text-[#171314]"
                      }`}
                    >
                      {spec[lang]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Whisper-Quiet Maison Credibility Strip */}
      <div className="border-t border-[#171314]/[0.08] bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-3 px-4 py-4 sm:px-8 lg:grid-cols-4 lg:px-12">
          {t.hero.trustItems.map((fact) => (
            <p
              key={fact}
              className="text-[11px] tracking-[0.1em] text-[#665C5E] tabular-nums lg:text-center lg:first:text-left lg:last:text-right"
            >
              {fact}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
