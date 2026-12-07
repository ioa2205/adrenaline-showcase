"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";
import { useLanguage } from "@/context/LanguageContext";
import { getGsap } from "@/lib/gsap";
import {
  CelestialSeal,
  HairlineDivider,
  SplendoroRibbonCrest,
} from "./CelestialMotifs";

function parseCounterParts(raw: string): {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
} | null {
  const match = raw.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  // Avoid animating date strings like "18.12.2025" or time ranges "10:00–22:00"
  if (match[3].startsWith(".") || match[3].startsWith(":")) return null;
  const target = parseFloat(match[2]);
  if (!Number.isFinite(target)) return null;
  const decMatch = match[2].split(".");
  return {
    prefix: match[1],
    target,
    decimals: decMatch[1] ? decMatch[1].length : 0,
    suffix: match[3],
  };
}

export function MaisonStory() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const spreadWrapRef = useRef<HTMLDivElement>(null);
  const spreadImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      // Scrubbed parallax on widescreen Maison editorial photograph
      if (spreadWrapRef.current && spreadImgRef.current) {
        gsap.fromTo(
          spreadImgRef.current,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: spreadWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      gsap.fromTo(
        ".story-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".story-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      // GSAP Animated Milestone Counter Roll-Ups
      const counterEls = gsap.utils.toArray<HTMLElement>(".milestone-num");
      counterEls.forEach((el) => {
        const raw = el.dataset.raw || "";
        const parsed = parseCounterParts(raw);
        if (!parsed) return;

        const proxy = { val: 0 };
        gsap.to(proxy, {
          val: parsed.target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".milestones-strip",
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            const formatted =
              parsed.decimals > 0
                ? proxy.val.toFixed(parsed.decimals)
                : Math.round(proxy.val).toString();
            el.textContent = `${parsed.prefix}${formatted}${parsed.suffix}`;
          },
          onComplete: () => {
            el.textContent = raw;
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="bg-[#F5EFE4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Atelier Crest & Title */}
        <div className="text-center flex flex-col items-center">
          <SplendoroRibbonCrest showMotto className="mb-6 w-52 sm:w-60" />

          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9E7B3B]">
            {t.story.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-normal text-[#1C1917] sm:text-5xl lg:text-6xl max-w-3xl">
            {t.story.title}
          </h2>
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#665E56]">
            {t.story.etymology}
          </p>
        </div>

        {/* Full-Width Scrubbed Parallax Editorial Spread */}
        <div
          ref={spreadWrapRef}
          className="mt-12 sm:mt-16 overflow-hidden rounded-[2px] bg-[#ECE4D3]"
        >
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
            <div
              ref={spreadImgRef}
              className="relative h-full w-full scale-[1.16]"
            >
              <Image
                src="/images/maison-spread.jpg"
                alt="SPLENDØRO atelier travertine table with Paris Dark and Dubai Sunrise tins"
                fill
                sizes="(max-width: 768px) 96vw, 1240px"
                className="object-cover"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C]/35 via-transparent to-transparent" />
            <p className="absolute bottom-4 right-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F0]/90">
              Tashkent · Atelier SPLENDØRO
            </p>
          </div>
        </div>

        <HairlineDivider className="mx-auto my-12 max-w-sm" />

        {/* Asymmetric 12-Column Editorial Narrative & Founders Sheet */}
        <div className="story-grid grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="story-reveal lg:col-span-7 space-y-5">
            <p className="font-editorial text-2xl sm:text-3xl leading-snug text-[#1C1917]">
              {t.story.leadParagraph}
            </p>
            {t.story.paragraphs.map((para) => (
              <p
                key={para}
                className="text-sm sm:text-base leading-relaxed text-[#665E56]"
              >
                {para}
              </p>
            ))}

            <div className="pt-2">
              <a
                href={BRAND.pressUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#9E7B3B] pb-1 text-xs font-medium uppercase tracking-[0.18em] text-[#1C1917] transition-colors hover:text-[#9E7B3B]"
              >
                <span>{t.story.pressLinkLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9E7B3B]" />
              </a>
            </div>
          </div>

          <div className="story-reveal bg-[#EFE8D9]/85 p-7 sm:p-9 lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between border-b border-[#C5A059]/25 pb-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E7B3B]">
                  SPLENDID + ORO
                </p>
                <p className="mt-1 font-editorial text-2xl text-[#1C1917]">
                  {t.story.etymologyMeaning}
                </p>
              </div>
              <CelestialSeal className="h-14 w-14 opacity-90" />
            </div>

            <div className="space-y-5">
              {t.story.founders.map((founder) => (
                <div
                  key={founder.name}
                  className="border-l-2 border-[#B86E3E]/65 pl-4"
                >
                  <p className="font-editorial text-xl font-medium text-[#1C1917]">
                    {founder.name}
                  </p>
                  <p className="text-xs font-medium text-[#9E7B3B]">
                    {founder.role}
                  </p>
                  <p className="mt-0.5 text-xs text-[#665E56]">
                    {founder.project}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monumental Architectural Milestones Strip with GSAP Counter Roll-Ups */}
        <div className="milestones-strip mt-16 grid grid-cols-2 gap-y-8 border-t border-[#C5A059]/25 pt-12 sm:grid-cols-4 sm:divide-x sm:divide-[#C5A059]/22">
          {t.story.milestones.map((m) => (
            <div key={m.label} className="px-4 text-center">
              <p
                data-raw={m.value}
                className="milestone-num font-editorial text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#1C1917] tabular-nums"
              >
                {m.value}
              </p>
              <p className="mt-2 text-xs text-[#665E56]">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
