"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import { BouquetItem, CATALOG, SizeKey } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildBouquetLineId, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { getGsap } from "@/lib/gsap";

interface LookbookRunwayProps {
  onInspectBouquet: (item: BouquetItem, size: SizeKey) => void;
}

export function LookbookRunway({ onInspectBouquet }: LookbookRunwayProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();
  const { scrollToHash } = useSmoothScroll();

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTriggerInstance | null>(null);

  const featured = useMemo(
    () => CATALOG.filter((item) => item.runwayFeatured),
    []
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const { gsap, ScrollTrigger } = getGsap();
    const track = trackRef.current;
    const wrapper = pinWrapperRef.current;
    const scroller = scrollerRef.current;
    if (!track || !wrapper || !scroller) return;

    const getTravel = () => {
      const style = window.getComputedStyle(scroller);
      const padLeft = parseFloat(style.paddingLeft) || 0;
      const padRight = parseFloat(style.paddingRight) || 0;
      const availableWidth = wrapper.clientWidth - padLeft - padRight;
      return Math.max(0, track.scrollWidth - availableWidth);
    };

    const tween = gsap.to(track, {
      x: () => -getTravel(),
      ease: "none",
      scrollTrigger: {
        trigger: wrapper,
        start: "top top",
        end: () => {
          const travel = getTravel();
          const isDesktop = window.innerWidth >= 1024;
          return `+=${Math.max(isDesktop ? travel + 240 : travel * 1.15, 820)}`;
        },
        pin: true,
        pinSpacing: true,
        scrub: 0.65,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${Math.max(
              0.06,
              self.progress
            )})`;
          }
          const idx = Math.min(
            featured.length - 1,
            Math.round(self.progress * (featured.length - 1))
          );
          setActiveSlideIdx((prev) => (prev === idx ? prev : idx));
        },
      },
    });

    stRef.current = tween.scrollTrigger ?? null;
    ScrollTrigger.refresh();

    return () => {
      stRef.current = null;
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === wrapper) st.kill();
      });
    };
  }, [featured.length]);

  const addRunwayItem = (item: BouquetItem) => {
    const sizeKey: SizeKey = "M";
    const sz = item.sizes.find((s) => s.key === sizeKey) ?? item.sizes[1];
    const stems =
      lang === "ru" ? sz.stemsRu : lang === "uz" ? sz.stemsUz : sz.stemsEn;
    addItem({
      lineId: buildBouquetLineId(item.id, sizeKey),
      kind: "bouquet",
      sourceId: item.id,
      sizeKey,
      name: item[lang].name,
      subtitle: item[lang].subtitle,
      image: item.image,
      unitPrice: sz.price,
      sizeLabel: `${sizeKey} · ${stems}`,
    });
  };

  const stepRunway = (dir: -1 | 1) => {
    const st = stRef.current;
    if (!st) return;
    const nextIdx = Math.max(
      0,
      Math.min(featured.length - 1, activeSlideIdx + dir)
    );
    const progress =
      featured.length > 1 ? nextIdx / (featured.length - 1) : 0;
    const targetY = st.start + progress * (st.end - st.start);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="runway"
      ref={sectionRef}
      className="relative border-t border-[#171314]/[0.08] bg-[#FAF7F2] text-[#171314]"
    >
      <div
        ref={pinWrapperRef}
        className="flex h-[100svh] max-h-[940px] flex-col justify-between overflow-hidden pt-[68px] pb-7 lg:pt-[84px] lg:pb-10"
      >
        {/* Quiet Maison Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex w-full max-w-[1440px] shrink-0 flex-col justify-between gap-2 px-4 pt-1 pb-2 sm:px-8 lg:flex-row lg:items-end lg:px-12 lg:pb-4"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C5E3E]">
              {t.runway.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-[28px] font-normal leading-[1.04] tracking-[-0.01em] sm:text-4xl xl:text-[44px]">
              {t.runway.title}
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 lg:justify-end">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => stepRunway(-1)}
                disabled={activeSlideIdx === 0}
                aria-label={t.runway.prevSlide}
                className="flex h-8 w-8 items-center justify-center text-[#171314] transition-opacity hover:text-[#8C5E3E] disabled:opacity-25"
              >
                <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
              </button>
              <span className="text-[11px] tracking-[0.2em] text-[#665C5E] tabular-nums">
                0{activeSlideIdx + 1} / 0{featured.length}
              </span>
              <button
                type="button"
                onClick={() => stepRunway(1)}
                disabled={activeSlideIdx >= featured.length - 1}
                aria-label={t.runway.nextSlide}
                className="flex h-8 w-8 items-center justify-center text-[#171314] transition-opacity hover:text-[#8C5E3E] disabled:opacity-25"
              >
                <ChevronRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToHash("#archive")}
              className="border-b border-[#171314]/30 pb-0.5 text-[11px] uppercase tracking-[0.2em] text-[#171314] transition-colors hover:border-[#8C5E3E] hover:text-[#8C5E3E]"
            >
              {t.runway.viewAllBtn}
            </button>
          </div>
        </motion.div>

        {/* Pinned Editorial Lookbook Track — Driven by Vertical Scroll on All Viewports */}
        <div
          ref={scrollerRef}
          className="flex flex-1 items-center overflow-hidden px-4 sm:px-8 lg:px-12"
        >
          <div
            ref={trackRef}
            className="flex gap-6 will-change-transform sm:gap-8 lg:gap-10"
          >
            {featured.map((item, idx) => {
              const sizeObj = item.sizes.find((s) => s.key === "M") ?? item.sizes[1];
              const lineId = buildBouquetLineId(item.id, "M");
              const qty = getLineQuantity(lineId);

              return (
                <article
                  key={item.id}
                  className="group flex w-[76vw] max-w-[310px] shrink-0 flex-col justify-between sm:w-[48vw] sm:max-w-[360px] lg:w-[27vw] lg:max-w-none xl:w-[24vw]"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onInspectBouquet(item, "M")}
                      className="relative block h-[clamp(210px,42svh,370px)] w-full overflow-hidden bg-[#F3EDE6] text-left lg:h-auto lg:aspect-[4/4.5]"
                    >
                      <Image
                        src={item.image}
                        alt={item[lang].name}
                        fill
                        sizes="(max-width: 768px) 80vw, 420px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="pt-4">
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] tabular-nums">
                        <span className="text-[#665C5E]">
                          0{idx + 1} / 0{featured.length}
                        </span>
                        {item.badge && (
                          <span className="text-[#8C5E3E]">
                            {t.archive.badges[item.badge]}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onInspectBouquet(item, "M")}
                          className="truncate text-left font-display text-2xl font-normal tracking-[-0.01em] text-[#171314] transition-colors hover:text-[#8C5E3E]"
                        >
                          {item[lang].name}
                        </button>
                        <span className="shrink-0 text-xs text-[#171314] tabular-nums whitespace-nowrap">
                          {formatPrice(sizeObj.price, lang)}
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 min-h-[2.25rem] text-xs leading-relaxed text-[#665C5E]">
                        {item[lang].subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-4 border-t border-[#171314]/[0.08] pt-3.5">
                    <div className="flex-1">
                      <QuantityStepper
                        qty={qty}
                        addLabel={t.archive.addToBag}
                        inBagLabel={t.archive.inBagLabel}
                        removeAriaLabel={t.archive.removeOne}
                        addAriaLabel={t.archive.addToBag}
                        onAdd={() => addRunwayItem(item)}
                        onDecrement={() => updateQuantity(lineId, -1)}
                        compact
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectBouquet(item, "M")}
                      className="shrink-0 border-b border-[#171314]/25 pb-0.5 text-[10px] uppercase tracking-[0.18em] text-[#665C5E] transition-colors hover:border-[#171314] hover:text-[#171314]"
                    >
                      {t.runway.inspectBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Hairline Scroll Progress */}
        <div className="mx-auto w-full max-w-[1440px] shrink-0 px-4 pt-2 sm:px-8 lg:px-12">
          <div className="h-px w-full overflow-hidden bg-[#171314]/10">
            <div
              ref={progressRef}
              style={{ transform: "scaleX(0.06)" }}
              className="h-full origin-left bg-[#8C5E3E] transition-transform duration-75"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
