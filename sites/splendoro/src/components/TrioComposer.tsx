"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gift,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { CATALOG, formatUZS, type TinSize } from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { buildSetLineId, useCart } from "@/context/CartContext";
import { getGsap } from "@/lib/gsap";
import { CelestialSeal, SplendoroRibbonCrest } from "./CelestialMotifs";
import { MagneticButton } from "./MagneticButton";

type SetMode = "trio" | "duo";

const PRESET_CONFIG: Record<
  SetMode,
  {
    slots: number;
    size: TinSize;
    price: number;
    defaultFlavors: string[];
    title: { ru: string; uz: string; en: string };
  }
> = {
  trio: {
    slots: 3,
    size: "petite",
    price: 1_500_000,
    defaultFlavors: ["paris-dark", "dubai-sunrise", "cafe-lyon"],
    title: {
      ru: "Дегустационное трио (3 × Petite)",
      uz: "Degustatsiya triosi (3 × Petite)",
      en: "Tasting Trio (3 × Petite)",
    },
  },
  duo: {
    slots: 2,
    size: "grand",
    price: 2_000_000,
    defaultFlavors: ["paris-dark", "dubai-sunrise"],
    title: {
      ru: "Праздничный дуэт (2 × Grand)",
      uz: "Bayram dueti (2 × Grand)",
      en: "Grand Celebration Duo (2 × Grand)",
    },
  },
};

