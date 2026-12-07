"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  LayoutGrid,
  List,
  Minus,
  Plus,
  Snowflake,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  CATALOG,
  formatUZS,
  type DessertCategory,
  type DessertItem,
  type TinSize,
} from "@/data/catalog";
import { useLanguage } from "@/context/LanguageContext";
import { buildSingleLineId, useCart } from "@/context/CartContext";
import { getGsap } from "@/lib/gsap";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { HairlineDivider, SplendoroRibbonCrest } from "./CelestialMotifs";
import { MagneticButton } from "./MagneticButton";

type FilterTab = "all" | DessertCategory;
type ViewMode = "gallery" | "index";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function Collection() {
  const { lang, t } = useLanguage();
  const {
    addSingleItem,
    updateQuantity,
    getLineQuantity,
    openBag,
  } = useCart();
  const { lockScroll, unlockScroll } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const stageItems = CATALOG.slice(0, 5);
  const [mounted, setMounted] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const [hoveredIndexId, setHoveredIndexId] = useState<string>(CATALOG[0].id);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, TinSize>>({});
  const [modalItem, setModalItem] = useState<DessertItem | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!modalItem) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [modalItem, lockScroll, unlockScroll]);

  // GSAP ScrollTrigger editorial curtain unmasks for Gallery plates
  useEffect(() => {
    if (viewMode !== "gallery" || !galleryRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      const plates = gsap.utils.toArray<HTMLElement>(".gallery-plate");
      plates.forEach((plate) => {
        const media = plate.querySelector<HTMLElement>(".plate-media");
        const caption = plate.querySelector<HTMLElement>(".plate-caption");

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.25, y: 24 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: plate,
                start: "top 90%",
                once: true,
              },
            }
          );
        }

        if (caption) {
          gsap.fromTo(
            caption,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: plate,
                start: "top 90%",
                once: true,
              },
            }
          );
        }
      });
    }, galleryRef);

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [viewMode, activeTab]);

  const getSelectedSize = (item: DessertItem): TinSize => {
    const chosen = selectedSizes[item.id];
    if (chosen && item.availableSizes.includes(chosen)) return chosen;
    return item.availableSizes[0];
  };

  const setSizeFor = (itemId: string, size: TinSize) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: size }));
  };

  const nextStage = () =>
    setStageIndex((prev) => (prev + 1) % stageItems.length);
  const prevStage = () =>
    setStageIndex((prev) => (prev - 1 + stageItems.length) % stageItems.length);

  const handleStageDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45) nextStage();
    else if (info.offset.x > 45) prevStage();
  };

  const stageItem = stageItems[stageIndex] || stageItems[0];
  const stageCopy = stageItem.copy[lang];
  const stageSize = getSelectedSize(stageItem);
  const stageLineId = buildSingleLineId(stageItem.id, stageSize);
  const stageQty = getLineQuantity(stageLineId);
  const stagePrice =
    stageSize === "petite" && stageItem.prices.petite
      ? stageItem.prices.petite
      : stageItem.prices.grand;

  const filteredItems =
    activeTab === "all"
      ? CATALOG
      : CATALOG.filter((item) => item.category === activeTab);

  const activePreviewItem =
    filteredItems.find((i) => i.id === hoveredIndexId) ||
    filteredItems[0] ||
    CATALOG[0];

  const tabs: FilterTab[] = ["all", "signature", "gelato", "atelier"];

  const modalPortal =
    mounted && modalItem
      ? createPortal(
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[75] flex items-end justify-center bg-[#120E0C]/78 p-0 backdrop-blur-sm sm:items-center sm:p-6"
              onClick={() => setModalItem(null)}
            >
              <motion.div
                data-lenis-prevent
                role="dialog"
                aria-modal="true"
                aria-label={modalItem.copy[lang].name}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-[#FAF7F0] shadow-2xl sm:rounded-none"
              >
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  aria-label={t.collection.closeModal}
                  className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EFE8D9]/95 text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#F5EFE4] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="grid sm:grid-cols-12">
                  <div className="relative aspect-[4/3] sm:aspect-auto sm:col-span-5 bg-[#EFE8D9]">
                    <Image
                      src={modalItem.image}
                      alt={modalItem.copy[lang].name}
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-6 sm:col-span-7 sm:p-8 space-y-5">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#9E7B3B]">
                        {modalItem.copy[lang].subtitle}
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-normal text-[#1C1917]">
                        {modalItem.copy[lang].name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#665E56]">
                        {modalItem.copy[lang].description}
                      </p>
                    </div>

                    <div className="border-t border-[#C5A059]/20 pt-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1917]">
                        {t.collection.layersHeading}
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {modalItem.copy[lang].layers.map((layer, idx) => (
                          <li
                            key={layer}
                            className="flex items-start gap-2.5 text-sm text-[#665E56]"
                          >
                            <span className="mt-0.5 price-figure text-[10px] text-[#9E7B3B]">
                              0{idx + 1}
                            </span>
                            <span>{layer}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-3 gap-3 border-t border-[#C5A059]/20 pt-4">
                      {(["intensity", "sweetness", "richness"] as const).map(
                        (key) => {
                          const val = modalItem.profile[key];
                          return (
                            <div key={key}>
                              <p className="text-[10px] uppercase tracking-[0.14em] text-[#665E56]">
                                {t.collection.profileLabels[key]}
                              </p>
                              <div className="mt-1.5 flex gap-1">
                                {[1, 2, 3, 4, 5].map((dot) => (
                                  <span
                                    key={dot}
                                    className={`h-1 flex-1 ${
                                      dot <= val
                                        ? "bg-[#C5A059]"
                                        : "bg-[#C5A059]/20"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>

                    <div className="bg-[#EFE8D9]/75 p-4 text-xs text-[#665E56] space-y-1">
                      <p className="font-medium text-[#1C1917]">
                        {modalItem.temperature === "frozen"
                          ? t.collection.storageFrozen
                          : t.collection.storageChilled}
                      </p>
                      <p>{modalItem.copy[lang].pairingNote}</p>
                    </div>

                    {/* Modal Live Size + Working Stepper / Add */}
                    {(() => {
                      const mSize = getSelectedSize(modalItem);
                      const mLineId = buildSingleLineId(modalItem.id, mSize);
                      const mQty = getLineQuantity(mLineId);
                      return (
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="inline-flex rounded-full bg-[#EFE8D9] p-0.5">
                            {modalItem.availableSizes.map((sz) => {
                              const active = mSize === sz;
                              return (
                                <button
                                  key={sz}
                                  type="button"
                                  onClick={() => setSizeFor(modalItem.id, sz)}
                                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] price-figure transition-all cursor-pointer ${
                                    active
                                      ? "bg-[#1C1917] text-[#F5EFE4] shadow-xs"
                                      : "text-[#665E56]"
                                  }`}
                                >
                                  {t.collection.sizes[sz].name} ·{" "}
                                  {formatUZS(
                                    sz === "petite" && modalItem.prices.petite
                                      ? modalItem.prices.petite
                                      : modalItem.prices.grand
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {mQty > 0 ? (
                            <div className="inline-flex items-center overflow-hidden rounded-full bg-[#1C1917] text-[#F5EFE4]">
                              <button
                                type="button"
                                onClick={() => updateQuantity(mLineId, -1)}
                                aria-label={t.ui.removeFromOrder}
                                className="inline-flex h-10 w-10 items-center justify-center text-[#D6B572] hover:bg-[#FAF7F0]/10 cursor-pointer"
                              >
                                {mQty === 1 ? (
                                  <Trash2 className="h-3.5 w-3.5" />
                                ) : (
                                  <Minus className="h-3.5 w-3.5" />
                                )}
                              </button>
                              <span className="px-2 text-xs price-figure">
                                {mQty} {t.ui.inBagShort}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(mLineId, 1)}
                                aria-label="+1"
                                className="inline-flex h-10 w-10 items-center justify-center text-[#D6B572] hover:bg-[#FAF7F0]/10 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addSingleItem(modalItem, mSize)}
                              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1C1917] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5EFE4] hover:bg-[#120E0C] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5 text-[#D6B572]" />
                              <span>{t.collection.addToBag}</span>
                            </button>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="bg-[#F5EFE4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9E7B3B]">
            {t.collection.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-normal text-[#1C1917] sm:text-5xl lg:text-6xl">
            {t.collection.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#665E56] sm:text-base">
            {t.collection.subtitle}
          </p>
        </motion.div>

        <HairlineDivider className="mx-auto my-12 max-w-md" />

        {/* Interactive Touch-Swipeable Chromatic Flavor Stage */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={handleStageDragEnd}
          style={{ backgroundColor: stageItem.moodBg }}
          className="paper-grain relative mb-20 overflow-hidden text-[#F5EFE4] shadow-[0_36px_90px_-28px_rgba(18,14,12,0.45)] transition-colors duration-700 touch-pan-y"
        >
          <div className="relative z-10 grid lg:grid-cols-12">
            {/* Curtain-Transition Image Stage */}
            <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[520px] lg:col-span-6 overflow-hidden bg-[#161210]">
              <button
                type="button"
                data-cursor="view"
                onClick={() => setModalItem(stageItem)}
                className="group absolute inset-0 h-full w-full cursor-pointer text-left"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stageItem.id}
                    initial={{
                      clipPath: "inset(0 0 100% 0)",
                      scale: 1.08,
                    }}
                    animate={{
                      clipPath: "inset(0 0 0% 0)",
                      scale: 1,
                    }}
                    exit={{
                      clipPath: "inset(100% 0 0 0)",
                      scale: 1.03,
                    }}
                    transition={{ duration: 0.62, ease: LUXURY_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={stageItem.image}
                      alt={stageCopy.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C]/65 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </button>

              {stageItem.badgeKey && (
                <span className="pointer-events-none absolute left-5 top-5 z-10 bg-[#120E0C]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#D6B572] backdrop-blur-sm">
                  {t.collection.badges[stageItem.badgeKey]}
                </span>
              )}

              {/* Mobile & Desktop Prev/Next Arrows Overlay */}
              <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE4]/85">
                  0{stageIndex + 1} / 0{stageItems.length} ·{" "}
                  <span className="sm:hidden">{t.ui.swipeHint}</span>
                  <span className="hidden sm:inline">
                    {t.collection.tastingNotesBtn}
                  </span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevStage}
                    aria-label="Previous flavor"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#120E0C]/80 text-[#F5EFE4] ring-1 ring-[#D6B572]/35 backdrop-blur-sm transition-colors hover:bg-[#D6B572] hover:text-[#120E0C] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextStage}
                    aria-label="Next flavor"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#120E0C]/80 text-[#F5EFE4] ring-1 ring-[#D6B572]/35 backdrop-blur-sm transition-colors hover:bg-[#D6B572] hover:text-[#120E0C] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Tasting Selector & Live Bag Control */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5EFE4]/15 pb-4">
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#D6B572]">
                    {t.ui.stageEyebrow}
                  </p>

                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    role="tablist"
                    aria-label={t.ui.stageSwitchHint}
                  >
                    {stageItems.map((item, idx) => {
                      const active = idx === stageIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setStageIndex(idx)}
                          className={`min-h-[32px] rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-all cursor-pointer ${
                            active
                              ? "bg-[#D6B572] text-[#120E0C] font-semibold"
                              : "bg-[#F5EFE4]/10 text-[#F5EFE4]/70 hover:bg-[#F5EFE4]/20 hover:text-[#F5EFE4]"
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Progress Bar Indicator across 5 Signature Flavors */}
                <div className="mt-3 h-[2px] w-full bg-[#F5EFE4]/10 overflow-hidden">
                  <motion.div
                    className="h-full bg-[#D6B572]"
                    animate={{
                      width: `${((stageIndex + 1) / stageItems.length) * 100}%`,
                    }}
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  />
                </div>

                <div className="mt-3 hidden sm:flex flex-wrap gap-x-5 gap-y-1">
                  {stageItems.map((item, idx) => {
                    const active = idx === stageIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setStageIndex(idx)}
                        className={`text-xs transition-colors cursor-pointer ${
                          active
                            ? "text-[#D6B572] underline underline-offset-4"
                            : "text-[#F5EFE4]/50 hover:text-[#F5EFE4]/85"
                        }`}
                      >
                        {item.copy[lang].name}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={stageItem.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="mt-5 sm:mt-6"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D6B572]">
                      {stageCopy.subtitle}
                    </p>
                    <h3 className="mt-2 font-editorial text-4xl font-normal text-[#F5EFE4] sm:text-5xl">
                      {stageCopy.name}
                    </h3>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#F5EFE4]/78 sm:text-base">
                      {stageCopy.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {stageCopy.layers.map((layer) => (
                        <span
                          key={layer}
                          className="bg-[#F5EFE4]/10 px-3 py-1.5 text-xs text-[#F5EFE4]/88"
                        >
                          {layer}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-7 space-y-4 border-t border-[#F5EFE4]/15 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex rounded-full bg-[#F5EFE4]/10 p-1">
                    {stageItem.availableSizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSizeFor(stageItem.id, sz)}
                        className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-all cursor-pointer ${
                          stageSize === sz
                            ? "bg-[#D6B572] text-[#120E0C] font-semibold"
                            : "text-[#F5EFE4]/75 hover:text-[#F5EFE4]"
                        }`}
                      >
                        {t.collection.sizes[sz].name}
                      </button>
                    ))}
                  </div>

                  <span className="price-figure text-lg text-[#D6B572]">
                    {formatUZS(stagePrice)}
                  </span>
                </div>

                {/* Live Working Add OR Remove/Quantity Stepper */}
                <div className="flex flex-wrap items-center gap-3">
                  {stageQty > 0 ? (
                    <div className="flex flex-1 min-w-[210px] items-center justify-between overflow-hidden rounded-full bg-[#FAF7F0] text-[#120E0C]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(stageLineId, -1)}
                        aria-label={t.ui.removeFromOrder}
                        className="inline-flex h-12 w-12 items-center justify-center text-[#9E7B3B] transition-colors hover:bg-[#EFE8D9] cursor-pointer"
                      >
                        {stageQty === 1 ? (
                          <Trash2 className="h-4 w-4" />
                        ) : (
                          <Minus className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={openBag}
                        className="flex-1 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#120E0C] cursor-pointer"
                      >
                        <span className="price-figure">{stageQty}</span>{" "}
                        {t.ui.inBagShort}
                      </button>

                      <button
                        type="button"
                        onClick={() => updateQuantity(stageLineId, 1)}
                        aria-label="+1"
                        className="inline-flex h-12 w-12 items-center justify-center text-[#120E0C] transition-colors hover:bg-[#EFE8D9] cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <MagneticButton className="flex-1 min-w-[200px]">
                      <button
                        type="button"
                        onClick={() => addSingleItem(stageItem, stageSize)}
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D6B572] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#120E0C] transition-all hover:bg-[#FAF7F0] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{t.collection.addToBag}</span>
                      </button>
                    </MagneticButton>
                  )}

                  <button
                    type="button"
                    onClick={() => setModalItem(stageItem)}
                    className="min-h-[48px] rounded-full border border-[#F5EFE4]/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5EFE4] transition-colors hover:border-[#D6B572] hover:text-[#D6B572] cursor-pointer"
                  >
                    {t.collection.tastingNotesBtn}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter Tabs + Gallery / Index View Toggle */}
        <div className="mb-12 flex flex-col gap-5 border-b border-[#C5A059]/22 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#665E56]">
              {t.collection.allHeading}
            </p>
            <div className="flex flex-wrap gap-4 sm:gap-7">
              {tabs.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative pb-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                      active
                        ? "text-[#1C1917]"
                        : "text-[#665E56] hover:text-[#1C1917]"
                    }`}
                  >
                    {t.collection.categories[tab]}
                    {active && (
                      <motion.span
                        layoutId="collectionTabUnderline"
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#9E7B3B]"
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="inline-flex self-start rounded-full bg-[#EFE8D9] p-1 lg:self-end">
            <button
              type="button"
              onClick={() => setViewMode("gallery")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.15em] transition-all cursor-pointer ${
                viewMode === "gallery"
                  ? "bg-[#1C1917] text-[#F5EFE4] shadow-xs"
                  : "text-[#665E56] hover:text-[#1C1917]"
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              <span>{t.ui.galleryView}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.15em] transition-all cursor-pointer ${
                viewMode === "index"
                  ? "bg-[#1C1917] text-[#F5EFE4] shadow-xs"
                  : "text-[#665E56] hover:text-[#1C1917]"
              }`}
            >
              <List className="h-3 w-3" />
              <span>{t.ui.indexView}</span>
            </button>
          </div>
        </div>

        {/* View A: Borderless Asymmetric GSAP Curtain Art-Gallery Grid */}
        {viewMode === "gallery" ? (
          <div
            ref={galleryRef}
            className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16"
          >
            {filteredItems.map((item, idx) => {
              const copy = item.copy[lang];
              const size = getSelectedSize(item);
              const lineId = buildSingleLineId(item.id, size);
              const qtyInBag = getLineQuantity(lineId);
              const price =
                size === "petite" && item.prices.petite
                  ? item.prices.petite
                  : item.prices.grand;
              const onlyGrand = item.availableSizes.length === 1;
              const isArched = idx % 3 === 1;

              return (
                <article
                  key={item.id}
                  className={`gallery-plate group flex flex-col justify-between ${
                    isArched ? "lg:mt-14" : ""
                  }`}
                >
                  <div>
                    <div
                      data-cursor="view"
                      onClick={() => setModalItem(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setModalItem(item);
                        }
                      }}
                      className={`plate-media relative aspect-[3/4] w-full overflow-hidden bg-[#ECE4D3] cursor-pointer ${
                        isArched
                          ? "rounded-t-[999px] rounded-b-[4px]"
                          : "rounded-[2px]"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={copy.name}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />

                      {(item.temperature === "frozen" || item.badgeKey) && (
                        <div
                          className={`absolute ${
                            isArched
                              ? "left-1/2 top-6 -translate-x-1/2"
                              : "left-4 top-4"
                          }`}
                        >
                          {item.temperature === "frozen" ? (
                            <span className="inline-flex items-center gap-1.5 bg-[#120E0C]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5EFE4] backdrop-blur-sm">
                              <Snowflake className="h-3 w-3 text-[#D6B572]" />
                              <span>{t.collection.badges.cold}</span>
                            </span>
                          ) : (
                            item.badgeKey && (
                              <span className="inline-flex items-center gap-1 bg-[#FAF7F0]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#9E7B3B] backdrop-blur-sm">
                                <span>{t.collection.badges[item.badgeKey]}</span>
                              </span>
                            )
                          )}
                        </div>
                      )}
                    </div>

                    {/* Boxless Editorial Caption */}
                    <div className="plate-caption pt-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-2.5">
                          <span className="price-figure text-[11px] text-[#9E7B3B]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h3 className="font-editorial text-2xl sm:text-[26px] font-normal text-[#1C1917]">
                            {copy.name}
                          </h3>
                        </div>

                        <span className="shrink-0 whitespace-nowrap price-figure text-sm text-[#1C1917]">
                          {formatUZS(price)}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#9E7B3B]">{copy.subtitle}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#665E56]">
                        {copy.description}
                      </p>
                    </div>
                  </div>

                  {/* Minimal Hairline Controls + Working Live Remove/Quantity Stepper */}
                  <div className="mt-5 space-y-3 border-t border-[#C5A059]/22 pt-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {onlyGrand ? (
                        <div>
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#665E56]">
                            {t.collection.grandOnlyNote}
                          </span>
                          {item.confirmAvailability && (
                            <p className="text-[11px] text-[#9E7B3B]">
                              · {t.collection.confirmAvailabilityNote}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="inline-flex rounded-full bg-[#EFE8D9] p-0.5">
                          {item.availableSizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => setSizeFor(item.id, sz)}
                              className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition-all cursor-pointer ${
                                size === sz
                                  ? "bg-[#1C1917] text-[#F5EFE4] shadow-xs"
                                  : "text-[#665E56] hover:text-[#1C1917]"
                              }`}
                            >
                              {t.collection.sizes[sz].name}
                            </button>
                          ))}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setModalItem(item)}
                        className="text-[10.5px] uppercase tracking-[0.14em] text-[#9E7B3B] underline-offset-4 hover:underline cursor-pointer"
                      >
                        {t.collection.tastingNotesBtn}
                      </button>
                    </div>

                    {qtyInBag > 0 ? (
                      <div className="flex min-h-[44px] w-full items-center justify-between overflow-hidden rounded-full bg-[#262D1F] text-[#F5EFE4]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(lineId, -1)}
                          aria-label={t.ui.removeFromOrder}
                          className="inline-flex h-11 w-12 items-center justify-center text-[#D6B572] transition-colors hover:bg-[#F5EFE4]/10 cursor-pointer"
                        >
                          {qtyInBag === 1 ? (
                            <Trash2 className="h-4 w-4" />
                          ) : (
                            <Minus className="h-4 w-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={openBag}
                          className="flex-1 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5EFE4] cursor-pointer"
                        >
                          <span className="price-figure text-[#D6B572]">
                            {qtyInBag}
                          </span>{" "}
                          {t.ui.inBagShort}
                        </button>

                        <button
                          type="button"
                          onClick={() => updateQuantity(lineId, 1)}
                          aria-label="+1"
                          className="inline-flex h-11 w-12 items-center justify-center text-[#D6B572] transition-colors hover:bg-[#F5EFE4]/10 cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addSingleItem(item, size)}
                        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5EFE4] transition-all hover:bg-[#120E0C] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5 text-[#D6B572]" />
                        <span>{t.collection.addToBag}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}

            {/* 12th Balancing Architectural Deep-Olive Roman Arch Invitation */}
            {activeTab === "all" && (
              <a
                href="#gift-sets"
                className="gallery-plate paper-grain relative group flex flex-col items-center justify-between rounded-t-[999px] rounded-b-[4px] bg-[#262D1F] px-8 pb-9 pt-16 text-center text-[#F5EFE4] shadow-[0_28px_64px_-20px_rgba(38,45,31,0.4)]"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <SplendoroRibbonCrest light showMotto className="w-44" />
                  <p className="mt-7 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#D6B572]">
                    <Sparkles className="h-3 w-3" />
                    <span>{t.trio.eyebrow}</span>
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl font-normal text-[#F5EFE4]">
                    {t.trio.presetTrioName}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5EFE4]/75">
                    {t.trio.presetTrioDesc}
                  </p>
                </div>

                <div className="relative z-10 mt-8 w-full space-y-3.5 border-t border-[#D6B572]/25 pt-5">
                  <p className="price-figure text-base text-[#D6B572]">
                    {formatUZS(1_500_000)}
                  </p>
                  <span className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#D6B572] py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#120E0C] transition-colors group-hover:bg-[#FAF7F0]">
                    <Gift className="h-3.5 w-3.5" />
                    <span>{t.hero.ctaSecondary}</span>
                  </span>
                </div>
              </a>
            )}
          </div>
        ) : (
          /* View B: Awwwards Hover-Preview Horizontal Hairline Editorial Index */
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8 divide-y divide-[#C5A059]/22 border-y border-[#C5A059]/22">
              {filteredItems.map((item, idx) => {
                const copy = item.copy[lang];
                const size = getSelectedSize(item);
                const lineId = buildSingleLineId(item.id, size);
                const qtyInBag = getLineQuantity(lineId);
                const price =
                  size === "petite" && item.prices.petite
                    ? item.prices.petite
                    : item.prices.grand;
                const isActive = activePreviewItem.id === item.id;

                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredIndexId(item.id)}
                    onFocus={() => setHoveredIndexId(item.id)}
                    className={`flex flex-wrap items-center justify-between gap-4 py-5 transition-colors ${
                      isActive ? "bg-[#EFE8D9]/45 px-3 -mx-3" : ""
                    }`}
                  >
                    <div className="min-w-[200px] flex-1">
                      <button
                        type="button"
                        onClick={() => setModalItem(item)}
                        className="flex items-baseline gap-3 text-left cursor-pointer group"
                      >
                        <span className="price-figure text-xs text-[#9E7B3B]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-editorial text-2xl sm:text-3xl text-[#1C1917] transition-colors group-hover:text-[#9E7B3B]">
                          {copy.name}
                        </span>
                      </button>
                      <p className="mt-1 pl-7 text-xs text-[#665E56]">
                        {copy.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pl-7 sm:pl-0">
                      {item.availableSizes.length > 1 ? (
                        <div className="inline-flex rounded-full bg-[#EFE8D9] p-0.5">
                          {item.availableSizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => setSizeFor(item.id, sz)}
                              className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] transition-all cursor-pointer ${
                                size === sz
                                  ? "bg-[#1C1917] text-[#F5EFE4]"
                                  : "text-[#665E56]"
                              }`}
                            >
                              {t.collection.sizes[sz].name}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[10.5px] uppercase tracking-[0.14em] text-[#9E7B3B]">
                          {t.collection.grandOnlyNote}
                        </span>
                      )}

                      <span className="price-figure text-sm text-[#1C1917] min-w-[106px] text-right">
                        {formatUZS(price)}
                      </span>

                      {qtyInBag > 0 ? (
                        <div className="inline-flex items-center rounded-full bg-[#262D1F] text-[#F5EFE4]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(lineId, -1)}
                            aria-label={t.ui.removeFromOrder}
                            className="inline-flex h-9 w-8 items-center justify-center text-[#D6B572] cursor-pointer"
                          >
                            {qtyInBag === 1 ? (
                              <Trash2 className="h-3.5 w-3.5" />
                            ) : (
                              <Minus className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <span className="px-1.5 text-xs price-figure">
                            {qtyInBag}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(lineId, 1)}
                            aria-label="+1"
                            className="inline-flex h-9 w-8 items-center justify-center text-[#D6B572] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addSingleItem(item, size)}
                          aria-label={t.collection.addToBag}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1917] text-[#F5EFE4] transition-colors hover:bg-[#9E7B3B] cursor-pointer"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sticky Roman Arch Macro Preview Frame */}
            <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreviewItem.id}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => setModalItem(activePreviewItem)}
                    className="relative block aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-[4px] bg-[#ECE4D3] shadow-[0_24px_60px_-20px_rgba(28,25,23,0.22)] cursor-pointer text-left"
                  >
                    <Image
                      src={activePreviewItem.image}
                      alt={activePreviewItem.copy[lang].name}
                      fill
                      sizes="360px"
                      className="object-cover"
                    />
                  </button>
                  <div className="text-center px-3">
                    <p className="font-editorial text-2xl text-[#1C1917]">
                      {activePreviewItem.copy[lang].name}
                    </p>
                    <p className="mt-1 text-xs text-[#665E56]">
                      {activePreviewItem.copy[lang].layers
                        .slice(0, 2)
                        .join(" · ")}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {modalPortal}
    </section>
  );
}
