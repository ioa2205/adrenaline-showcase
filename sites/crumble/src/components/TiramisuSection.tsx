"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ShoppingBag } from "lucide-react";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { lineIdOf, useCart } from "@/context/CartContext";
import { TIRAMISU, TIRAMISU_SIZES, findProduct, type TiramisuFlavour, type TiramisuSize } from "@/data/catalog";
import { Reveal } from "@/components/Reveal";
import { fitTitle } from "@/lib/text";

const EASE = [0.22, 1, 0.36, 1] as const;

function LayerStack({ flavour }: { flavour: TiramisuFlavour }) {
  const { t, lang } = useLanguage();
  const heights: Record<string, number> = { top: 14, cream: 34, inner: 18, base: 26 };
  return (
    <figure className="flex items-stretch gap-4">
      <div className="relative w-28 shrink-0 overflow-hidden rounded-[0.9rem] bg-white/60 p-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)] sm:w-32">
        <div className="flex h-full flex-col gap-[3px] overflow-hidden rounded-[0.6rem]">
          {flavour.layers.map((layer, i) => (
            <motion.div
              key={`${flavour.id}-${layer.key}-${i}`}
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: (flavour.layers.length - i) * 0.07, duration: 0.55, ease: EASE }}
              className="relative"
              style={{ flexGrow: heights[layer.key], background: layer.tone }}
            >
              {layer.key === "base" && (
                <span
                  aria-hidden
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 22px)",
                  }}
                />
              )}
              {layer.key === "top" && (
                <span
                  aria-hidden
                  className="absolute inset-0 opacity-50"
                  style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.35) 1px, transparent 1.5px)", backgroundSize: "6px 6px" }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
      <figcaption className="flex flex-1 flex-col justify-between py-1">
        <span className="eyebrow mb-2 text-espresso/60">{t.tiramisu.layersTitle}</span>
        {flavour.layers.map((layer, i) => (
          <motion.span
            key={`${flavour.id}-l-${i}`}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.06, duration: 0.45, ease: EASE }}
            className="flex items-center gap-2 py-1 text-[13px] text-espresso"
          >
            <span className="h-px w-5 bg-espresso/30" />
            {layer.label[lang]}
          </motion.span>
        ))}
      </figcaption>
    </figure>
  );
}