export function TrioComposer() {
  const { lang, t } = useLanguage();
  const {
    addCuratedSet,
    updateQuantity,
    getLineQuantity,
    openBag,
  } = useCart();

  const sectionRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<SetMode>("trio");
  const [selectedIds, setSelectedIds] = useState<string[]>(
    PRESET_CONFIG.trio.defaultFlavors
  );
  const [cardNote, setCardNote] = useState("");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".trio-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const cfg = PRESET_CONFIG[mode];
  const eligibleFlavors = CATALOG.filter((item) =>
    item.availableSizes.includes(cfg.size)
  );

  const switchMode = (nextMode: SetMode) => {
    setMode(nextMode);
    const nextCfg = PRESET_CONFIG[nextMode];
    const nextEligible = CATALOG.filter((i) =>
      i.availableSizes.includes(nextCfg.size)
    ).map((i) => i.id);

    setSelectedIds((prev) => {
      const kept = prev.filter((id) => nextEligible.includes(id));
      if (kept.length >= nextCfg.slots) return kept.slice(0, nextCfg.slots);
      const merged = [...kept];
      for (const fallback of nextCfg.defaultFlavors) {
        if (merged.length >= nextCfg.slots) break;
        if (!merged.includes(fallback) && nextEligible.includes(fallback)) {
          merged.push(fallback);
        }
      }
      return merged;
    });
  };

  const addFlavorToSlot = (flavorId: string) => {
    if (selectedIds.length >= cfg.slots) {
      setSelectedIds((prev) => [...prev.slice(1), flavorId]);
      return;
    }
    setSelectedIds((prev) => [...prev, flavorId]);
  };

  const removeSlotAt = (index: number) => {
    setSelectedIds((prev) => prev.filter((_, i) => i !== index));
  };

  const isComplete = selectedIds.length === cfg.slots;
  const currentSetLineId = buildSetLineId(cfg.size, selectedIds, cardNote);
  const setQtyInBag = isComplete ? getLineQuantity(currentSetLineId) : 0;

  const handleAddSet = () => {
    if (!isComplete) return;
    addCuratedSet({
      size: cfg.size,
      flavorIds: selectedIds,
      title: cfg.title,
      unitPrice: cfg.price,
      giftNote: cardNote,
    });
  };

  return (
    <section
      id="gift-sets"
      ref={sectionRef}
      className="paper-grain relative overflow-hidden bg-[#262D1F] py-20 text-[#F5EFE4] sm:py-28"
    >
      {/* Ambient celestial watermark */}
      <div className="pointer-events-none absolute -right-24 top-12 opacity-12">
        <CelestialSeal light className="h-80 w-80 animate-celestial-slow" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Pitch & Preset Selectors */}
          <div className="trio-reveal lg:col-span-5 space-y-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D6B572]">
              {t.trio.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl font-normal text-[#F5EFE4] sm:text-5xl">
              {t.trio.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#F5EFE4]/78 sm:text-base">
              {t.trio.subtitle}
            </p>

            <blockquote className="border-l-2 border-[#B86E3E] pl-4 font-editorial text-xl italic text-[#F5EFE4]/92">
              {t.trio.insightQuote}
            </blockquote>

            <div className="space-y-3 pt-2">
              {(["trio", "duo"] as const).map((presetKey) => {
                const active = mode === presetKey;
                const label =
                  presetKey === "trio"
                    ? t.trio.presetTrioName
                    : t.trio.presetDuoName;
                const desc =
                  presetKey === "trio"
                    ? t.trio.presetTrioDesc
                    : t.trio.presetDuoDesc;
                return (
                  <button
                    key={presetKey}
                    type="button"
                    onClick={() => switchMode(presetKey)}
                    className={`w-full p-5 text-left transition-all cursor-pointer ${
                      active
                        ? "bg-[#FAF7F0] text-[#1C1917] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)]"
                        : "bg-[#1D2318]/80 text-[#F5EFE4] hover:bg-[#1D2318]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-editorial text-xl font-medium">
                        {label}
                      </span>
                      <span
                        className={`price-figure text-xs shrink-0 ${
                          active ? "text-[#1C1917]" : "text-[#D6B572]"
                        }`}
                      >
                        {formatUZS(PRESET_CONFIG[presetKey].price)}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs ${
                        active ? "text-[#665E56]" : "text-[#F5EFE4]/68"
                      }`}
                    >
                      {desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Elevated Warm Parchment Presentation Tray */}
          <div className="trio-reveal bg-[#FAF7F0] p-6 sm:p-9 text-[#1C1917] lg:col-span-7 space-y-7 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.48)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/22 pb-4">
              <div className="flex items-center gap-2.5">
                <Gift className="h-4 w-4 text-[#9E7B3B]" />
                <h3 className="font-editorial text-2xl text-[#1C1917]">
                  {t.trio.trayTitle}
                </h3>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <span className="text-[#665E56] price-figure">
                  {t.trio.selectedCount}:{" "}
                  <strong className="text-[#1C1917]">
                    {selectedIds.length} / {cfg.slots}
                  </strong>
                </span>
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#9E7B3B] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{t.trio.clearSlots}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Sculpted Tonal Wells with Tactile Spring Pop-In */}
            <div
              className={`grid gap-4 ${
                cfg.slots === 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2"
              }`}
            >
              {Array.from({ length: cfg.slots }).map((_, slotIdx) => {
                const flavorId = selectedIds[slotIdx];
                const dessert = flavorId
                  ? CATALOG.find((d) => d.id === flavorId)
                  : undefined;

                if (!dessert) {
                  return (
                    <div
                      key={`empty-${slotIdx}`}
                      className="flex min-h-[154px] flex-col items-center justify-center bg-[#EFE8D9]/75 p-4 text-center"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF7F0] price-figure text-xs text-[#9E7B3B]">
                        0{slotIdx + 1}
                      </span>
                      <span className="mt-2.5 text-xs text-[#665E56]">
                        {t.trio.emptySlot}
                      </span>
                    </div>
                  );
                }

                return (
                  <AnimatePresence key={`slot-${slotIdx}`} mode="wait">
                    <motion.div
                      key={`${slotIdx}-${dessert.id}`}
                      initial={{ opacity: 0, scale: 0.85, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 26,
                      }}
                      className="relative flex items-center gap-3.5 bg-[#F2ECE0] p-4 sm:flex-col sm:text-center"
                    >
                      <button
                        type="button"
                        onClick={() => removeSlotAt(slotIdx)}
                        aria-label={t.collection.closeModal}
                        className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF7F0] text-[#665E56] shadow-xs transition-colors hover:text-[#1C1917] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full shadow-sm sm:h-20 sm:w-20">
                        <Image
                          src={dessert.image}
                          alt={dessert.copy[lang].name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-editorial text-lg font-medium text-[#1C1917]">
                          {dessert.copy[lang].name}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[#9E7B3B]">
                          {t.collection.sizes[cfg.size].name}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                );
              })}
            </div>

            {/* Flavor Picker Pills */}
            <div>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]">
                {t.trio.pickFlavorsHint}
              </p>
              <div className="flex flex-wrap gap-2">
                {eligibleFlavors.map((item) => {
                  const countInTray = selectedIds.filter(
                    (id) => id === item.id
                  ).length;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => addFlavorToSlot(item.id)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all cursor-pointer ${
                        countInTray > 0
                          ? "bg-[#262D1F] text-[#F5EFE4]"
                          : "bg-[#EFE8D9]/85 text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF7F0]"
                      }`}
                    >
                      <Plus
                        className={`h-3 w-3 ${
                          countInTray > 0 ? "text-[#D6B572]" : "text-[#9E7B3B]"
                        }`}
                      />
                      <span>{item.copy[lang].name}</span>
                      {countInTray > 0 && (
                        <span className="ml-0.5 rounded-full bg-[#D6B572] px-1.5 py-0.2 text-[10px] font-semibold text-[#120E0C] price-figure">
                          ×{countInTray}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Greeting Presets & Live Boutique Card Preview */}
            <div className="grid gap-6 border-t border-[#C5A059]/20 pt-5 md:grid-cols-12 md:items-center">
              <div className="space-y-3 md:col-span-7">
                <label
                  htmlFor="trio-card-note"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#665E56]"
                >
                  {t.trio.cardNoteLabel}
                </label>

                <div className="flex flex-wrap gap-1.5">
                  {t.trio.occasionPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCardNote(preset)}
                      className="rounded-full bg-[#EFE8D9]/80 px-3 py-1 text-[11px] text-[#665E56] transition-colors hover:bg-[#EAE1CF] hover:text-[#1C1917] cursor-pointer"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>

                <input
                  id="trio-card-note"
                  type="text"
                  value={cardNote}
                  onChange={(e) => setCardNote(e.target.value)}
                  placeholder={t.trio.cardNotePlaceholder}
                  className="w-full border-b border-[#C5A059]/45 bg-transparent py-2 text-sm text-[#1C1917] placeholder:text-[#665E56]/55 focus:border-[#1C1917] focus:outline-none"
                />
              </div>

              <div className="bg-[#F5EFE4] p-4 text-center shadow-[0_12px_30px_-10px_rgba(28,25,23,0.1)] md:col-span-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#9E7B3B]">
                  {t.trio.cardPreviewLabel}
                </p>
                <div className="mt-2 flex justify-center">
                  <SplendoroRibbonCrest className="w-32" />
                </div>
                <p className="mt-2 min-h-[2.4rem] font-editorial italic text-sm leading-snug text-[#1C1917]">
                  {cardNote.trim() || t.trio.cardDefaultWish}
                </p>
                <p className="mt-1 font-signature text-lg text-[#9E7B3B]">
                  With love from Gulshoda Gulyamova
                </p>
              </div>
            </div>

            {/* Live Add Set OR Working Remove/Quantity Stepper */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C5A059]/20 pt-5">
              <div>
                <p className="price-figure text-xl text-[#1C1917]">
                  {formatUZS(cfg.price)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {setQtyInBag > 0 ? (
                  <>
                    <div className="inline-flex min-h-[44px] items-center overflow-hidden rounded-full bg-[#262D1F] text-[#F5EFE4]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(currentSetLineId, -1)}
                        aria-label={t.ui.removeFromOrder}
                        className="inline-flex h-11 w-11 items-center justify-center text-[#D6B572] hover:bg-[#F5EFE4]/10 cursor-pointer"
                      >
                        {setQtyInBag === 1 ? (
                          <Trash2 className="h-4 w-4" />
                        ) : (
                          <Minus className="h-4 w-4" />
                        )}
                      </button>
                      <span className="px-3 text-xs font-medium uppercase tracking-[0.14em]">
                        <span className="price-figure text-[#D6B572]">
                          {setQtyInBag}
                        </span>{" "}
                        {t.ui.inBagShort}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(currentSetLineId, 1)}
                        aria-label="+1"
                        className="inline-flex h-11 w-11 items-center justify-center text-[#D6B572] hover:bg-[#F5EFE4]/10 cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={openBag}
                      className="min-h-[44px] rounded-full bg-[#EFE8D9] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1C1917] hover:bg-[#EAE1CF] cursor-pointer"
                    >
                      {t.trio.viewBagBtn}
                    </button>
                  </>
                ) : (
                  <MagneticButton>
                    <button
                      type="button"
                      disabled={!isComplete}
                      onClick={handleAddSet}
                      className={`inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-all ${
                        !isComplete
                          ? "bg-[#1C1917]/15 text-[#665E56] cursor-not-allowed"
                          : "bg-[#1C1917] text-[#F5EFE4] hover:bg-[#120E0C] cursor-pointer"
                      }`}
                    >
                      <ShoppingBag className="h-4 w-4 text-[#D6B572]" />
                      <span>{t.trio.addSetBtn}</span>
                    </button>
                  </MagneticButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
