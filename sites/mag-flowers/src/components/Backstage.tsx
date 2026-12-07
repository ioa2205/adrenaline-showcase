"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { ISSUE_COPY, SECTION_PAGES } from "@/data/issue";
import { useLanguage } from "@/context/LanguageContext";
import { EASE_OUT, PageTurnImage, SectionHeader } from "@/components/ui";

// Callout markers placed on the hatbox photograph (percent of frame).
const MARKERS = [
  { n: "01", x: 38, y: 76 },
  { n: "02", x: 56, y: 66 },
];

export function Backstage() {
  const { lang } = useLanguage();
  const b = ISSUE_COPY[lang].backstage;

  return (
    <section id="backstage" className="paper-grain bg-paper py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionHeader folio={SECTION_PAGES.backstage} kicker={b.kicker} title={b.title} dek={b.dek} />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Sticky photograph with numbered callouts */}
          <figure className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <div className="relative">
                <PageTurnImage
                  src={BRAND.backstageImage}
                  alt={b.caption}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/5] w-full"
                />
                {MARKERS.map((m, i) => (
                  <motion.span
                    key={m.n}
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.6, delay: 1 + i * 0.15, ease: EASE_OUT }}
                    className="folio absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-[15px] text-peony shadow-[0_8px_24px_-12px_rgba(14,26,46,0.6)] backdrop-blur-sm"
                    style={{ left: `${m.x}%`, top: `${m.y}%` }}
                  >
                    {m.n}
                  </motion.span>
                ))}
              </div>
              <figcaption className="mt-3 text-[14px] text-ink-soft italic">{b.caption}</figcaption>
            </div>
          </figure>

          {/* Kit list */}
          <div className="lg:col-span-6 lg:pt-10">
            <p className="label inline-flex bg-satin px-3 py-1.5 text-midnight">{b.included}</p>
            <ol className="mt-6">
              {b.items.map((item, i) => (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease: EASE_OUT }}
                  className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/12 py-7 last:border-b sm:grid-cols-[4rem_1fr] lg:py-10"
                >
                  <span className="folio text-[22px] text-peony sm:text-[28px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-[28px] leading-[1.05] sm:text-[36px]">
                      {item.title}
                    </span>
                    <span className="mt-2 block max-w-md text-[16px] leading-[1.55] text-ink-soft">
                      {item.desc}
                    </span>
                  </span>
                </motion.li>
              ))}
            </ol>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="label mt-8 inline-flex h-11 items-center gap-2 underline decoration-1 underline-offset-[6px] transition-colors hover:text-peony"
            >
              {b.processCta}
              <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
