"use client";

import React, { useEffect, useState } from "react";
import {
  BRANCHES,
  BRAND,
  formatMinutesAsClock,
  getBranchCloseMinutes,
  getTashkentNowParts,
  isBranchOpenInTashkent,
} from "@/data/brand";
import { COPY } from "@/data/copy";
import { useLanguage } from "@/context/LanguageContext";

export function Addresses() {
  const { lang } = useLanguage();
  const c = COPY[lang].addresses;
  const [now, setNow] = useState<Date | null>(null);
  const [openOnly, setOpenOnly] = useState(false);

  useEffect(() => {
    queueMicrotask(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const day = now ? getTashkentNowParts(now).dayOfWeek : 1;
  const list = BRANCHES.filter((b) => !openOnly || (now && isBranchOpenInTashkent(b, now)));

  return (
    <section
      id="addresses"
      data-tone="light"
      className="relative bg-porcelain pt-[16vh] pb-[16vh] text-ink lg:pt-[20vh] lg:pb-[20vh]"
    >
      <div className="page-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="f-condensed max-w-[10ch] text-[clamp(60px,15vw,100px)] leading-[0.88] font-[340] text-claret lg:col-span-8 lg:text-[clamp(96px,9.6vw,184px)]">
            {c.title}
          </h2>
          <div className="lg:col-span-4 lg:pb-3">
            <p className="max-w-[34ch] text-[16px] leading-[1.55] text-ink/75 lg:text-[17px]">
              {c.delivery}
            </p>
            <div className="mt-6 flex gap-6" role="group">
              {[false, true].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  aria-pressed={openOnly === v}
                  onClick={() => setOpenOnly(v)}
                  className={`text-[15px] transition-colors ${
                    openOnly === v ? "text-claret link-under" : "text-ink/45 hover:text-ink/80"
                  }`}
                >
                  {v ? c.openOnly : c.all}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-14 lg:mt-20">
          {list.map((b) => {
            const open = now ? isBranchOpenInTashkent(b, now) : null;
            const close = getBranchCloseMinutes(b, day);
            return (
              <li
                key={b.id}
                className="relative grid gap-x-8 gap-y-1.5 py-6 lg:grid-cols-12 lg:items-baseline lg:py-8"
              >
                <span className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
                <div className="lg:col-span-4">
                  <h3 className="f-semi text-[26px] leading-[1.1] font-[400] lg:text-[clamp(28px,2.4vw,38px)]">
                    {b[lang].name}
                  </h3>
                  <p className="mt-1 text-[14px] text-muted">{b[lang].kind}</p>
                </div>
                <p className="text-[15px] leading-[1.5] text-ink/80 lg:col-span-4">{b[lang].address}</p>
                <div className="flex items-center justify-between gap-6 lg:col-span-4">
                  <p className="flex items-center gap-2.5 text-[15px] tabular">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        open === null ? "bg-ink/20" : open ? "bg-[#3E8E5A]" : "bg-ink/25"
                      }`}
                    />
                    <span className={open ? "text-ink" : "text-ink/60"}>
                      {open === null
                        ? b.hours
                        : open
                          ? `${c.openUntil} ${formatMinutesAsClock(close)}`
                          : `${c.closedOpensAt} ${formatMinutesAsClock(b.openMinutes)}`}
                    </span>
                  </p>
                  {b.hasVerifiedMap && b.mapUrl ? (
                    <a
                      href={b.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-under shrink-0 text-[15px] text-claret lg:ml-auto"
                    >
                      {c.map}
                    </a>
                  ) : (
                    <span className="shrink-0 text-[14px] text-ink/45 lg:ml-auto">{c.mapPending}</span>
                  )}
                </div>
              </li>
            );
          })}
          {list.length === 0 && (
            <li className="relative py-8 text-[16px] text-ink/70">
              <span className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
              {c.empty}{" "}
              <a href={BRAND.telegramUrl} target="_blank" rel="noopener noreferrer" className="link-under text-claret">
                {BRAND.telegramOrderDisplay}
              </a>
            </li>
          )}
          <li aria-hidden="true" className="hairline" />
        </ul>

        <p className="mt-10 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[16px]">
          <span className="f-semi text-[26px] text-claret">{c.dubai}</span>
          <a href={BRAND.uaeUrl} target="_blank" rel="noopener noreferrer" className="link-under text-ink/80">
            {BRAND.uaeHandle}
          </a>
        </p>
      </div>
    </section>
  );
}
