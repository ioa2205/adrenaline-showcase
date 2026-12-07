"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CONCIERGE_TIERS } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildConciergeLineId, useCart } from "@/context/CartContext";
import { QuantityStepper } from "@/components/QuantityStepper";
import { getGsap } from "@/lib/gsap";

export function StudioProtocol() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();

  const [format, setFormat] = useState<"bouquet" | "box">("bouquet");
  const sectionRef = useRef<HTMLElement>(null);
  const workbenchImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (workbenchImgRef.current) {
        gsap.fromTo(
          workbenchImgRef.current,
          { yPercent: -5, scale: 1.09 },
          {
            yPercent: 5,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="protocol"
      ref={sectionRef}
      className="relative bg-[#F3EDE6] py-24 text-[#171314] sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Unobstructed Sticky Boutique Interior Portrait — Zero Stickers */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE2D8] lg:aspect-[3/4]">
                <div ref={workbenchImgRef} className="absolute inset-0 will-change-transform">
                  <Image
                    src="/images/samo-boutique-craft.jpg"
                    alt={t.protocol.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#665C5E]">
                {t.protocol.tempStamp}
              </p>
            </div>
          </div>

          {/* Boutique Standards + Florist's-Choice Budget Concierge */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C5E3E]">
              {t.protocol.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-[-0.01em] sm:text-5xl">
              {t.protocol.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#665C5E] sm:text-base">
              {t.protocol.lead}
            </p>

            {/* 3 Boutique Standards — Hairline Editorial Rhythm */}
            <div className="mt-10 divide-y divide-[#171314]/[0.1] border-y border-[#171314]/[0.1]">
              {t.protocol.steps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#8C5E3E] sm:col-span-2">
                    {step.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-2xl font-normal">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#665C5E]">
                      {step.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Florist's-Choice Concierge by Budget Tier */}
            <div className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8C5E3E]">
                    {t.protocol.conciergeEyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-normal sm:text-3xl">
                    {t.protocol.conciergeTitle}
                  </h3>
                </div>

                {/* Hairline Toggle (Zero Boxy Pill Container) */}
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    aria-pressed={format === "bouquet"}
                    onClick={() => setFormat("bouquet")}
                    className={`pb-1 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      format === "bouquet"
                        ? "border-b border-[#171314] font-medium text-[#171314]"
                        : "text-[#665C5E] hover:text-[#171314]"
                    }`}
                  >
                    {t.protocol.bouquetBtn}
                  </button>
                  <button
                    type="button"
                    aria-pressed={format === "box"}
                    onClick={() => setFormat("box")}
                    className={`pb-1 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      format === "box"
                        ? "border-b border-[#171314] font-medium text-[#171314]"
                        : "text-[#665C5E] hover:text-[#171314]"
                    }`}
                  >
                    {t.protocol.boxBtn}
                  </button>
                </div>
              </div>

              <div className="mt-2 grid grid-cols-1 gap-5 md:grid-cols-3">
                {CONCIERGE_TIERS.map((tier, idx) => {
                  const copy = tier[lang];
                  const price =
                    format === "bouquet" ? tier.bouquetPrice : tier.boxPrice;
                  const formatLabel =
                    format === "bouquet"
                      ? t.protocol.bouquetBtn
                      : t.protocol.boxBtn;
                  const lineId = buildConciergeLineId(tier.id, format);
                  const qty = getLineQuantity(lineId);

                  const handleAddConcierge = () =>
                    addItem({
                      lineId,
                      kind: "concierge",
                      sourceId: tier.id,
                      format,
                      name: copy.name,
                      subtitle: copy.stems,
                      image: "/images/samo-boutique-craft.jpg",
                      unitPrice: price,
                      sizeLabel: formatLabel,
                    });

                  return (
                    <motion.div
                      key={tier.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex flex-col justify-between bg-[#FAF7F2] p-6"
                    >
                      <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] tabular-nums">
                        <span className="text-[#8C5E3E]">{formatLabel}</span>
                        <span className="text-[#665C5E]">{tier.rangeLabel}</span>
                      </div>
                      <h4 className="mt-2.5 font-display text-2xl font-normal leading-snug">
                        {copy.name}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#665C5E]">
                        {copy.desc}
                      </p>
                      </div>

                      <div className="mt-7 border-t border-[#171314]/[0.08] pt-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <span className="font-mono text-sm font-medium tabular-nums whitespace-nowrap">
                            {formatPrice(price, lang)}
                          </span>
                          <span className="font-mono text-[10px] text-[#665C5E]">
                            {t.protocol.tierNote}
                          </span>
                        </div>

                        <div className="mt-4">
                          <QuantityStepper
                            qty={qty}
                            addLabel={t.protocol.addConcierge}
                            removeAriaLabel={t.archive.removeOne}
                            addAriaLabel={t.protocol.addConcierge}
                            onAdd={handleAddConcierge}
                            onDecrement={() => updateQuantity(lineId, -1)}
                            compact
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
