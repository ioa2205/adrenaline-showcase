"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getGsap } from "@/lib/gsap";
import { CelestialSeal } from "./CelestialMotifs";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function UnboxingRitual() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const plateImgRef = useRef<HTMLDivElement>(null);
  const bgSealRef = useRef<HTMLDivElement>(null);

  const currentStep = t.ritual.steps[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (plateImgRef.current) {
        gsap.fromTo(
          plateImgRef.current,
          { scale: 1.0 },
          {
            scale: 1.09,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      if (bgSealRef.current) {
        gsap.to(bgSealRef.current, {
          rotate: 120,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      gsap.fromTo(
        ".ritual-row",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ritual-list",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="ritual"
      ref={sectionRef}
      className="paper-grain relative overflow-x-clip bg-[#120E0C] py-20 text-[#F5EFE4] sm:py-28"
    >
      {/* Scrub-Rotating Celestial Seal */}
      <div
        ref={bgSealRef}
        className="pointer-events-none absolute -left-24 top-10 opacity-15"
      >
        <CelestialSeal light className="h-80 w-80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D6B572]">
            {t.ritual.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-normal text-[#F5EFE4] sm:text-5xl lg:text-6xl">
            {t.ritual.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#F5EFE4]/72 sm:text-base">
            {t.ritual.subtitle}
          </p>
        </motion.div>

        {/* Sticky Split Cinema */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Sticky Left Dark Slate Flat-Lay + Rotating Celestial Compass */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#211B18] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
              <div ref={plateImgRef} className="relative h-full w-full">
                <Image
                  src="/images/unboxing-ritual.jpg"
                  alt="SPLENDØRO complete luxury unboxing ritual"
                  fill
                  sizes="(max-width: 1024px) 94vw, 620px"
                  className="object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C]/80 via-transparent to-transparent" />

              {/* Chapter Frosted Indicator + Interactive Rotating Compass */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 flex items-center justify-between gap-4 bg-[#120E0C]/88 px-4 py-3 backdrop-blur-md ring-1 ring-[#C5A059]/25">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D6B572]">
                    {currentStep.roman} · {currentStep.subtitle}
                  </p>
                  <p className="mt-0.5 font-editorial text-lg sm:text-xl text-[#F5EFE4]">
                    {currentStep.title}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="hidden sm:inline price-figure text-[11px] text-[#F5EFE4]/65">
                    0{activeIndex + 1} / 0{t.ritual.steps.length}
                  </span>
                  <motion.div
                    animate={{ rotate: activeIndex * 60 }}
                    transition={{ duration: 0.65, ease: LUXURY_EASE }}
                    className="flex h-10 w-10 items-center justify-center"
                  >
                    <CelestialSeal light className="h-10 w-10" />
                  </motion.div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5EFE4]/65">
              <span>{t.ritual.plateCaption}</span>
              <span className="font-signature text-2xl text-[#D6B572]">
                With love from Gulshoda Gulyamova
              </span>
            </div>
          </div>

          {/* Right Oversized 6-Chapter Editorial Accordion */}
          <div className="ritual-list lg:col-span-6 divide-y divide-[#C5A059]/20 border-y border-[#C5A059]/22">
            {t.ritual.steps.map((step, idx) => {
              const active = idx === activeIndex;
              return (
                <div key={step.roman} className="ritual-row py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={active}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`w-8 font-editorial text-xl sm:text-2xl transition-colors ${
                          active
                            ? "text-[#D6B572]"
                            : "text-[#D6B572]/50 group-hover:text-[#D6B572]"
                        }`}
                      >
                        {step.roman}
                      </span>
                      <span
                        className={`font-editorial text-2xl sm:text-3xl transition-colors ${
                          active
                            ? "text-[#F5EFE4]"
                            : "text-[#F5EFE4]/72 group-hover:text-[#F5EFE4]"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#D6B572] transition-transform duration-300 ${
                        active ? "rotate-180" : "opacity-60"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3.5 ml-12 border-l-2 border-[#B86E3E]/75 pl-4 space-y-1.5 pb-1">
                          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D6B572]">
                            {step.subtitle}
                          </p>
                          <p className="text-sm sm:text-base leading-relaxed text-[#F5EFE4]/78">
                            {step.detail}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
