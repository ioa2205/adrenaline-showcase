"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TURNTABLE_IDS, product, type Product } from "@/data/catalog";
import { money, tie } from "@/lib/format";
import { DUR, EASE, ScrollTrigger, clamp, damp, gsap, prefersReducedMotion, watchNear } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { ui } from "@/state/ui";
import { Photo } from "@/components/ui/Photo";

const SHOES = TURNTABLE_IDS.map(product);
// The plate turns three-quarter → profile → top → sole. Each shoot orders its photos
// differently, so every pair maps its photos onto those angles (checked by eye).
const ANGLES = ["tq", "profile", "top", "sole"] as const;
const ORDER: Record<number, { angles: number[]; detail?: number }> = {
  2237: { angles: [0, 2, 1, 3], detail: 4 },
  188: { angles: [0, 2, 1, 3], detail: 4 },
  2097: { angles: [0, 2, 1, 3], detail: 4 },
};
const framesOf = (p: Product) => (ORDER[p.id]?.angles ?? [0, 1, 2, 3]).map((i) => p.photos[i]).filter(Boolean);
const detailOf = (p: Product) => {
  const i = ORDER[p.id]?.detail;
  return i != null ? p.photos[i] : undefined;
};
const TURN = 0.74; // share of each pair's scroll spent turning; the rest zooms into the detail
const smooth = (x: number) => x * x * (3 - 2 * x);

/**
 * The turntable. Scroll turns each pair through its angles (frames slide past like a plate
 * turning), then an iris opens onto the stitching; the iris closes on the next pair.
 */
