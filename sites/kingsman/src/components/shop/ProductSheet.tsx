"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useDragControls, type PanInfo } from "framer-motion";
import { BRAND } from "@/data/brand";
import { BY_ID, type Product } from "@/data/catalog";
import { money, tie } from "@/lib/format";
import { DUR, EASE } from "@/lib/motion";
import { prefersReducedMotion } from "@/lib/scroll";
import { bag } from "@/state/bag";
import { useLang } from "@/state/lang";
import { announceBus, flyBus, ui, useUI } from "@/state/ui";
import { Photo, photoUrl } from "@/components/ui/Photo";
import { useDialog } from "./useDialog";

const WIDE = "(min-width: 64rem)";
function useWide() {
  return useSyncExternalStore(
    (f) => {
      const m = window.matchMedia(WIDE);
      m.addEventListener("change", f);
      return () => m.removeEventListener("change", f);
    },
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
}

/** The product sheet: a side panel on desktop, a bottom sheet you can pull down on phones. */
export function ProductSheet() {
  const { sheet } = useUI();
  const p = sheet != null ? BY_ID.get(sheet) : undefined;
  return <AnimatePresence>{p && <Sheet key={p.id} p={p} />}</AnimatePresence>;
}

function Sheet({ p }: { p: Product }) {
  const { lang, t } = useLang();
  const wide = useWide();
  const panel = useRef<HTMLDivElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  const drag = useDragControls();
  const close = ui.closeSheet;
  useDialog(true, panel, close);

  const avail = p.sizes.filter((s) => s.stock > 0);
  const [size, setSize] = useState<string | null>(avail.length === 1 ? avail[0].size : null);
  const [err, setErr] = useState(false);
  const [added, setAdded] = useState(false);
  const [slide, setSlide] = useState(0);
  const sizesRef = useRef<HTMLDivElement>(null);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (!added) return;
    const id = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(id);
  }, [added]);

  const picked = p.sizes.find((s) => s.size === size);
  const add = () => {
    if (!size) {
      setErr(true);
      sizesRef.current?.querySelector<HTMLButtonElement>("button:not([disabled])")?.focus();
      return;
    }
    const n = bag.add(p.id, size, 1);
    if (n <= 0) {
      announceBus.emit(t.bag.maxStock);
      return;
    }
    const imgs = gallery.current?.querySelectorAll("img");
    const img = imgs?.[wide ? 0 : slide] ?? imgs?.[0];
    if (img) {
      const ph = p.photos[wide ? 0 : slide] ?? p.photos[0];
      flyBus.emit({ src: photoUrl(ph), from: img.getBoundingClientRect(), tone: ph.tone });
    }
    setAdded(true);
    announceBus.emit(t.bag.added(`${p.name[lang]}, ${t.bag.size(size)}`));
  };

  const go = (i: number) => {
    const g = gallery.current;
    if (!g) return;
    const n = p.photos.length;
    const k = (i + n) % n;
    g.scrollTo({ left: k * g.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 140 || info.velocity.y > 700) close();
  };

  const edition = p.line === "classic" ? "Classic" : "Sport";
  const titleCls = p.line === "classic" ? "f-serif sheet-title" : "f-cond sheet-title sheet-title-cond";

  return (
    <div className="fixed inset-0 z-[60]">
      <motion.div
        className="absolute inset-0 bg-[rgb(17_20_24/0.5)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DUR.ui, ease: EASE.ui }}
        onClick={close}
        aria-hidden="true"
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`sheet-${p.id}`}
        tabIndex={-1}
        data-theme={p.line}
        data-lenis-prevent
        className="sheet surface"
        initial={wide ? { x: "100%" } : { y: "100%" }}
        animate={wide ? { x: 0 } : { y: 0 }}
        exit={wide ? { x: "100%" } : { y: "100%" }}
        transition={{ duration: reduced ? 0 : 0.7, ease: EASE.cloth }}
        drag={wide ? false : "y"}
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={onDragEnd}
      >
        {!wide && (
          <div className="sheet-handle" onPointerDown={(e) => drag.start(e)} aria-hidden="true">
            <span />
          </div>
        )}
        <div className="sheet-grid">
          <div className="sheet-media">
            <div ref={gallery} className="sheet-gallery no-bar" onScroll={(e) => !wide && setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
              {p.photos.map((ph, i) => (
                <Photo
                  key={ph.src}
                  photo={ph}
                  alt={i === 0 ? p.name[lang] : `${p.name[lang]} — ${t.product.photo(i + 1, p.photos.length)}`}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority={i === 0}
                  className="sheet-photo"
                />
              ))}
            </div>
            {!wide && p.photos.length > 1 && (
              <div className="k-pad mt-3 flex items-center justify-between">
                <p className="t-micro tnum text-[var(--fg-2)]" aria-live="polite">
                  {t.product.photo(slide + 1, p.photos.length)}
                </p>
                <div className="flex gap-1">
                  <button type="button" className="sheet-arrow" onClick={() => go(slide - 1)} aria-label={t.product.prev}>
                    ←
                  </button>
                  <button type="button" className="sheet-arrow" onClick={() => go(slide + 1)} aria-label={t.product.next}>
                    →
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="sheet-info">
            <div className="flex items-baseline justify-between gap-6">
              <p className="t-micro text-[var(--accent-ink)]">
                {edition} · {t.families[p.family]}
              </p>
              <button type="button" onClick={close} className="stitch-link t-micro">
                {t.product.close} <span aria-hidden="true">×</span>
              </button>
            </div>
            <h2 id={`sheet-${p.id}`} className={`${titleCls} mt-6`}>
              {p.name[lang]}
            </h2>
            <p className="f-serif t-h3 tnum mt-4">{p.price != null ? money(p.price, lang) : t.product.priceTodo}</p>
            <p className="t-small mt-2 text-[var(--fg-2)]">
              {t.product.colour}: {p.colour[lang]}
            </p>

            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <p id={`size-${p.id}`} className="t-micro">
                  {t.product.size}
                </p>
                <p className={`t-small ${err ? "text-[var(--accent-ink)]" : "text-[var(--fg-2)]"}`} aria-live="polite">
                  {err && !size ? t.product.pick : picked && picked.stock <= 2 ? t.product.left(picked.stock) : " "}
                </p>
              </div>
              <div ref={sizesRef} role="group" aria-labelledby={`size-${p.id}`} className="mt-3 flex flex-wrap gap-1.5">
                {p.sizes.map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    disabled={s.stock <= 0}
                    aria-pressed={size === s.size}
                    aria-label={s.stock <= 0 ? `${t.bag.size(s.size)} — ${t.product.soldOut}` : t.bag.size(s.size)}
                    onClick={() => {
                      setSize(s.size);
                      setErr(false);
                    }}
                    className="size-chip tnum"
                  >
                    {s.size}
                  </button>
                ))}
              </div>
            </div>

            {p.price != null ? (
              <button type="button" onClick={add} className="btn-primary mt-6 w-full" data-done={added || undefined}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={added ? "a" : "b"}
                    initial={{ y: "60%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-60%", opacity: 0 }}
                    transition={{ duration: DUR.micro, ease: EASE.ui }}
                    className="block"
                  >
                    {added ? `${t.product.added} ✓` : t.product.add}
                  </motion.span>
                </AnimatePresence>
              </button>
            ) : (
              <a href={`https://t.me/${BRAND.telegram.manager}`} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full">
                {t.nav.orderTg}
              </a>
            )}
            <p className="t-small mt-4 text-[var(--fg-2)]">{t.product.delivery(money(BRAND.delivery.fee, lang), money(BRAND.delivery.freeFrom, lang))}</p>

            <dl className="t-small mt-10">
              {p.composition && (
                <div className="hair-t grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 py-3">
                  <dt className="text-[var(--fg-2)]">{t.product.composition}</dt>
                  <dd>{p.composition[lang]}</dd>
                </div>
              )}
              {p.details.length > 0 && (
                <div className="hair-t grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 py-3">
                  <dt className="text-[var(--fg-2)]">{t.product.details}</dt>
                  <dd>{tie(p.details.map((d) => d[lang]).join(", "))}</dd>
                </div>
              )}
              <div className="hair-t hair-b grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 py-3">
                <dt className="text-[var(--fg-2)]">{t.product.size}</dt>
                <dd>
                  <a href={`https://t.me/${BRAND.telegram.manager}`} target="_blank" rel="noopener noreferrer" className="stitch-link">
                    {t.product.sizeHelp}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="t-micro mt-4 text-[var(--fg-2)]">{t.product.stockNote}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
