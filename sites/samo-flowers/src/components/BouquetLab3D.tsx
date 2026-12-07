"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { GIFT_ADDONS, LAB_MOODS, LAB_WRAPS } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildCustomLineId, useCart } from "@/context/CartContext";
import { QuantityStepper } from "@/components/QuantityStepper";

const BloomSculpture3D = dynamic(
  () => import("@/components/BloomSculpture3D").then((m) => m.BloomSculpture3D),
  { ssr: false }
);

const BUDGET_PRESETS = [500000, 1000000, 2000000];
const MIN_BUDGET = 450000;
const MAX_BUDGET = 3000000;

export function BouquetLab3D() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();

  const [budget, setBudget] = useState(950000);
  const [moodId, setMoodId] = useState(LAB_MOODS[0].id);
  const [wrapId, setWrapId] = useState(LAB_WRAPS[0].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [cardNote, setCardNote] = useState("");
  const [resetSignal, setResetSignal] = useState(0);

  const mood = LAB_MOODS.find((m) => m.id === moodId) ?? LAB_MOODS[0];
  const wrap = LAB_WRAPS.find((w) => w.id === wrapId) ?? LAB_WRAPS[0];
  const optionalAddons = useMemo(
    () =>
      GIFT_ADDONS.filter(
        (a) => a.id === "samo-card" || a.id === "raysilver-collab"
      ),
    []
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addonSum = selectedAddons.reduce((sum, id) => {
    const found = optionalAddons.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const normRatio = (budget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET);
  const estimatedStems = Math.round(15 + normRatio * 55);
  const totalPrice = budget + wrap.extraPrice + addonSum;
  const addonsKey = [...selectedAddons].sort().join("+") || "none";
  const lineId = buildCustomLineId(mood.id, budget, wrap.id, addonsKey, cardNote);
  const qty = getLineQuantity(lineId);
  const sliderFillPct = Math.round(normRatio * 100);

  const handleAdd = () => {
    const addonNames = selectedAddons
      .map((id) => optionalAddons.find((a) => a.id === id)?.[lang].name)
      .filter(Boolean)
      .join(", ");

    addItem({
      lineId,
      kind: "custom",
      name: `${t.nav.labShort} · ${mood[lang]}`,
      subtitle: `${wrap[lang]}${addonNames ? ` + ${addonNames}` : ""}`,
      image: "/images/samo-hero-roses.jpg",
      unitPrice: totalPrice,
      sizeLabel: `~${estimatedStems} ${t.lab.stemUnit}`,
      giftNote: cardNote.trim() || undefined,
      labMeta: {
        moodId: mood.id,
        wrapId: wrap.id,
        addonIds: [...selectedAddons],
        stems: estimatedStems,
      },
    });
  };

  return (
    <section
      id="lab"
      className="relative bg-[#171314] py-16 text-[#FAF7F2] sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Sculptural 3D Atelier Preview */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden bg-[#1D181A]">
              <div className="relative z-10 flex items-center justify-between gap-2 px-6 py-3.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/55">
                <span>{t.lab.dragHint}</span>
                <button
                  type="button"
                  onClick={() => setResetSignal((n) => n + 1)}
                  aria-label={t.lab.resetView}
                  className="inline-flex shrink-0 items-center gap-1.5 text-[10px] text-[#FAF7F2]/60 transition-colors hover:text-[#FAF7F2]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{t.lab.resetView}</span>
                </button>
              </div>

              <div className="relative z-10">
                <BloomSculpture3D
                  budget={budget}
                  primaryHex={mood.primaryHex}
                  secondaryHex={mood.secondaryHex}
                  accentHex={mood.accentHex}
                  rimHex={mood.rimHex}
                  wrapId={wrap.id}
                  resetSignal={resetSignal}
                />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 border-t border-[#FAF7F2]/[0.07] px-6 py-3.5 text-xs">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{ backgroundColor: mood.primaryHex }}
                    className="h-2.5 w-2.5 rounded-full"
                  />
                  <span className="text-[#FAF7F2]/90">{mood[lang]}</span>
                  <span className="hidden text-[#FAF7F2]/30 sm:inline">·</span>
                  <span className="hidden text-[#FAF7F2]/55 tabular-nums sm:inline">
                    ~{estimatedStems} {t.lab.stemUnit}
                  </span>
                </div>
                <span className="text-[#FAF7F2] tabular-nums whitespace-nowrap">
                  {formatPrice(budget, lang)}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Compact Hairline Atelier Controls (Fits Above the Fold on Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#B58863]">
              {t.lab.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-normal leading-[1.04] tracking-[-0.01em] sm:text-4xl xl:text-[44px]">
              {t.lab.title}
            </h2>
            <p className="mt-2.5 max-w-lg text-[13.5px] leading-relaxed text-[#FAF7F2]/65">
              {t.lab.subtitle}
            </p>

            {/* Budget */}
            <div className="mt-6 border-t border-[#FAF7F2]/[0.1] pt-5">
              <div className="flex items-baseline justify-between gap-3">
                <label
                  htmlFor="lab-budget-slider"
                  className="text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/60"
                >
                  {t.lab.budgetLabel}
                </label>
                <span className="font-display text-2xl font-normal tabular-nums whitespace-nowrap sm:text-3xl">
                  {formatPrice(budget, lang)}
                </span>
              </div>
              <input
                id="lab-budget-slider"
                type="range"
                min={MIN_BUDGET}
                max={MAX_BUDGET}
                step={50000}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                style={
                  {
                    "--slider-fill": `${sliderFillPct}%`,
                    "--slider-color":
                      mood.primaryHex === "#FAF6F1" ? "#B58863" : mood.primaryHex,
                  } as React.CSSProperties
                }
                className="studio-slider mt-3 w-full"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-[#FAF7F2]/40 tabular-nums">
                  450 000 — 3 000 000
                </span>
                <div className="flex items-center gap-5">
                  {BUDGET_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={budget === preset}
                      onClick={() => setBudget(preset)}
                      className={`pb-0.5 text-[11px] tracking-wider tabular-nums transition-colors ${
                        budget === preset
                          ? "border-b border-[#B58863] text-[#FAF7F2]"
                          : "text-[#FAF7F2]/50 hover:text-[#FAF7F2]"
                      }`}
                    >
                      {preset >= 1000000
                        ? `${(preset / 1000000).toFixed(1)}M`
                        : `${preset / 1000}k`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Single-Row Clean Circular Swatches — Zero Orphan Wrap */}
            <div className="mt-5 border-t border-[#FAF7F2]/[0.1] pt-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/60">
                  {t.lab.moodLabel}
                </p>
                <span className="text-xs text-[#FAF7F2]/90">{mood[lang]}</span>
              </div>
              <div className="mt-3.5 flex items-center gap-4">
                {LAB_MOODS.map((m) => {
                  const active = m.id === moodId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      aria-label={m[lang]}
                      title={m[lang]}
                      onClick={() => setMoodId(m.id)}
                      className={`group flex h-8 w-8 items-center justify-center rounded-full transition-transform ${
                        active ? "scale-105" : "opacity-65 hover:opacity-100"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: m.primaryHex }}
                        className={`h-6 w-6 rounded-full transition-all ${
                          active
                            ? "ring-1 ring-[#FAF7F2] ring-offset-2 ring-offset-[#171314]"
                            : ""
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Presentation Vessel Selector */}
            <div className="mt-5 border-t border-[#FAF7F2]/[0.1] pt-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/60">
                {t.lab.wrapLabel}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {LAB_WRAPS.map((w) => {
                  const active = w.id === wrapId;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setWrapId(w.id)}
                      className={`border-t pt-2.5 pb-1 text-left transition-colors ${
                        active
                          ? "border-[#B58863] text-[#FAF7F2]"
                          : "border-[#FAF7F2]/15 text-[#FAF7F2]/55 hover:border-[#FAF7F2]/40 hover:text-[#FAF7F2]"
                      }`}
                    >
                      <p className="text-xs font-medium leading-snug">{w[lang]}</p>
                      <p className="mt-1 text-[11px] text-[#B58863] tabular-nums">
                        {w.extraPrice > 0
                          ? `+${formatPrice(w.extraPrice, lang)}`
                          : t.archive.freeLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Add-ons + Note */}
            <div className="mt-5 border-t border-[#FAF7F2]/[0.1] pt-5">
              <div className="flex flex-wrap gap-5">
                {optionalAddons.map((addon) => {
                  const picked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => toggleAddon(addon.id)}
                      className={`inline-flex items-center gap-2 text-xs transition-colors ${
                        picked
                          ? "text-[#FAF7F2]"
                          : "text-[#FAF7F2]/55 hover:text-[#FAF7F2]"
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center transition-colors ${
                          picked
                            ? "bg-[#B58863] text-[#171314]"
                            : "bg-[#FAF7F2]/10"
                        }`}
                      >
                        {picked && <Check className="h-3 w-3" />}
                      </span>
                      <span>{addon[lang].name}</span>
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                maxLength={140}
                value={cardNote}
                onChange={(e) => setCardNote(e.target.value)}
                placeholder={t.lab.cardPlaceholder}
                className="mt-3.5 w-full border-b border-[#FAF7F2]/18 bg-transparent py-2 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 transition-colors focus:border-[#B58863] focus:outline-none"
              />
            </div>

            {/* Total & Unified Dark Stepper */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2]/50">
                  {t.lab.totalLabel}
                </span>
                <p className="mt-0.5 font-display text-3xl font-normal tabular-nums whitespace-nowrap">
                  {formatPrice(totalPrice, lang)}
                </p>
              </div>

              <div className="sm:w-60">
                <QuantityStepper
                  qty={qty}
                  addLabel={t.lab.addCustom}
                  inBagLabel={t.lab.inBagNote}
                  removeAriaLabel={t.archive.removeOne}
                  addAriaLabel={t.lab.addCustom}
                  onAdd={handleAdd}
                  onDecrement={() => updateQuantity(lineId, -1)}
                  variant="dark"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
