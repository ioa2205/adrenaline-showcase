"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Building2, Check, Phone, Send } from "lucide-react";
import { BRAND, formatDisplayDate, getOffsetIsoDate } from "@/data/brand";
import { formatUZS } from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { MagneticButton } from "./MagneticButton";

type MixMode = "grand" | "petite" | "mixed";
const QTY_PRESETS = [5, 10, 20, 50];

export function CorporateGifting() {
  const { t } = useLanguage();

  const [qty, setQty] = useState<number>(10);
  const [mix, setMix] = useState<MixMode>("mixed");
  const [company, setCompany] = useState("");
  const [minDate, setMinDate] = useState("2026-12-03");
  const [targetDate, setTargetDate] = useState("2026-12-07");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMinDate(getOffsetIsoDate(0));
    setTargetDate(getOffsetIsoDate(5));
  }, []);

  const safeQty = Number.isFinite(qty) && qty >= 1 ? qty : 1;
  const estimate =
    mix === "grand"
      ? safeQty * 1_000_000
      : mix === "petite"
        ? safeQty * 500_000
        : Math.round(safeQty * 750_000);

  const buildBriefText = () => {
    const labels = t.corporate.telegramLabels;
    const mixLabel = t.corporate.mixOptions[mix];
    return [
      labels.header,
      `${labels.company}: ${company.trim() || "—"}`,
      `${labels.qty}: ${safeQty} ${labels.pcs}`,
      `${labels.format}: ${mixLabel}`,
      `${labels.budget}: ${formatUZS(estimate)}`,
      `${labels.date}: ${formatDisplayDate(targetDate)}`,
      note.trim() ? `${labels.note}: ${note.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSend = async () => {
    const brief = buildBriefText();
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    const url = `${BRAND.telegramUrl}?text=${encodeURIComponent(brief)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="corporate" className="bg-[#EFE8D9]/55 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Concierge Pitch Directly on Open Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6 lg:pt-4"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#9E7B3B]">
              <Building2 className="h-3.5 w-3.5" />
              <span>{t.corporate.eyebrow}</span>
            </div>

            <h2 className="font-editorial text-4xl font-normal text-[#1C1917] sm:text-5xl">
              {t.corporate.title}
            </h2>

            <p className="text-sm leading-relaxed text-[#665E56] sm:text-base">
              {t.corporate.subtitle}
            </p>

            <ul className="space-y-3 border-t border-[#C5A059]/25 pt-5">
              {t.corporate.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-3 text-sm text-[#1C1917]/85"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C5A059]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F0] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1C1917] transition-colors hover:bg-[#EAE1CF]"
              >
                <Phone className="h-3.5 w-3.5 text-[#9E7B3B]" />
                <span className="price-figure">
                  {t.corporate.callConcierge}: {BRAND.phoneDisplay}
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Borderless Elevated Calculator Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#FAF7F0] p-7 sm:p-10 lg:col-span-7 space-y-6 shadow-[0_28px_70px_-24px_rgba(28,25,23,0.1)]"
          >
            {/* Quantity Presets */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]">
                {t.corporate.quantityLabel}
              </label>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {QTY_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQty(preset)}
                    className={`rounded-full px-4 py-2 text-xs price-figure transition-all cursor-pointer ${
                      qty === preset
                        ? "bg-[#1C1917] text-[#F5EFE4] shadow-xs"
                        : "bg-[#EFE8D9]/80 text-[#1C1917] hover:bg-[#EAE1CF]"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
                <div className="flex items-center gap-2 pl-2">
                  <span className="text-[11px] text-[#665E56]">
                    {t.corporate.customQtyLabel}:
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={qty}
                    onChange={(e) =>
                      setQty(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-20 border-b border-[#C5A059]/45 bg-[#EFE8D9]/55 px-2.5 py-1.5 text-xs text-[#1C1917] price-figure focus:border-[#1C1917] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Format Mix */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]">
                {t.corporate.formatMixLabel}
              </label>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {(["grand", "petite", "mixed"] as const).map((key) => {
                  const active = mix === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMix(key)}
                      className={`px-3 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? "bg-[#1C1917] text-[#F5EFE4]"
                          : "bg-[#EFE8D9]/75 text-[#1C1917] hover:bg-[#EAE1CF]"
                      }`}
                    >
                      {t.corporate.mixOptions[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Company & Date */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="corp-company"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]"
                >
                  {t.corporate.companyLabel}
                </label>
                <input
                  id="corp-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.corporate.companyPlaceholder}
                  className="mt-1.5 w-full border-b border-[#C5A059]/40 bg-[#EFE8D9]/45 px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#665E56]/55 focus:border-[#1C1917] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="corp-date"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]"
                >
                  {t.corporate.dateLabel}
                </label>
                <input
                  id="corp-date"
                  type="date"
                  min={minDate}
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="mt-1.5 w-full border-b border-[#C5A059]/40 bg-[#EFE8D9]/45 px-3.5 py-2.5 text-sm text-[#1C1917] price-figure focus:border-[#1C1917] focus:outline-none"
                />
              </div>
            </div>

            {/* Note */}
            <div>
              <label
                htmlFor="corp-note"
                className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]"
              >
                {t.corporate.noteLabel}
              </label>
              <input
                id="corp-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.corporate.notePlaceholder}
                className="mt-1.5 w-full border-b border-[#C5A059]/40 bg-[#EFE8D9]/45 px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#665E56]/55 focus:border-[#1C1917] focus:outline-none"
              />
            </div>

            {/* Estimate & Submit */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C5A059]/20 pt-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E7B3B]">
                  {t.corporate.estimateLabel}
                </p>
                <p className="mt-1 price-figure text-2xl text-[#1C1917]">
                  {formatUZS(estimate)}
                </p>
                <p className="mt-1 text-[11px] text-[#665E56]">
                  {t.corporate.estimateSub}
                </p>
              </div>

              <MagneticButton>
                <button
                  type="button"
                  onClick={handleSend}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#1C1917] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5EFE4] transition-all hover:bg-[#120E0C] hover:shadow-[0_12px_28px_rgba(28,25,23,0.18)] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5 text-[#D6B572]" />
                  <span>{t.corporate.submitBtn}</span>
                </button>
              </MagneticButton>
            </div>

            {copied && (
              <p className="flex items-center gap-2 text-xs text-[#9E7B3B]">
                <Check className="h-3.5 w-3.5" />
                <span>{t.corporate.copiedToast}</span>
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
