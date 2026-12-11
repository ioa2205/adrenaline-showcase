"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { CATALOG, MenuCategory, MenuItem } from "@/data/catalog";
import { COPY } from "@/data/copy";
import { TRANSLATIONS } from "@/data/translations";
import { formatPrice, Language, useLanguage } from "@/context/LanguageContext";
import { buildMenuLineId, useCart } from "@/context/CartContext";

const CATEGORIES: MenuCategory[] = ["cakes", "pastries", "bar", "savory"];

function vLabel(v: MenuItem["variants"][number], lang: Language) {
  return lang === "ru" ? v.labelRu : lang === "uz" ? v.labelUz : v.labelEn;
}

function Row({
  item,
  onInspect,
  onHover,
}: {
  item: MenuItem;
  onInspect: (item: MenuItem, variantKey: string) => void;
  onHover: (src: string | null) => void;
}) {
  const { lang } = useLanguage();
  const c = COPY[lang].vitrine;
  const t = TRANSLATIONS[lang];
  const { addItem, updateQuantity, getLineQuantity } = useCart();
  const [key, setKey] = useState(item.variants[0].key);
  const v = item.variants.find((x) => x.key === key) ?? item.variants[0];
  const lineId = buildMenuLineId(item.id, v.key);
  const qty = getLineQuantity(lineId);

  const add = () =>
    addItem({
      lineId,
      kind: "menu",
      sourceId: item.id,
      variantKey: v.key,
      name: item[lang].name,
      subtitle: item[lang].subtitle,
      image: item.image,
      unitPrice: v.price,
      variantLabel: vLabel(v, lang),
    });

  return (
    <li
      className="group relative grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 py-5 lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:py-7"
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(item.image)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(null)}
    >
      <span className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
      <button
        type="button"
        onClick={() => onInspect(item, v.key)}
        className="col-span-1 text-left lg:col-span-4"
      >
        <span className="f-semi block text-[26px] leading-[1.08] font-[380] text-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2 lg:text-[clamp(28px,2.6vw,40px)]">
          {item[lang].name}
        </span>
      </button>
      <span className="col-span-1 self-start pt-1 text-right text-[15px] whitespace-nowrap tabular text-ink lg:hidden">
        {formatPrice(v.price, lang)}
      </span>
      <p className="col-span-2 max-w-[46ch] text-[14px] leading-[1.5] text-muted lg:col-span-3 lg:text-[15px]">
        {item[lang].subtitle}
      </p>
      <div className="col-span-2 flex items-center justify-between gap-4 lg:col-span-5 lg:justify-end lg:gap-7">
        <div className="flex items-center gap-4" role="radiogroup" aria-label={item[lang].name}>
          {item.variants.length > 1 &&
            item.variants.map((x) => (
              <button
                key={x.key}
                type="button"
                role="radio"
                aria-checked={x.key === v.key}
                onClick={() => setKey(x.key)}
                className={`text-[14px] whitespace-nowrap transition-colors ${
                  x.key === v.key ? "text-ink link-under" : "text-ink/45 hover:text-ink/75"
                }`}
              >
                {vLabel(x, lang)}
              </button>
            ))}
          {item.variants.length === 1 && (
            <span className="text-[14px] whitespace-nowrap text-ink/55">{vLabel(v, lang)}</span>
          )}
        </div>
        <span className="hidden min-w-[10ch] text-right text-[16px] whitespace-nowrap tabular text-ink lg:block">
          {formatPrice(v.price, lang)}
        </span>
        {qty > 0 ? (
          <div className="flex h-10 items-center bg-claret text-porcelain">
            <button
              type="button"
              onClick={() => updateQuantity(lineId, -1)}
              aria-label={t.menu.removeOne}
              className="h-10 w-10 text-[18px] transition-colors hover:bg-cocoa"
            >
              −
            </button>
            <span className="min-w-[2ch] text-center text-[14px] tabular" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={add}
              aria-label={`${c.add}: ${item[lang].name}`}
              className="h-10 w-10 text-[18px] transition-colors hover:bg-cocoa"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={add}
            className="h-10 shrink-0 bg-ink/[0.06] px-4 text-[14px] font-medium whitespace-nowrap text-ink transition-colors duration-300 hover:bg-claret hover:text-porcelain"
          >
            {c.add}
          </button>
        )}
      </div>
    </li>
  );
}

export function Vitrine({ onInspect }: { onInspect: (item: MenuItem, variantKey: string) => void }) {
  const { lang } = useLanguage();
  const c = COPY[lang].vitrine;
  const t = TRANSLATIONS[lang];
  const [cat, setCat] = useState<MenuCategory>("cakes");
  const items = useMemo(() => CATALOG.filter((m) => m.category === cat), [cat]);
  const counts = useMemo(
    () =>
      Object.fromEntries(CATEGORIES.map((k) => [k, CATALOG.filter((m) => m.category === k).length])),
    []
  );
  const previewRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [shown, setShown] = useState<string | null>(null);

  // Hover preview follows the cursor (desktop only).
  useEffect(() => {
    const el = previewRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const { gsap } = getGsap();
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
    const onMove = (e: PointerEvent) => {
      xTo(e.clientX + 28);
      yTo(e.clientY - el.offsetHeight / 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    if (preview) queueMicrotask(() => setShown(preview));
  }, [preview]);

  return (
    <section
      id="vitrine"
      data-tone="light"
      className="relative bg-porcelain pt-[16vh] pb-[14vh] text-ink lg:pt-[20vh] lg:pb-[18vh]"
    >
      <div className="page-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="f-condensed text-[clamp(72px,19vw,120px)] leading-[0.86] font-[340] text-claret lg:col-span-7 lg:text-[clamp(110px,12.5vw,230px)]">
            {c.title}
          </h2>
          <p className="max-w-[34ch] text-[16px] leading-[1.55] text-ink/75 lg:col-span-4 lg:col-start-9 lg:pb-4 lg:text-[18px]">
            {c.lead}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={c.title}
          className="no-scrollbar -mx-[clamp(20px,4vw,64px)] mt-12 flex gap-7 overflow-x-auto px-[clamp(20px,4vw,64px)] lg:mt-20 lg:gap-10"
        >
          {CATEGORIES.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={cat === k}
              onClick={() => setCat(k)}
              className={`shrink-0 pb-1 text-[16px] whitespace-nowrap transition-colors lg:text-[18px] ${
                cat === k ? "text-claret link-under" : "text-ink/45 hover:text-ink/80"
              }`}
            >
              {t.menu.categories[k]}
              <sup className="ml-1 text-[11px] tabular opacity-70">{counts[k]}</sup>
            </button>
          ))}
        </div>

        <ul key={cat} className="mt-6 lg:mt-10" role="tabpanel">
          {items.map((item) => (
            <Row key={`${item.id}-${lang}`} item={item} onInspect={onInspect} onHover={setPreview} />
          ))}
          <li aria-hidden="true" className="hairline" />
        </ul>
        <p className="mt-6 text-[13px] text-muted">{c.priceNote}</p>
      </div>

      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden h-[340px] w-[260px] lg:block"
      >
        <div
          className="relative h-full w-full overflow-hidden bg-cream transition-[clip-path,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
          style={{
            clipPath: preview ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
            opacity: preview ? 1 : 0,
          }}
        >
          {shown && (
            <Image src={shown} alt="" fill sizes="260px" className="object-cover" />
          )}
        </div>
      </div>
    </section>
  );
}
