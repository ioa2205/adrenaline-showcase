"use client";

import React from "react";
import { ArrowUp, ArrowUpRight, Coffee, MapPin, Phone, Send, Star } from "lucide-react";
import { BRAND } from "@/data/brand";
import { ISSUE_COPY, SECTION_PAGES } from "@/data/issue";
import { useLanguage } from "@/context/LanguageContext";
import { SalonStatus } from "@/components/Masthead";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { PrimaryButton, Reveal } from "@/components/ui";

/** Scalloped awning edge, like the salon's canopy. */
function Awning() {
  const n = 24;
  const w = 100 / n;
  const d = Array.from({ length: n }, (_, i) => {
    const x = i * w;
    return `M${x} 0 L${x + w} 0 L${x + w} 2 A${w / 2} ${w / 2} 0 0 1 ${x} 2 Z`;
  }).join(" ");
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 100 ${2 + w / 2}`}
      preserveAspectRatio="none"
      className="block h-5 w-full text-paper-deep sm:h-7"
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}

export function Colophon() {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang].colophon;
  const { scrollToTop } = useSmoothScroll();

  const cells = [
    {
      icon: MapPin,
      label: c.address,
      value: BRAND.address[lang],
      note: BRAND.landmark[lang],
      href: BRAND.mapUrl,
      cta: c.mapCta,
    },
    {
      icon: null,
      label: c.hours,
      value: `${BRAND.dailyHours}`,
      note: c.daily,
      status: true,
    },
    { icon: Phone, label: c.phone, value: BRAND.phoneDisplay, href: BRAND.phoneHref, external: false },
    { icon: Send, label: c.orderDesk, value: BRAND.telegramOrderDisplay, href: BRAND.telegramOrderUrl },
    {
      icon: Send,
      label: c.channel,
      value: BRAND.telegramChannelHandle,
      note: `${BRAND.tgSubscribers} ${c.subscribers}`,
      href: BRAND.telegramChannelUrl,
    },
    {
      icon: null,
      label: c.instagram,
      value: BRAND.instagramHandle,
      note: `${BRAND.igFollowers} ${c.followers}`,
      href: BRAND.instagramUrl,
    },
    { icon: Star, label: c.rating, value: `${BRAND.rating} / 5`, note: c.ratingNote },
    { icon: Coffee, label: c.coffeeTitle, value: null, note: c.coffeeDesc },
  ] as const;

  return (
    <footer id="colophon" className="relative bg-midnight text-paper">
      <Awning />
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-8 sm:px-8 lg:px-12 lg:pt-20">
        <Reveal>
          <div className="flex items-center justify-between gap-4 text-paper/70">
            <span className="label">{c.kicker}</span>
            <span className="folio">{SECTION_PAGES.colophon}</span>
          </div>
          <div className="mt-3 h-px w-full bg-paper/15" />
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-[44px] leading-[0.98] font-normal tracking-[-0.02em] italic sm:text-[64px] lg:col-span-8 lg:text-[84px]">
              {c.title}
            </h2>
            <div className="lg:col-span-4 lg:justify-self-end">
              <p className="max-w-sm text-[17px] leading-[1.5] text-paper/75">{c.dek}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <PrimaryButton href={BRAND.telegramOrderUrl} tone="satin">
                  {ISSUE_COPY[lang].masthead.orderTelegram}
                  <ArrowUpRight className="h-4 w-4 stroke-[1.5]" />
                </PrimaryButton>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Imprint grid */}
        <dl className="mt-14 grid grid-cols-1 gap-px bg-paper/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {cells.map((cell) => {
            const Icon = cell.icon;
            const href = "href" in cell ? cell.href : undefined;
            const external = !("external" in cell && cell.external === false);
            const body = (
              <>
                <dt className="label flex items-center gap-2 text-satin">
                  {Icon && <Icon className="h-3.5 w-3.5 stroke-[1.5]" />}
                  {cell.label}
                </dt>
                <dd className="mt-3">
                  {cell.value && (
                    <span className="block font-display text-[21px] leading-[1.2] [overflow-wrap:anywhere] lg:text-[22px]">{cell.value}</span>
                  )}
                  {"status" in cell && (
                    <span className="mt-2 block text-[14px] text-paper/80">
                      <SalonStatus />
                    </span>
                  )}
                  {"note" in cell && cell.note && (
                    <span className="mt-1.5 block text-[14px] leading-[1.5] text-paper/65">{cell.note}</span>
                  )}
                  {"cta" in cell && (
                    <span className="label mt-3 inline-flex items-center gap-1.5 text-paper underline decoration-1 underline-offset-[5px]">
                      {cell.cta}
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
                    </span>
                  )}
                </dd>
              </>
            );
            return (
              <div key={cell.label} className="bg-midnight">
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block h-full p-4 transition-colors hover:bg-midnight-soft sm:p-6"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="h-full p-4 sm:p-6">{body}</div>
                )}
              </div>
            );
          })}
        </dl>

        {/* Payment: ready to connect, never faked as live */}
        <div className="mt-px grid grid-cols-1 gap-3 bg-midnight-soft p-5 sm:p-6 lg:grid-cols-12 lg:gap-10">
          <p className="label text-satin lg:col-span-3">{c.paymentTitle}</p>
          <p className="max-w-2xl text-[16px] leading-[1.55] text-paper/80 lg:col-span-9">{c.paymentDesc}</p>
        </div>

        {/* Back-cover wordmark */}
        <div className="mt-16 overflow-hidden lg:mt-24">
          <p
            aria-hidden="true"
            className="masthead-type text-center font-display text-[31vw] leading-[0.78] tracking-[-0.04em] text-paper/95 select-none lg:text-[min(24vw,360px)]"
          >
            M·A·G
          </p>
        </div>
        <p className="mt-6 text-center font-display text-[18px] text-paper/70 italic">{c.tagline}</p>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-paper/15 pt-6 text-paper/60 sm:flex-row">
          <span className="text-[14px]">{c.rights}</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="label inline-flex h-10 items-center gap-2 text-paper/80 transition-colors hover:text-satin"
          >
            {ISSUE_COPY[lang].masthead.toCover}
            <ArrowUp className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
