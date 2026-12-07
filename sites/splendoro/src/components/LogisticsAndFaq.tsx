"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin, Snowflake, Truck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getGsap } from "@/lib/gsap";
import { HairlineDivider } from "./CelestialMotifs";

const ICONS = [MapPin, Truck, Snowflake];

export function LogisticsAndFaq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ledger-col",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ledger-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".ledger-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ledger-grid",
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
      id="concierge"
      ref={sectionRef}
      className="bg-[#F5EFE4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9E7B3B]">
            {t.logistics.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-normal text-[#1C1917] sm:text-5xl">
            {t.logistics.title}
          </h2>
        </div>

        {/* Borderless Swiss Editorial 3-Column Hairline Ledger */}
        <div className="ledger-grid mt-14 grid gap-10 border-y border-[#C5A059]/25 py-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#C5A059]/22">
          {t.logistics.cards.map((card, idx) => {
            const Icon = ICONS[idx] || MapPin;
            return (
              <div
                key={card.title}
                className="ledger-col space-y-5 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-4xl font-normal text-[#9E7B3B]/80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE8D9] text-[#9E7B3B]">
                    <Icon className="h-3.5 w-3.5 stroke-[1.6]" />
                  </span>
                </div>

                <div className="ledger-rule h-px w-full origin-left bg-[#C5A059]/30" />

                <div className="space-y-3">
                  <h3 className="font-editorial text-2xl sm:text-[26px] leading-snug font-normal text-[#1C1917]">
                    {card.title}
                  </h3>

                  <ul className="space-y-2.5">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#665E56]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C5A059]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <HairlineDivider className="mx-auto my-16 max-w-md" />

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9E7B3B]">
              {t.logistics.faqEyebrow}
            </p>
            <h3 className="mt-2 font-editorial text-3xl font-normal text-[#1C1917] sm:text-4xl">
              {t.logistics.faqTitle}
            </h3>
          </div>

          <div className="divide-y divide-[#C5A059]/22 border-y border-[#C5A059]/22">
            {t.logistics.faqs.map((entry, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={entry.q} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-editorial text-xl sm:text-2xl font-normal text-[#1C1917]">
                      {entry.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9E7B3B] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm leading-relaxed text-[#665E56]">
                          {entry.a}
                        </p>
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