function BrandCard({ flavour }: { flavour: TiramisuFlavour }) {
  const { lang } = useLanguage();
  return (
    <div className="grid aspect-[4/5] grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-[1.5rem]">
      <AnimatePresence mode="popLayout" initial={false}>
        {[
          { key: "tex", src: flavour.textures[0] },
          { key: "text" },
          { key: "cut", src: flavour.cut },
          { key: "tex2", src: flavour.textures[1] },
        ].map((cell, i) =>
          cell.src ? (
            <motion.div
              key={`${flavour.id}-${cell.key}`}
              className="relative overflow-hidden"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
            >
              <Image src={cell.src} alt="" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
            </motion.div>
          ) : (
            <motion.div
              key={`${flavour.id}-${cell.key}`}
              className="@container flex flex-col justify-between p-[9%]"
              style={{ background: flavour.swatch, color: flavour.ink }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">Crumble</span>
              <span
                className="font-display font-bold uppercase leading-[1.02] tracking-[-0.03em]"
                style={{ fontSize: fitTitle(flavour.name[lang], 1.6) }}
              >
                {flavour.name[lang]}
              </span>
              <span className="text-[11px] opacity-80">{flavour.pair[lang]}</span>
            </motion.div>
          ),
        )}
      </AnimatePresence>
    </div>
  );
}

function NewYearBanner() {
  const { t, lang } = useLanguage();
  const { addLine } = useCart();
  const product = findProduct("ny-tiramisu");
  if (!product) return null;
  return (
    <Reveal className="velvet mt-20 overflow-hidden rounded-[2rem] text-cream sm:mt-28">
      <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14">
        <div className="relative aspect-[640/372] overflow-hidden rounded-[1.4rem]">
          <Image
            src={product.image!}
            alt={product.name[lang]}
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="eyebrow text-cream/70">{t.tiramisu.nyEyebrow}</p>
          <h3 className="display mt-3 text-[clamp(1.8rem,5vw,3.2rem)]">{t.tiramisu.nyTitle}</h3>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/80">{t.tiramisu.nyLead}</p>
          <ul className="mt-7 flex flex-col gap-2.5">
            {product.variants.map((v) => (
              <li key={v.key} className="flex items-center justify-between gap-4 rounded-2xl bg-white/[0.08] py-2 pl-5 pr-2">
                <div className="min-w-0">
                  <div className="text-sm font-medium">{v.label[lang]}</div>
                  <div className="text-[13px] text-cream/70 tabular-nums">{formatPrice(v.price, lang)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => addLine({ kind: "product", id: product.id, variant: v.key })}
                  className="flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-cream px-4 text-[13px] font-semibold text-crimson active:scale-[0.97]"
                >
                  <Plus className="h-4 w-4" />
                  {t.tiramisu.add}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

export function TiramisuSection() {
  const { t, lang } = useLanguage();
  const { addLine, getQuantity } = useCart();
  const [activeId, setActiveId] = useState(TIRAMISU[0].id);
  const [size, setSize] = useState<TiramisuSize>("s");
  const flavour = TIRAMISU.find((f) => f.id === activeId) ?? TIRAMISU[0];
  const inCart = getQuantity(lineIdOf({ kind: "tiramisu", id: flavour.id, size }));

  return (
    <section id="tiramisu" aria-labelledby="tiramisu-title" className="relative bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-crimson">{t.tiramisu.eyebrow}</p>
            <h2 id="tiramisu-title" className="display mt-3 text-[clamp(2rem,7vw,4.6rem)] text-espresso">
              {t.tiramisu.title}
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">{t.tiramisu.lead}</p>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <div role="tablist" aria-label={t.tiramisu.flavourPick} className="flex flex-wrap gap-2">
            {TIRAMISU.map((f) => {
              const active = f.id === flavour.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="tiramisu-panel"
                  onClick={() => setActiveId(f.id)}
                  className="flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors duration-300"
                  style={active ? { background: f.swatch, color: f.ink } : { background: "rgba(42,23,18,0.06)", color: "#2A1712" }}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: active ? f.ink : f.swatch }} />
                  {f.name[lang]}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id="tiramisu-panel" role="tabpanel" className="mt-8 grid items-start gap-10 md:grid-cols-[1fr_1fr] md:gap-10 lg:gap-16">
          <Reveal>
            <BrandCard flavour={flavour} />
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-8 lg:pt-4">
            <div>
              <p className="eyebrow flex items-center gap-2 text-espresso/60">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: flavour.swatch }} />
                {flavour.pair[lang]}
              </p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${flavour.id}-${lang}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <h3 className="display mt-2 text-[clamp(1.8rem,4.6vw,3rem)] text-espresso">{flavour.name[lang]}</h3>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">{flavour.description[lang]}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <LayerStack flavour={flavour} />

            <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="S / M">
              {(Object.keys(TIRAMISU_SIZES) as TiramisuSize[]).map((s) => {
                const active = s === size;
                return (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSize(s)}
                    className={`flex items-center gap-4 rounded-2xl p-4 text-left transition-colors duration-300 ${
                      active ? "bg-espresso text-cream" : "bg-espresso/[0.06] text-espresso hover:bg-espresso/[0.09]"
                    }`}
                  >
                    <span className="font-display text-3xl font-bold leading-none">{s.toUpperCase()}</span>
                    <span className="flex flex-col">
                      <span className="text-[12px] opacity-75">
                        {TIRAMISU_SIZES[s].persons} {t.tiramisu.persons}
                      </span>
                      <span className="text-sm font-semibold tabular-nums">{formatPrice(TIRAMISU_SIZES[s].price, lang)}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => addLine({ kind: "tiramisu", id: flavour.id, size })}
              className="flex h-14 items-center justify-center gap-2 rounded-full bg-crimson text-[15px] font-semibold text-cream transition-transform active:scale-[0.98]"
            >
              <ShoppingBag className="h-4 w-4" />
              {t.tiramisu.add} · {formatPrice(TIRAMISU_SIZES[size].price, lang)}
              {inCart > 0 && (
                <span className="ml-1 grid h-6 min-w-6 place-items-center rounded-full bg-cream px-1.5 text-[11px] text-crimson tabular-nums">
                  {inCart}
                </span>
              )}
            </button>
          </Reveal>
        </div>

        <NewYearBanner />
      </div>
    </section>
  );
}
