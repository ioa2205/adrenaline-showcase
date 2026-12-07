"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ScrollTrigger as ScrollTriggerInstance } from "gsap/ScrollTrigger";
import { CATALOG, MenuItem } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildMenuLineId, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { QuantityStepper } from "@/components/QuantityStepper";
import { getGsap } from "@/lib/gsap";

interface VitrineShowcaseProps {
  onInspectItem: (item: MenuItem, variantKey: string) => void;
}

export function VitrineShowcase({ onInspectItem }: VitrineShowcaseProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();
  const { scrollToHash } = useSmoothScroll();

  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTriggerInstance | null>(null);

  const featured = useMemo(
    () => CATALOG.filter((item) => item.vitrineFeatured),
    []
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      queueMicrotask(() => setReducedMotion(true));
      return;
    }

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
          return `+=${Math.max(isDesktop ? travel + 220 : travel * 1.1, 780)}`;
        },
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        refreshPriority: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${Math.max(
              0.08,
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

  const getVariantKey = (item: MenuItem) =>
    selectedVariants[item.id] ?? item.variants[0]?.key ?? "slice";

  const setVariantKey = (itemId: string, key: string) =>
    setSelectedVariants((prev) => ({ ...prev, [itemId]: key }));

  const addFeaturedItem = (item: MenuItem, variantKey: string) => {
    const variant =
      item.variants.find((v) => v.key === variantKey) ?? item.variants[0];
    const variantLabel =
      lang === "ru"
        ? variant.labelRu
        : lang === "uz"
          ? variant.labelUz
          : variant.labelEn;

    addItem({
      lineId: buildMenuLineId(item.id, variant.key),
      kind: "menu",
      sourceId: item.id,
      variantKey: variant.key,
      name: item[lang].name,
      subtitle: item[lang].subtitle,
      image: item.image,
      unitPrice: variant.price,
      variantLabel,
    });
  };

  const stepVitrine = (dir: -1 | 1) => {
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

  const renderCard = (item: MenuItem, idx: number, inGrid = false) => {
    const variantKey = getVariantKey(item);
    const variantObj =
      item.variants.find((v) => v.key === variantKey) ?? item.variants[0];
    const lineId = buildMenuLineId(item.id, variantObj.key);
    const qty = getLineQuantity(lineId);

    return (
      <article
        key={item.id}
        className={`group flex flex-col justify-between bg-[#FBF7F4] transition-colors duration-300 hover:bg-[#F6E5E8]/75 ${
          inGrid
            ? "w-full"
            : "w-[78vw] max-w-[310px] shrink-0 sm:w-[46vw] sm:max-w-[355px] lg:w-[27vw] lg:max-w-none xl:w-[23.5vw]"
        }`}
      >
        <div>
          <button
            type="button"
            onClick={() => onInspectItem(item, variantObj.key)}
            className={`relative block w-full overflow-hidden bg-[#EADCD5] text-left ${
              inGrid
                ? "aspect-[4/3]"
                : "h-[clamp(145px,27svh,235px)] lg:h-[clamp(185px,31svh,265px)]"
            }`}
          >
            <Image
              src={item.image}
              alt={item[lang].name}
              fill
              sizes="(max-width: 768px) 80vw, 400px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
              <span className="bg-[#231412]/88 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#FBF7F4] backdrop-blur-md">
                0{idx + 1} / 0{featured.length}
              </span>
              {item.badge && (
                <span className="bg-[#F6E5E8]/94 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#6E182B] backdrop-blur-md">
                  {t.menu.badges[item.badge]}
                </span>
              )}
            </div>
          </button>

          <div className="px-4 pt-3 pb-1.5 sm:px-5 sm:pt-3.5 sm:pb-2">
            <div className="flex items-baseline justify-between gap-2">
              <button
                type="button"
                onClick={() => onInspectItem(item, variantObj.key)}
                className="truncate text-left font-display text-lg font-medium tracking-tight text-[#231412] transition-colors hover:text-[#6E182B] sm:text-xl"
              >
                {item[lang].name}
              </button>
              <span className="shrink-0 font-mono text-xs font-semibold tabular-nums whitespace-nowrap text-[#6E182B]">
                {formatPrice(variantObj.price, lang)}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 min-h-[2rem] text-xs leading-relaxed text-[#6F5A57]">
              {item[lang].subtitle}
            </p>
          </div>
        </div>

        <div className="space-y-2 px-4 pt-1 pb-3.5 sm:space-y-2.5 sm:px-5 sm:pt-1.5 sm:pb-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {item.variants.map((v) => {
                const vLabel =
                  lang === "ru"
                    ? v.labelRu
                    : lang === "uz"
                      ? v.labelUz
                      : v.labelEn;
                const active = variantObj.key === v.key;
                return (
                  <button
                    key={v.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVariantKey(item.id, v.key)}
                    className={`px-2.5 py-1 font-mono text-[10px] transition-colors ${
                      active
                        ? "bg-[#231412] font-medium text-[#FBF7F4]"
                        : "bg-[#F4ECE6] text-[#6F5A57] hover:text-[#211514]"
                    }`}
                  >
                    {vLabel}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => onInspectItem(item, variantObj.key)}
              className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6F5A57] transition-colors hover:text-[#6E182B]"
            >
              {t.vitrine.inspectBtn}
              <ArrowDownRight className="h-3 w-3" />
            </button>
          </div>

          <QuantityStepper
            qty={qty}
            addLabel={t.menu.addToBag}
            inBagLabel={t.menu.inBagLabel}
            removeAriaLabel={t.menu.removeOne}
            addAriaLabel={t.menu.addToBag}
            onAdd={() => addFeaturedItem(item, variantObj.key)}
            onDecrement={() => updateQuantity(lineId, -1)}
            compact
          />
        </div>
      </article>
    );
  };

  return (
    <section
      id="vitrine"
      className="relative w-full max-w-full overflow-x-clip bg-[#F4ECE6] text-[#211514]"
    >
      {reducedMotion ? (
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B] sm:text-[11px]">
                {t.vitrine.eyebrow}
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium tracking-tight text-[#231412] sm:text-4xl">
                {t.vitrine.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToHash("#menu")}
              className="inline-flex h-9 items-center self-start bg-[#FBF7F4] px-4 font-mono text-[11px] uppercase tracking-wider text-[#6E182B] hover:bg-[#6E182B] hover:text-[#FBF7F4]"
            >
              {t.vitrine.viewAllBtn}
            </button>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, idx) => renderCard(item, idx, true))}
          </div>
        </div>
      ) : (
        <div
          ref={pinWrapperRef}
          className="flex h-[100svh] max-h-[880px] w-full max-w-full flex-col justify-between overflow-hidden pt-[68px] pb-[72px] md:pt-[78px] md:pb-[24px]"
        >
          {/* Top Vitrine Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex w-full max-w-[1440px] shrink-0 flex-col justify-between gap-2 px-4 pt-1 pb-2 sm:gap-2.5 sm:px-8 sm:pt-2 sm:pb-3 lg:flex-row lg:items-end lg:gap-4 lg:px-12"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B] sm:text-[11px]">
                {t.vitrine.eyebrow}
              </p>
              <h2 className="mt-0.5 font-display text-[22px] font-medium leading-[1.08] tracking-tight text-[#231412] sm:mt-1 sm:text-4xl xl:text-[42px]">
                {t.vitrine.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end lg:gap-4">
              <p className="hidden max-w-sm text-xs leading-relaxed text-[#6F5A57] sm:block sm:text-sm">
                {t.vitrine.subtitle}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => stepVitrine(-1)}
                    disabled={activeSlideIdx === 0}
                    aria-label={t.vitrine.prevSlide}
                    className="flex h-8 w-8 items-center justify-center bg-[#FBF7F4] text-[#211514] transition-colors hover:bg-[#6E182B] hover:text-[#FBF7F4] disabled:opacity-35 sm:h-9 sm:w-9"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepVitrine(1)}
                    disabled={activeSlideIdx >= featured.length - 1}
                    aria-label={t.vitrine.nextSlide}
                    className="flex h-8 w-8 items-center justify-center bg-[#FBF7F4] text-[#211514] transition-colors hover:bg-[#6E182B] hover:text-[#FBF7F4] disabled:opacity-35 sm:h-9 sm:w-9"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToHash("#menu")}
                  className="inline-flex h-8 items-center gap-1.5 bg-[#FBF7F4] px-3.5 font-mono text-[10px] uppercase tracking-wider text-[#6E182B] transition-colors hover:bg-[#6E182B] hover:text-[#FBF7F4] sm:h-9 sm:px-4 sm:text-[11px]"
                >
                  {t.vitrine.viewAllBtn}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Pinned Horizontal Vitrine Track */}
          <div
            ref={scrollerRef}
            className="flex min-h-0 flex-1 items-center overflow-hidden px-4 sm:px-8 lg:px-12"
          >
            <div
              ref={trackRef}
              className="flex gap-4 will-change-transform sm:gap-6 lg:gap-7"
            >
              {featured.map((item, idx) => renderCard(item, idx, false))}
            </div>
          </div>

          {/* Scroll Progress Hairline */}
          <div className="mx-auto w-full max-w-[1440px] shrink-0 px-4 pt-1 sm:px-8 lg:px-12 lg:pt-2">
            <div className="flex items-center justify-between pb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F5A57]">
              <span>{t.vitrine.scrollHint} →</span>
              <span className="tabular-nums text-[#6E182B]">
                0{activeSlideIdx + 1} — 0{featured.length}
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[#6E182B]/14">
              <div
                ref={progressRef}
                style={{ transform: "scaleX(0.08)" }}
                className="h-full origin-left bg-[#E87EA1] transition-transform duration-75"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
