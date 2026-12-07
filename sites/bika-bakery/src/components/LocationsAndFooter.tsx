"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Instagram, MapPin, Phone, Send } from "lucide-react";
import {
  BRANCHES,
  BRAND,
  isBranchOpenInTashkent,
  isDeliveryOpenInTashkent,
} from "@/data/brand";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { useIsClient } from "@/lib/useIsClient";

type LocationFilter = "all" | "open" | "mapped";

export function LocationsAndFooter() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { scrollToHash } = useSmoothScroll();
  const mounted = useIsClient();

  const [filter, setFilter] = useState<LocationFilter>("all");

  const now = useMemo(() => (mounted ? new Date() : null), [mounted]);
  const deliveryLive = now ? isDeliveryOpenInTashkent(now) : false;

  const openCount = useMemo(
    () =>
      now
        ? BRANCHES.filter((b) => isBranchOpenInTashkent(b, now)).length
        : BRANCHES.length,
    [now]
  );

  const mappedCount = useMemo(
    () => BRANCHES.filter((b) => b.hasVerifiedMap).length,
    []
  );

  const visibleBranches = useMemo(() => {
    if (filter === "mapped") return BRANCHES.filter((b) => b.hasVerifiedMap);
    if (filter === "open" && now) {
      return BRANCHES.filter((b) => isBranchOpenInTashkent(b, now));
    }
    return BRANCHES;
  }, [filter, now]);

  return (
    <>
      <section
        id="locations"
        className="scroll-mt-20 bg-[#F6E5E8]/55 py-20 text-[#211514] sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-5 border-b border-[#6E182B]/14 pb-8 lg:flex-row lg:items-end"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E182B] sm:text-[11px]">
                {t.locations.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#231412] sm:text-5xl">
                {t.locations.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#6F5A57]">
                {t.locations.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <div className="inline-flex items-center gap-2.5 bg-[#FBF7F4] px-4 py-2.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    mounted
                      ? deliveryLive
                        ? "bg-[#2C7A4B]"
                        : "bg-[#6E182B]/50"
                      : "bg-[#E87EA1]"
                  }`}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#231412]">
                  {t.locations.deliveryBadge}
                </span>
              </div>

              <div
                role="group"
                aria-label={t.locations.title}
                className="flex flex-wrap gap-1.5 bg-[#FBF7F4] p-1"
              >
                {(
                  [
                    { id: "all", label: t.locations.filterAll, count: BRANCHES.length },
                    { id: "open", label: t.locations.filterOpen, count: openCount },
                    { id: "mapped", label: t.locations.filterMapped, count: mappedCount },
                  ] as const
                ).map((item) => {
                  const active = filter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(item.id)}
                      className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        active
                          ? "bg-[#6E182B] font-medium text-[#FBF7F4]"
                          : "text-[#6F5A57] hover:text-[#211514]"
                      }`}
                    >
                      {item.label} · {item.count}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Filtered Branches Grid */}
          {visibleBranches.length === 0 ? (
            <div className="mt-8 bg-[#FBF7F4] p-6 text-sm text-[#6F5A57]">
              {t.locations.emptyFilter}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleBranches.map((branch, index) => {
                const open = now ? isBranchOpenInTashkent(branch, now) : null;
                return (
                  <motion.div
                    key={branch.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.035, 0.16),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col justify-between bg-[#FBF7F4] p-5 transition-colors duration-200 hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E182B]">
                          0{index + 1} · {branch[lang].kind}
                        </span>
                        {mounted && open !== null && (
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] ${
                              open ? "text-[#2C7A4B]" : "text-[#6F5A57]"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                open ? "bg-[#2C7A4B]" : "bg-[#6F5A57]/50"
                              }`}
                            />
                            {open ? t.locations.openNow : t.locations.closedNow}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2.5 font-display text-xl font-medium text-[#231412]">
                        {branch[lang].name}
                      </h3>
                      <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-[#6F5A57]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E87EA1]" />
                        <span>{branch[lang].address}</span>
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#6E182B]/10 pt-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tabular-nums text-[#231412]">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-[#6E182B]" />
                          {branch.hours}
                        </span>

                        {branch.hasVerifiedMap && branch.mapUrl ? (
                          <a
                            href={branch.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6E182B] transition-opacity hover:opacity-75"
                          >
                            <span>{t.locations.openMap}</span>
                            <ArrowUpRight className="h-3 w-3 shrink-0" />
                          </a>
                        ) : (
                          <a
                            href={BRAND.telegramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6F5A57] transition-colors hover:text-[#6E182B]"
                          >
                            <span>@bika_bakery</span>
                            <ArrowUpRight className="h-3 w-3 shrink-0" />
                          </a>
                        )}
                      </div>
                      {branch.weekendHours && (
                        <p className="mt-1 font-mono text-[10px] text-[#6F5A57]">
                          {branch.weekendHours}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Dark D-Cream Cocoa Footer */}
      <footer className="bg-[#231412] pt-16 pb-24 text-[#FBF7F4] md:pb-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6E5E8]">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1 top-4 h-2.5 -rotate-6 rounded-full bg-[#E87EA1]/75"
                  />
                  <span className="relative font-display text-xl font-semibold italic leading-none text-[#231412]">
                    B
                  </span>
                </span>
                <div>
                  <p className="font-display text-2xl font-medium leading-none">
                    Bika Bakery
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E87EA1]">
                    {BRAND.citiesTag}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E4D5D0]">
                {t.locations.footerTagline} · {BRAND.founderLocalized[lang]} (
                {BRAND.founderHandle})
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E87EA1]">
                {t.locations.footerNavTitle}
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#C9B5B0]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToHash("#vitrine")}
                    className="transition-colors hover:text-white"
                  >
                    {t.nav.vitrine}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToHash("#menu")}
                    className="transition-colors hover:text-white"
                  >
                    {t.nav.menu}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToHash("#atelier")}
                    className="transition-colors hover:text-white"
                  >
                    {t.nav.atelier}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToHash("#story")}
                    className="transition-colors hover:text-white"
                  >
                    {t.nav.story}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E87EA1]">
                {t.locations.footerContactTitle}
              </p>
              <div className="mt-3 space-y-2.5 text-xs text-[#C9B5B0]">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="flex items-center gap-2 font-mono text-sm text-[#FBF7F4] transition-colors hover:text-[#E87EA1]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#E87EA1]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <p>{t.locations.deliveryBadge}</p>
                <a
                  href={BRAND.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F6E5E8] transition-colors hover:text-[#E87EA1]"
                >
                  <Send className="h-3.5 w-3.5 shrink-0" />
                  <span>Telegram {BRAND.telegramOrderDisplay}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E87EA1]">
                {t.locations.footerSocialsTitle}
              </p>
              <div className="mt-3 flex flex-col gap-2 text-xs text-[#C9B5B0]">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0 text-[#E87EA1]" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
                <a
                  href={BRAND.uaeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Instagram className="h-3.5 w-3.5 shrink-0 text-[#E87EA1]" />
                  <span>{BRAND.uaeHandle}</span>
                </a>
                <a
                  href={BRAND.taplinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <span>Taplink</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9B5B0]/85 sm:flex-row sm:items-center">
            <span>{t.locations.footerCopyright}</span>
            <span>Click · Payme · Telegram {BRAND.telegramOrderDisplay}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
