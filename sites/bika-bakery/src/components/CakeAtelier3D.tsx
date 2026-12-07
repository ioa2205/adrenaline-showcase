"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, RotateCcw, Scissors, Sparkles } from "lucide-react";
import {
  ATELIER_FORMATS,
  ATELIER_RECIPES,
  ATELIER_TOUCHES,
  AtelierFormatId,
  computeAtelierPricing,
} from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildCustomCakeLineId, useCart } from "@/context/CartContext";
import { CakeSculpture3D } from "@/components/CakeSculpture3D";

export function CakeAtelier3D() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const { addItem } = useCart();

  const [recipeId, setRecipeId] = useState(ATELIER_RECIPES[0].id);
  const [formatId, setFormatId] = useState<AtelierFormatId>("classic");
  const [showCutaway, setShowCutaway] = useState(true);
  const [touchIds, setTouchIds] = useState<string[]>(["pink-box", "card"]);
  const [inscription, setInscription] = useState("");
  const [justAdded, setJustAdded] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  const recipe = useMemo(
    () => ATELIER_RECIPES.find((r) => r.id === recipeId) ?? ATELIER_RECIPES[0],
    [recipeId]
  );

  const format = useMemo(
    () =>
      ATELIER_FORMATS.find((f) => f.id === formatId) ?? ATELIER_FORMATS[1],
    [formatId]
  );

  const pricing = useMemo(
    () => computeAtelierPricing(recipe, formatId, touchIds),
    [recipe, formatId, touchIds]
  );

  const toggleTouch = (id: string) => {
    setTouchIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustom = () => {
    const lineId = buildCustomCakeLineId(
      recipe.id,
      format.id,
      touchIds,
      inscription
    );
    const touchSummary = touchIds
      .map((id) => ATELIER_TOUCHES.find((item) => item.id === id)?.[lang].name)
      .filter(Boolean)
      .join(" · ");

    addItem({
      lineId,
      kind: "custom-cake",
      name: `${t.nav.atelierShort} · ${recipe[lang].name}`,
      subtitle: touchSummary || recipe[lang].note,
      image: recipe.image,
      unitPrice: pricing.total,
      variantLabel: format[lang].label,
      inscription: inscription.trim() || undefined,
      customMeta: {
        recipeId: recipe.id,
        formatId: format.id,
        touchIds,
        addonsTotal: pricing.addonsTotal,
      },
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <section
      id="atelier"
      className="relative scroll-mt-20 bg-[#231412] py-20 text-[#FBF7F4] sm:py-28"
    >
      {/* Subtle Ambient Rose Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden"
      >
        <div className="mx-auto h-96 w-96 rounded-full bg-[#E87EA1]/12 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F3A8C1] sm:text-[11px]">
            {t.atelier.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#FBF7F4] sm:text-5xl">
            {t.atelier.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#E4D5D0]">
            {t.atelier.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-10">
          {/* Sticky Interactive 3D Cake Pedestal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-[#301C19] p-4 sm:p-6 md:sticky md:top-24 md:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3A8C1]">
                {t.atelier.livePreviewLabel}
              </span>

              <div className="flex items-center gap-1.5">
                {formatId === "classic" && (
                  <button
                    type="button"
                    aria-pressed={showCutaway}
                    onClick={() => setShowCutaway((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      showCutaway
                        ? "bg-[#F6E5E8] font-medium text-[#231412]"
                        : "bg-white/10 text-[#E4D5D0] hover:bg-white/18"
                    }`}
                  >
                    <Scissors className="h-3 w-3" />
                    <span>
                      {showCutaway
                        ? t.atelier.cutawayOn
                        : t.atelier.cutawayOff}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setResetSignal((n) => n + 1)}
                  aria-label={t.atelier.resetView}
                  className="inline-flex items-center gap-1 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E4D5D0] transition-colors hover:bg-white/18"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span className="hidden sm:inline">{t.atelier.resetView}</span>
                </button>
              </div>
            </div>

            <CakeSculpture3D
              recipe={recipe}
              formatId={formatId}
              showCutaway={showCutaway}
              hasZephyr={touchIds.includes("zephyr-100")}
              hasBabka={touchIds.includes("poppy-babka")}
              hasPinkBox={touchIds.includes("pink-box")}
              resetSignal={resetSignal}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div>
                <p className="font-display text-xl font-medium text-[#FBF7F4]">
                  {recipe[lang].name}
                </p>
                <p className="text-xs text-[#E4D5D0]">{recipe[lang].note}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-[#C9B5B0]">
                  {t.atelier.dragHint}
                </span>
                <span className="bg-white/12 px-3 py-1 font-mono text-[11px] text-[#F6E5E8]">
                  {format[lang].label}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.5,
              delay: 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="space-y-6 md:col-span-6"
          >
            {/* 1. Recipe — balanced 6 items (3 rows × 2 cols) */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3A8C1]">
                {t.atelier.stepRecipe}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ATELIER_RECIPES.map((r) => {
                  const active = r.id === recipeId;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRecipeId(r.id)}
                      className={`flex items-center gap-3 p-3 text-left transition-colors ${
                        active
                          ? "bg-[#F6E5E8] text-[#231412]"
                          : "bg-[#301C19] text-[#FBF7F4] hover:bg-[#3B2420]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          background: `linear-gradient(135deg, ${r.spongeHex} 0%, ${r.creamHex} 50%, ${r.glazeHex} 100%)`,
                        }}
                        className="h-6 w-6 shrink-0 rounded-full shadow-inner"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold">
                          {r[lang].name}
                        </span>
                        <span
                          className={`block font-mono text-[10px] tabular-nums ${
                            active
                              ? "font-medium text-[#6E182B]"
                              : "text-[#E4D5D0]"
                          }`}
                        >
                          {formatPrice(r.wholePrice, lang)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Format */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3A8C1]">
                {t.atelier.stepFormat}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {ATELIER_FORMATS.map((f) => {
                  const active = f.id === formatId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFormatId(f.id)}
                      className={`p-3 text-left transition-colors ${
                        active
                          ? "bg-[#F6E5E8] text-[#231412]"
                          : "bg-[#301C19] text-[#FBF7F4] hover:bg-[#3B2420]"
                      }`}
                    >
                      <span className="block text-xs font-semibold">
                        {f[lang].label}
                      </span>
                      <span
                        className={`mt-0.5 block font-mono text-[10px] ${
                          active
                            ? "font-medium text-[#6E182B]"
                            : "text-[#E4D5D0]"
                        }`}
                      >
                        {f[lang].desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Signature Bika Touches */}
            <div>
              <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3A8C1]">
                {t.atelier.stepTouches}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ATELIER_TOUCHES.map((touch) => {
                  const active = touchIds.includes(touch.id);
                  return (
                    <button
                      key={touch.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleTouch(touch.id)}
                      className={`flex items-center justify-between gap-2 p-3 text-left transition-colors ${
                        active
                          ? "bg-white/15 text-[#FBF7F4]"
                          : "bg-[#301C19] text-[#E4D5D0] hover:bg-[#3B2420]"
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center ${
                            active
                              ? "bg-[#E87EA1] text-[#231412]"
                              : "bg-white/10 text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{touch[lang].name}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-medium text-[#F3A8C1]">
                        {touch[lang].tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Inscription */}
            <div>
              <label
                htmlFor="atelier-inscription"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3A8C1]"
              >
                {t.atelier.stepInscription}
              </label>
              <input
                id="atelier-inscription"
                type="text"
                maxLength={120}
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder={t.atelier.inscriptionPlaceholder}
                className="w-full bg-[#301C19] px-4 py-3 text-sm text-[#FBF7F4] placeholder:text-[#C9B5B0]/65 focus:bg-[#3B2420] focus:outline-none"
              />
            </div>

            {/* Summary & CTA */}
            <div className="flex flex-col justify-between gap-4 bg-[#301C19] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E4D5D0]">
                  {t.atelier.estimatedLabel}
                </p>
                <p className="mt-1 font-display text-3xl font-medium tabular-nums text-[#FBF7F4]">
                  {formatPrice(pricing.total, lang)}
                </p>
                {pricing.total === null && (
                  <div className="mt-1 space-y-0.5">
                    {pricing.addonsTotal > 0 && (
                      <p className="font-mono text-[11px] font-medium text-[#F3A8C1]">
                        + {formatPrice(pricing.addonsTotal, lang)} (
                        {t.atelier.addonsExtraNote})
                      </p>
                    )}
                    <p className="text-xs text-[#E4D5D0]">
                      {t.atelier.onRequestDesc}
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleAddCustom}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 bg-[#F6E5E8] px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#231412] transition-colors hover:bg-[#E87EA1]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#6E182B]" />
                <span>
                  {justAdded ? t.atelier.addedBtn : t.atelier.addCustomBtn}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
