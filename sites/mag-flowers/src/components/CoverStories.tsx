"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { CATALOG, COVER_STORY_IDS, EditionItem, SizeKey } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { ISSUE_COPY, SECTION_PAGES } from "@/data/issue";
import { formatPrice, useLanguage } from "@/context/LanguageContext";
import { buildEditionLineId, useCart } from "@/context/CartContext";
import { QuantityStepper } from "@/components/QuantityStepper";
import { buildCartPayload, getSize } from "@/lib/edition";
import { getGsap } from "@/lib/gsap";

interface CoverStoriesProps {
  onInspect: (item: EditionItem, size: SizeKey) => void;
}

export function CoverStories({ onInspect }: CoverStoriesProps) {
  const { lang } = useLanguage();
  const c = ISSUE_COPY[lang];
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();

  const stories = useMemo(
    () =>
      COVER_STORY_IDS.map((id) => CATALOG.find((i) => i.id === id)).filter(
        (x): x is EditionItem => Boolean(x)
      ),
    []
  );

  const [sizes, setSizes] = useState<Record<string, SizeKey>>({});
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = window.setTimeout(() => setReduced(true), 0);
      return () => window.clearTimeout(id);
    }

    const { gsap, ScrollTrigger } = getGsap();
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const getTravel = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const n = stories.length;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const tween = gsap.to(track, {
      x: () => -getTravel(),
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: () => `+=${Math.max(getTravel() * 1.1, window.innerHeight)}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 1,
        // Touch only: on desktop Lenis already eases the wheel and a snap would fight it.
        snap:
          n > 1 && coarse
            ? { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.6 }, delay: 0.1, ease: "power2.inOut" }
            : undefined,
        onUpdate: (self) => {
          if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
          const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
          setActive((prev) => (prev === idx ? prev : idx));
        },
      },
    });

    // Slow parallax of each photo inside its frame while the spread passes.
    const parallax = Array.from(track.querySelectorAll<HTMLElement>("[data-parallax]")).map((el) =>
      gsap.fromTo(
        el,
        { xPercent: -5 },
        {
          xPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("article"),
            containerAnimation: tween,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        }
      )
    );

    ScrollTrigger.refresh();
    return () => {
      parallax.forEach((p) => {
        p.scrollTrigger?.kill();
        p.kill();
      });
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
    };
  }, [stories.length]);

  const total = String(stories.length).padStart(2, "0");
  const pageStart = Number(SECTION_PAGES.stories);
  const folio = `${c.masthead.page} ${String(pageStart + active * 2).padStart(2, "0")}–${String(
    pageStart + active * 2 + 1
  ).padStart(2, "0")}`;

  return (
    <section id="stories" className="relative bg-midnight text-paper">
      <div
        ref={pinRef}
        className={
          reduced
            ? "pt-20 pb-16"
            : "flex h-[100svh] flex-col overflow-hidden pt-[64px] pb-4 lg:pt-[76px] lg:pb-6"
        }
      >
        {/* Spread header */}
        <div className="mx-auto w-full max-w-[1440px] shrink-0 px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4 text-paper/70">
            <span className="label">{c.stories.kicker}</span>
            <span className="folio tabular">{reduced ? SECTION_PAGES.stories : folio}</span>
          </div>
          <div className="mt-2 h-px w-full bg-paper/15">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-satin"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <h2 className="mt-4 hidden max-w-4xl font-display text-[40px] leading-[1] font-normal tracking-[-0.02em] lg:[@media(min-height:820px)]:block xl:text-[48px]">
            {c.stories.title}
          </h2>
        </div>

        {/* Track */}
        <div className={reduced ? "mt-6" : "relative mt-3 min-h-0 flex-1 lg:mt-6"}>
          <div
            ref={trackRef}
            className={reduced ? "flex flex-col gap-16" : "flex h-full will-change-transform"}
          >
            {stories.map((item, idx) => {
              const size = getSize(item, sizes[item.id]);
              const lineId = buildEditionLineId(item.id, size.key);
              const qty = getLineQuantity(lineId);
              const copy = item[lang];
              return (
                <article
                  key={item.id}
                  className={`w-full shrink-0 grow-0 basis-full ${reduced ? "" : "h-full"}`}
                >
                  <div
                    className={`mx-auto grid max-w-[1440px] grid-rows-[minmax(0,1fr)_auto] gap-4 px-4 sm:px-8 lg:grid-cols-12 lg:grid-rows-1 lg:gap-10 lg:px-12 ${
                      reduced ? "" : "h-full"
                    }`}
                  >
                  {/* Left page: photograph */}
                  <button
                    type="button"
                    onClick={() => onInspect(item, size.key)}
                    aria-label={copy.name}
                    className={`group relative min-h-0 overflow-hidden bg-midnight-soft lg:col-span-6 ${
                      reduced ? "aspect-[4/5]" : "h-full"
                    }`}
                  >
                    <div data-parallax className="absolute inset-y-0 -inset-x-[8%]">
                      <Image
                        src={item.image}
                        alt={copy.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="label absolute top-3 left-3 bg-midnight/70 px-2.5 py-1.5 text-paper backdrop-blur-sm">
                      {c.stories.storyLabel} {String(idx + 1).padStart(2, "0")} / {total}
                    </span>
                  </button>

                  {/* Right page: story, credits, price */}
                  <div className="flex min-h-0 flex-col justify-end lg:col-span-6 lg:justify-center lg:py-6">
                    <h3 className="font-display text-[27px] leading-[1.02] font-normal tracking-[-0.02em] italic sm:text-[40px] lg:text-[clamp(36px,min(4.4vw,7svh),72px)]">
                      {c.stories.headlines[item.id] ?? copy.name}
                    </h3>
                    <p className="mt-2 text-[15px] text-paper/70 lg:mt-5 lg:text-[18px]">
                      {copy.name}
                    </p>
                    <p className="mt-3 hidden max-w-xl text-[17px] leading-[1.55] text-paper/80 lg:line-clamp-3">
                      {copy.description}
                    </p>

                    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[14px] lg:mt-6 lg:text-[15px]">
                      <dt className="label pt-[3px] text-satin">{c.stories.credits}</dt>
                      <dd className="line-clamp-1 text-paper/80 lg:line-clamp-none">{copy.notes}</dd>
                    </dl>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-paper/15 pt-3 lg:mt-6 lg:pt-5">
                      {item.sizes.length > 1 ? (
                        <div role="group" aria-label={c.stories.size} className="flex items-center gap-1">
                          {item.sizes.map((s) => (
                            <button
                              key={s.key}
                              type="button"
                              aria-pressed={s.key === size.key}
                              onClick={() => setSizes((prev) => ({ ...prev, [item.id]: s.key }))}
                              className={`label h-9 min-w-9 px-2 transition-colors ${
                                s.key === size.key
                                  ? "bg-paper text-midnight"
                                  : "text-paper/70 hover:text-paper"
                              }`}
                            >
                              {s.key}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="label text-paper/60">{size.key}</span>
                      )}
                      <div className="tabular text-right">
                        {size.originalPrice && (
                          <span className="mr-2 text-[14px] text-paper/50 line-through">
                            {formatPrice(size.originalPrice, lang)}
                          </span>
                        )}
                        <span className="font-display text-[24px] lg:text-[30px]">
                          {formatPrice(size.price, lang)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-4 lg:mt-5">
                      <div className="min-w-0 flex-1 lg:max-w-xs">
                        <QuantityStepper
                          qty={qty}
                          addLabel={t.catalog.addToBag}
                          inBagLabel={t.catalog.inBagLabel}
                          removeAriaLabel={t.catalog.removeOne}
                          addAriaLabel={t.catalog.addToBag}
                          onAdd={() => addItem(buildCartPayload(item, size.key, lang))}
                          onDecrement={() => updateQuantity(lineId, -1)}
                          variant="dark"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspect(item, size.key)}
                        className="label shrink-0 underline decoration-1 underline-offset-[6px] transition-colors hover:text-satin"
                      >
                        {c.stories.details}
                      </button>
                    </div>
                  </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
