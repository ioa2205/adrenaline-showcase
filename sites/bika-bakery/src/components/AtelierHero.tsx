"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { TRANSLATIONS } from "@/data/translations";
import { BRAND } from "@/data/brand";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { VelvetBrushHeroCanvas } from "@/components/VelvetBrushHeroCanvas";
import { MagneticButton } from "@/components/MagneticButton";

export function AtelierHero() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { scrollToHash } = useSmoothScroll();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#FBF7F4] pt-20 text-[#211514] sm:pt-24"
    >
      <VelvetBrushHeroCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-4 py-6 sm:px-8 sm:py-10 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left Editorial Typography Column */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 bg-[#FBF7F4]/92 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B] backdrop-blur-sm sm:text-[11px]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E87EA1]" />
            <span>{t.hero.eyebrow}</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-5 font-display text-[40px] font-medium leading-[0.98] tracking-tight text-[#231412] sm:text-6xl lg:text-7xl xl:text-[78px]"
          >
            <span className="block">{t.hero.titleLine1}</span>
            <span className="mt-1 block italic text-[#6E182B]">
              {t.hero.titleLine2Italic}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#5E4A47] sm:text-base"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={() => scrollToHash("#vitrine")}
                className="inline-flex h-12 items-center gap-2.5 bg-[#6E182B] px-6 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#FBF7F4] transition-colors hover:bg-[#541120]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.14}>
              <button
                type="button"
                onClick={() => scrollToHash("#atelier")}
                className="inline-flex h-12 items-center gap-2 bg-[#FBF7F4]/96 px-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#6E182B] shadow-[0_8px_28px_-10px_rgba(35,20,18,0.22)] transition-colors hover:bg-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E87EA1]" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Archival Cookbook-Inspired Oval Pastry Vignette */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-[360px] items-center justify-center pb-6 sm:max-w-[420px] sm:pb-8 lg:col-span-5 lg:max-w-[450px] lg:pb-4"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full bg-[#E87EA1]/20 blur-2xl"
          />

          <div className="relative w-full">
            <div className="pointer-events-none absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-[#231412]/92 px-4 py-1.5 shadow-lg backdrop-blur-md">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F6E5E8]">
                {t.hero.vignetteLabel}
              </span>
            </div>

            <div className="relative aspect-[3/3.9] w-full overflow-hidden rounded-[999px] bg-[#F4ECE6] shadow-[0_24px_70px_-18px_rgba(35,20,18,0.28)]">
              <Image
                src="/images/d-cake.png"
                alt="Bika Bakery — D-Cake"
                fill
                priority
                sizes="(max-width: 768px) 86vw, 450px"
                className="object-cover"
              />
            </div>

            {/* Floating Heritage Napoleon Accent Card */}
            <button
              type="button"
              onClick={() => scrollToHash("#menu")}
              className="group absolute -bottom-3 left-2 flex items-center gap-3 bg-[#FBF7F4]/98 p-2.5 pr-4 text-left shadow-[0_14px_34px_-10px_rgba(35,20,18,0.22)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 sm:-bottom-4 sm:-left-6 sm:p-3 sm:pr-5"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-[#F4ECE6]">
                <Image
                  src="/images/napoleon.png"
                  alt="Napoleon Bika Bakery"
                  fill
                  sizes="56px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#6E182B]">
                  {t.hero.floatingTag}
                </p>
                <p className="font-display text-sm font-medium text-[#231412] sm:text-base">
                  {t.hero.floatingTitle}
                </p>
                <p className="font-mono text-[11px] tabular-nums text-[#6F5A57]">
                  {t.hero.floatingPrice}
                </p>
              </div>
              <ArrowUpRight className="ml-1 h-4 w-4 shrink-0 text-[#6E182B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hairline Verified Brand Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-8 lg:px-12 lg:pb-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-[#6E182B]/14 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E4A47] sm:text-[11px]">
          <span>{t.hero.factLocations}</span>
          <span>{t.hero.factDelivery}</span>
          <span>{t.hero.factFounder}</span>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="font-semibold text-[#6E182B] transition-opacity hover:opacity-75"
          >
            {BRAND.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