export function Shoes() {
  const { lang, t } = useLang();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const angle = useRef<HTMLSpanElement>(null);
  const [shoe, setShoe] = useState(0);

  useEffect(() => {
    const el = section.current!;
    const box = stage.current!;
    const reduced = prefersReducedMotion();
    const unreg = seamSources.add({ el, get: () => "classic" });
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom" });
    const frames = SHOES.map((_, s) => Array.from(box.querySelectorAll<HTMLElement>(`[data-shoe="${s}"]`)));
    const irises = SHOES.map((_, s) => box.querySelector<HTMLElement>(`[data-iris="${s}"]`));
    const labels = ANGLES.map((a) => t.shoes.angles[a]);

    let p = 0;
    let lastShoe = 0;
    let lastAngle = "";
    let lastP = -1;
    const { near, stop } = watchNear(el);
    const tick = (_t: number, ms: number) => {
      if (!near.on) return;
      p = reduced ? st.progress : damp(p, st.progress, 9, Math.min(ms, 48) / 1000);
      // settled: nothing to redraw
      if (Math.abs(p - lastP) < 1e-5) return;
      lastP = p;
      const n = SHOES.length;
      const x = Math.min(n - 1e-6, p * n);
      const s = Math.floor(x);
      const q = x - s;
      const turn = clamp(q / TURN, 0, 1);
      const fr = frames[s];
      const fpos = turn * (fr.length - 1);

      frames.forEach((list, si) =>
        list.forEach((f, i) => {
          if (si !== s) {
            f.style.opacity = "0";
            return;
          }
          // The next angle fades in over the current one (opaque photos, so no washed-out midpoint).
          const d = i - fpos;
          const base = Math.floor(fpos);
          const o = reduced ? (Math.round(fpos) === i ? 1 : 0) : i === base ? 1 : i === base + 1 ? smooth(clamp((fpos - base - 0.4) / 0.2, 0, 1)) : 0;
          f.style.opacity = o.toFixed(3);
          if (!reduced) f.style.transform = `translate3d(${(d * 9).toFixed(2)}%,0,0) scale(${(1 - Math.abs(d) * 0.04).toFixed(4)})`;
        }),
      );

      irises.forEach((iris, si) => {
        if (!iris) return;
        let r = 0;
        if (!reduced) {
          if (si === s) r = smooth(clamp((q - TURN - 0.04) / (1 - TURN - 0.06), 0, 1)) * (si === n - 1 ? 0.5 : 1);
          else if (si === s - 1) r = 1 - smooth(clamp(q / 0.1, 0, 1));
        }
        iris.style.visibility = r > 0.001 ? "visible" : "hidden";
        iris.style.clipPath = `circle(${(r * 72).toFixed(2)}% at 50% 50%)`;
        const img = iris.firstElementChild as HTMLElement | null;
        if (img) img.style.transform = `scale(${(1.3 - r * 0.3).toFixed(4)})`;
      });

      const a = labels[Math.min(ANGLES.length - 1, Math.round(fpos))];
      if (a !== lastAngle && angle.current) {
        lastAngle = a;
        angle.current.textContent = a;
      }
      if (dot.current) {
        const th = turn * Math.PI * 1.5 + Math.PI / 2;
        dot.current.setAttribute("cx", (100 + Math.cos(th) * 92).toFixed(2));
        dot.current.setAttribute("cy", (20 + Math.sin(th) * 14).toFixed(2));
      }
      if (s !== lastShoe) {
        lastShoe = s;
        setShoe(s);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      stop();
      st.kill();
      unreg();
    };
  }, [t]);

  const p = SHOES[shoe];
  const sizes = p.sizes.filter((s) => s.stock > 0).map((s) => s.size);

  return (
    <section ref={section} id="shoes" data-section="shoes" tabIndex={-1} data-theme="classic" className="shoes surface" aria-labelledby="shoes-title">
      <div className="shoes-pin k-grid">
        <header className="shoes-head">
          <h2 id="shoes-title" className="shoes-title f-didone">
            {t.shoes.title}
          </h2>
          <p className="t-small shoes-line">{t.shoes.line}</p>
        </header>

        <div className="shoes-stage-wrap">
          <div ref={stage} className="shoes-stage" aria-hidden="true">
            <div className="shoes-frames">
            {SHOES.map((s, si) =>
              framesOf(s).map((ph, fi) => (
                <span key={ph.src} data-shoe={si} className="shoes-frame" style={{ opacity: si === 0 && fi === 0 ? 1 : 0 }}>
                  <Photo photo={ph} alt="" sizes="(min-width: 1024px) 44vw, 92vw" className="h-full w-full object-contain" style={{ backgroundColor: "transparent" }} />
                </span>
              )),
            )}
            </div>
            {SHOES.map((s, si) => {
              const d = detailOf(s);
              return d ? (
                <div key={s.id} className="shoes-iris" data-iris={si}>
                  <Photo photo={d} alt="" sizes="(min-width: 1024px) 44vw, 92vw" className="h-full w-full object-cover" />
                </div>
              ) : null;
            })}
          </div>
          <div className="shoes-dial" aria-hidden="true">
            <svg viewBox="0 0 200 40" className="block w-full overflow-visible">
              <ellipse cx="100" cy="20" rx="92" ry="14" className="shoes-ellipse" />
              {ANGLES.map((_, i) => {
                const a = (i / 3) * Math.PI * 1.5 + Math.PI / 2;
                return <circle key={i} cx={100 + Math.cos(a) * 92} cy={20 + Math.sin(a) * 14} r="1.6" className="shoes-tick" />;
              })}
              <circle ref={dot} cx="100" cy="34" r="4" className="shoes-dot" />
            </svg>
            <span ref={angle} className="t-micro shoes-angle">
              {t.shoes.angles.tq}
            </span>
          </div>
        </div>

        <div className="shoes-spec">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: DUR.micro * 1.5, ease: EASE.ui }}>
              <p className="t-micro tnum shoes-num" aria-hidden="true">
                {String(shoe + 1).padStart(2, "0")} / {String(SHOES.length).padStart(2, "0")}
              </p>
              <h3 className="f-didone t-h3 shoes-name">{tie(p.name[lang], 6)}</h3>
              <p className="t-small text-[var(--fg-2)]">{p.colour[lang]}</p>
              <p className="t-small tnum shoes-meta">
                <span>{p.price != null ? money(p.price, lang) : t.product.priceTodo}</span>
                {sizes.length > 0 && (
                  <span>
                    {t.shoes.sizes} {sizes[0]}–{sizes[sizes.length - 1]}
                  </span>
                )}
              </p>
              <button type="button" onClick={() => ui.openSheet(p.id)} className="stitch-link t-small shoes-cta" data-magnetic>
                {t.shoes.choose} <span aria-hidden="true">→</span>
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
