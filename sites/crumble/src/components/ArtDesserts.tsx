"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Hand, Plus, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { ART_DESSERTS, ART_MORE_FLAVOURS, type ArtDessert } from "@/data/catalog";
import { telegramOrderLink } from "@/data/brand";
import { Reveal } from "@/components/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const STATES = ["real", "art", "open"] as const;
type ArtState = (typeof STATES)[number];

function ArtCard({ art, index }: { art: ArtDessert; index: number }) {
  const { t, lang } = useLanguage();
  const { addLine } = useCart();
  const [state, setState] = useState<ArtState>("real");
  const next = () => setState((s) => STATES[(STATES.indexOf(s) + 1) % STATES.length]);
  const src = state === "real" ? art.real : state === "art" ? art.art : art.open;

  return (
    <Reveal as="article" delay={index * 0.08} className="flex flex-col">
      <button
        type="button"
        onClick={next}
        aria-label={`${art.name[lang]}: ${t.art.states[STATES.indexOf(state)]} — ${t.art.tapHint}`}
        className="group relative aspect-[16/10] overflow-hidden rounded-[1.5rem] text-left"
        style={{ background: art.swatch }}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={state}
            className="absolute inset-0"
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{ clipPath: "circle(75% at 50% 50%)" }}
            exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.3 } }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Image
              src={src}
              alt={t.art.alts[state]}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 92vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>
        <span className="absolute left-3 top-3 z-10 rounded-full bg-cherry/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream backdrop-blur-sm">
          {t.art.states[STATES.indexOf(state)]}
        </span>
        <span className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-paper/90 px-3 py-1.5 text-[11px] font-semibold text-espresso">
          <Hand className="h-3.5 w-3.5" />
          {t.art.tapHint}
        </span>
      </button>

      <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-white/[0.06] p-1" role="group" aria-label={art.name[lang]}>
        {STATES.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => setState(s)}
            aria-pressed={state === s}
            className={`h-9 rounded-full text-[12px] font-medium transition-colors duration-300 ${
              state === s ? "bg-cream text-cherry" : "text-cream/70 hover:text-cream"
            }`}
          >
            {t.art.states[i]}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center gap-3">
          <span className="h-3.5 w-3.5 rounded-full" style={{ background: art.swatch, boxShadow: "0 0 0 2px rgba(251,247,241,0.25)" }} />
          <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">{art.name[lang]}</h3>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-cream/70">
          <span className="text-cream/50">{t.art.inside}: </span>
          {art.inside[lang]}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-[13px] text-cream/60">{t.art.price}</span>
          <button
            type="button"
            onClick={() => addLine({ kind: "art", id: art.id })}
            className="flex h-10 items-center gap-1.5 rounded-full bg-white/10 px-4 text-[13px] font-semibold text-cream transition-colors hover:bg-white/15 active:scale-[0.97]"
          >
            <Plus className="h-4 w-4" />
            {t.art.add}
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export function ArtDesserts() {
  const { t, lang } = useLanguage();
  return (
    <section id="art" aria-labelledby="art-title" className="relative overflow-hidden bg-cherry py-20 text-cream sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 40% at 80% 0%, rgba(142,20,33,0.55), transparent 70%)" }}
      />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-[#F6B3BB]">{t.art.eyebrow}</p>
            <h2 id="art-title" className="display mt-3 text-[clamp(2rem,6.6vw,4.4rem)]">
              {t.art.title}
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-cream/70">{t.art.lead}</p>
            <a
              href={telegramOrderLink(t.art.requestText)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-13 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-crimson transition-transform active:scale-[0.97]"
            >
              <Send className="h-4 w-4" />
              {t.art.requestMenu} · «{t.art.requestText}»
            </a>
          </Reveal>
          <Reveal delay={0.1} className="relative hidden aspect-[4/5] max-h-[520px] justify-self-end overflow-hidden rounded-[2rem] lg:block lg:w-full lg:max-w-[420px]">
            <Image src="/images/art/flatlay.webp" alt={t.art.alts.art} fill sizes="420px" className="object-cover" />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-8 lg:mt-20 lg:grid-cols-3">
          {ART_DESSERTS.map((a, i) => (
            <ArtCard key={a.id} art={a} index={i} />
          ))}
          {/* two-column layouts would leave the 4th cell empty: fill it with the flat-lay */}
          <Reveal className="relative hidden min-h-[320px] overflow-hidden rounded-[1.5rem] sm:block lg:hidden">
            <Image src="/images/art/flatlay.webp" alt={t.art.alts.art} fill sizes="50vw" className="object-cover" />
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <p className="eyebrow text-cream/60">{t.art.moreTitle}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ART_MORE_FLAVOURS[lang].map((f) => (
              <li key={f} className="rounded-full bg-white/[0.07] px-4 py-2 text-sm text-cream/85">
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
