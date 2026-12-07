"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { CATALOG, COVER_EDITION_ID, EditionItem, SizeKey } from "@/data/catalog";
import { ISSUE_COPY } from "@/data/issue";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { VeilCanvas } from "@/components/VeilCanvas";
import { PrimaryButton } from "@/components/ui";
import { getMinPrice } from "@/lib/edition";
import { getGsap } from "@/lib/gsap";

interface CoverProps {
  onInspect: (item: EditionItem, size: SizeKey) => void;
}

const LETTERS = ["M", "·", "A", "·", "G"];

export function Cover({ onInspect }: CoverProps) {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang];
  const { scrollToHash } = useSmoothScroll();

  const coverItem = CATALOG.find((i) => i.id === COVER_EDITION_ID) ?? CATALOG[0];
  const frameRef = useRef<HTMLDivElement>(null);
  const liftRef = useRef(0);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  // Scroll lifts the organza veil: from page top until the photo leaves the screen.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const { ScrollTrigger } = getGsap();
    const st = ScrollTrigger.create({
      trigger: frame,
      start: 0,
      end: "bottom 20%",
      onUpdate: (self) => {
        liftRef.current = self.progress;
      },
    });
    return () => st.kill();
  }, []);

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: 1 - (e.clientY - rect.top) / rect.height,
    };
  };

  const lines = c.cover.lines
    .map((line) => ({ line, item: CATALOG.find((i) => i.id === line.editionId) }))
    .filter((x): x is { line: (typeof c.cover.lines)[number]; item: EditionItem } => Boolean(x.item));

  const coverFrom = getMinPrice(coverItem);

  const mainLine = (
    <div>
      <p className="label text-peony">{c.cover.mainKicker}</p>
      <button
        type="button"
        onClick={() => onInspect(coverItem, coverItem.defaultSize)}
        className="group mt-2 block text-left"
      >
        <span className="block font-display text-[44px] leading-[0.95] font-normal tracking-[-0.025em] italic transition-colors group-hover:text-peony sm:text-[56px] lg:text-[clamp(40px,3.6vw,58px)]">
          {c.cover.mainLine}
        </span>
        <span className="mt-3 block text-[18px] text-ink-soft">{c.cover.mainDek}</span>
        <span className="tabular mt-2 block text-[17px] font-semibold">
          {c.cover.from} {formatPrice(coverFrom, lang)}
        </span>
      </button>
    </div>
  );

  const ctas = (
    <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
      <PrimaryButton onClick={() => scrollToHash("#contents")}>
        {c.cover.readCta}
        <ArrowDown className="h-4 w-4 stroke-[1.5]" />
      </PrimaryButton>
      <PrimaryButton href={BRAND.telegramOrderUrl} tone="satin">
        {c.cover.orderCta}
        <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
      </PrimaryButton>
    </div>
  );

  const coverLines = (
    <ul className="divide-y divide-ink/10">
      {lines.map(({ line, item }) => {
        const deal = item.sizes.find((s) => s.originalPrice);
        return (
          <li key={line.editionId}>
            <button
              type="button"
              onClick={() => onInspect(item, deal?.key ?? item.defaultSize)}
              className="group block w-full py-4 text-left lg:py-3"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="label text-ink-soft">{line.kicker}</span>
                <span className="tabular shrink-0 text-[15px] font-semibold">
                  {deal ? "" : `${c.cover.from} `}
                  {formatPrice(deal?.price ?? getMinPrice(item), lang)}
                </span>
              </span>
              <span className="mt-1.5 block font-display text-[26px] leading-[1.08] transition-colors group-hover:text-peony lg:text-[clamp(22px,3.4svh,28px)]">
                {line.text}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id="cover" className="paper-grain relative overflow-hidden bg-paper pt-[58px] lg:pt-[66px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Issue line */}
        <div className="flex items-center justify-between gap-3 pt-3 text-ink-soft lg:pt-5">
          <span className="label">
            {c.cover.kicker}
            <span className="hidden sm:inline"> · {BRAND.city[lang]}</span>
          </span>
          <span className="label whitespace-nowrap">{c.issue.short}</span>
        </div>

        <div className="grid grid-cols-1 gap-8 pt-4 pb-14 lg:grid-cols-12 lg:gap-10 lg:pb-6">
          {/* Left column (desktop): main cover line */}
          <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-3">
            <div className="intro-fade flex flex-col gap-7" style={{ animationDelay: "650ms" }}>
              {mainLine}
              <div className="hidden lg:block">{ctas}</div>
            </div>
          </div>

          {/* Nameplate over the cover photo: one unit, the wordmark exactly as wide as the picture */}
          <div className="cover-unit @container order-1 mx-auto w-full lg:order-2 lg:col-span-6">
            <h1 className="select-none">
              <span className="sr-only">M·A·G Flowers — {c.cover.tagline}</span>
              <span aria-hidden="true" className="masthead-type flex justify-between text-[46cqw] text-midnight">
                {LETTERS.map((ch, i) => (
                  <span key={i} className="inline-block overflow-hidden pt-[0.06em] pb-[0.03em]">
                    <span className="intro-rise inline-block" style={{ animationDelay: `${100 + i * 70}ms` }}>
                      {ch}
                    </span>
                  </span>
                ))}
              </span>
            </h1>
            <div
              ref={frameRef}
              onPointerMove={handlePointer}
              onPointerLeave={() => (pointerRef.current = null)}
              className="relative mt-3 aspect-[4/5] w-full overflow-hidden bg-paper-deep touch-pan-y sm:aspect-[3/4] lg:mt-4"
            >
              <button
                type="button"
                onClick={() => onInspect(coverItem, coverItem.defaultSize)}
                aria-label={coverItem[lang].name}
                className="absolute inset-0 block"
              >
                <Image
                  src={BRAND.coverImage}
                  alt={coverItem[lang].name}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 520px"
                  className="object-cover object-[50%_40%]"
                />
              </button>
              <VeilCanvas liftRef={liftRef} pointerRef={pointerRef} />
            </div>
          </div>

          {/* Right column: cover lines with prices */}
          <div
            style={{ animationDelay: "800ms" }}
            className="intro-fade order-3 flex flex-col justify-end gap-6 lg:col-span-3"
          >
            {coverLines}
            <p className="text-[15px] leading-[1.5] text-ink-soft">{c.cover.priceNote}</p>
            <div className="lg:hidden">{ctas}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
