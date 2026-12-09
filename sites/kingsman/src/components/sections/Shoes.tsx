"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MORE_SHOES_IDS, TURNTABLE_IDS, product, type Product } from "@/data/catalog";
import type { Lang } from "@/data/brand";
import type { Dict } from "@/data/translations";
import { money, tie } from "@/lib/format";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { DUR, EASE, reveal } from "@/lib/motion";
import { anchors, prefersReducedMotion } from "@/lib/scroll";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { goTo, ui } from "@/state/ui";
import { Photo } from "@/components/ui/Photo";
import { Line } from "@/components/ui/Line";

const SHOES = TURNTABLE_IDS.map(product);
// The plate turns three-quarter → profile → top → sole. The shoots don't share one order,
// so each pair maps its photos onto those angles (checked by eye against the photos).
const ANGLES = ["tq", "profile", "top", "sole"] as const;
const ORDER: Record<number, { angles: number[]; detail?: number }> = {
  2237: { angles: [0, 2, 1, 3], detail: 4 },
  2235: { angles: [0, 1, 2, 3] },
  188: { angles: [0, 2, 1, 3], detail: 4 },
  2097: { angles: [0, 2, 1, 3], detail: 4 },
};
const angleFrames = (p: Product) => (ORDER[p.id]?.angles ?? [0, 1, 2, 3]).map((i) => p.photos[i]).filter(Boolean);
const detailOf = (p: Product) => {
  const i = ORDER[p.id]?.detail;
  return i != null ? p.photos[i] : undefined;
};

/**
 * The turntable: scroll turns each pair through its angles while a brass dial tracks the
 * rotation. Sticky stage, so phones keep native scrolling.
 */
export function Shoes() {
  const { lang, t } = useLang();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const [view, setView] = useState({ shoe: 0, frame: 0 });

  useEffect(() => {
    const el = section.current!;
    const reduced = prefersReducedMotion();
    const unreg = seamSources.add({ el, get: () => "classic" });
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom" });
    SHOES.forEach((_, i) => anchors.set(`shoes:${i}`, () => st.start + ((i + 0.02) / SHOES.length) * (st.end - st.start)));

    let last = "";
    let p = 0;
    const tick = () => {
      p += (st.progress - p) * 0.2;
      if (Math.abs(st.progress - p) < 1e-4) p = st.progress;
      const n = SHOES.length;
      const x = Math.min(n - 1e-6, p * n);
      const shoe = Math.floor(x);
      const q = x - shoe; // 0..1 through this pair
      const frames = angleFrames(SHOES[shoe]).length;
      const f = Math.min(frames - 1, Math.floor(q * frames));
      const key = `${shoe}:${f}`;
      if (key !== last) {
        last = key;
        setView({ shoe, frame: f });
      }
      // Between frames the pair drifts a little, as if the plate were still turning.
      const sub = q * frames - f;
      if (stage.current && !reduced) {
        stage.current.style.transform = `translate3d(${((sub - 0.5) * -14).toFixed(2)}px,0,0) rotate(${((sub - 0.5) * -2.4).toFixed(3)}deg)`;
      }
      if (dot.current) {
        const a = q * Math.PI * 2 + Math.PI / 2;
        dot.current.setAttribute("cx", (100 + Math.cos(a) * 92).toFixed(2));
        dot.current.setAttribute("cy", (24 + Math.sin(a) * 16).toFixed(2));
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      SHOES.forEach((_, i) => anchors.delete(`shoes:${i}`));
      unreg();
    };
  }, []);

  const shoe = SHOES[view.shoe];
  const angle = ANGLES[view.frame] ?? "tq";

  return (
    <>
      <section ref={section} id="shoes" tabIndex={-1} data-theme="classic" className="shoes surface relative" aria-labelledby="shoes-title">
        <div className="shoes-pin k-grid">
          <header className="shoes-head col-span-full hair-t flex items-end justify-between gap-6 pt-6 lg:col-span-3 lg:block">
            <div>
              <p className="t-micro text-[var(--accent-ink)]">03 · {t.shoes.angles[angle]}</p>
              <h2 id="shoes-title" className="f-serif t-h2 optical-l mt-3">
                {t.shoes.title}
              </h2>
              <p className="t-small mt-4 hidden max-w-[30ch] text-[var(--fg-2)] lg:block">{t.shoes.lede}</p>
            </div>
            <ol className="shoes-list t-small tnum lg:mt-12">
              {SHOES.map((s, i) => (
                <li key={s.id}>
                  <a
                    href="#shoes"
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(`shoes:${i}`, "classic");
                    }}
                    aria-current={i === view.shoe ? "true" : undefined}
                    className="shoes-list-item flex items-baseline gap-3 py-1.5"
                  >
                    <span className="t-micro">{String(i + 1).padStart(2, "0")}</span>
                    <span className="hidden lg:inline">{s.name[lang]}</span>
                  </a>
                </li>
              ))}
            </ol>
          </header>

          <div className="shoes-stage-wrap col-span-full lg:col-span-6 lg:col-start-4">
            <div ref={stage} className="shoes-stage relative" aria-hidden="true">
              {SHOES.map((s, si) =>
                angleFrames(s).map((ph, fi) => (
                  <Photo
                    key={ph.src}
                    photo={ph}
                    alt=""
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="shoes-frame absolute inset-0 h-full w-full object-contain"
                    style={{ opacity: si === view.shoe && fi === view.frame ? 1 : 0, backgroundColor: "transparent" }}
                  />
                )),
              )}
            </div>
            <div className="shoes-dial mx-auto" aria-hidden="true">
              <svg viewBox="0 0 200 48" className="block w-full overflow-visible">
                <ellipse cx="100" cy="24" rx="92" ry="16" className="shoes-ellipse" />
                {ANGLES.map((_, i) => {
                  const a = (i / 4) * Math.PI * 2 + Math.PI / 2;
                  return <circle key={i} cx={100 + Math.cos(a) * 92} cy={24 + Math.sin(a) * 16} r="1.6" className="shoes-tick" />;
                })}
                <circle ref={dot} cx="100" cy="40" r="4" className="shoes-dot" />
              </svg>
            </div>
            {/* Keyed: a centred label of new width is a new line of type, not the old one shifting. */}
            <p key={`${view.shoe}-${view.frame}`} className="t-micro tnum mt-2 text-center text-[var(--fg-2)]">
              {t.shoes.angles[angle]} · {String(view.frame + 1).padStart(2, "0")}/{String(angleFrames(shoe).length).padStart(2, "0")}
            </p>
          </div>

          <div className="shoes-spec col-span-full grid grid-cols-[minmax(0,1fr)] lg:col-span-3 lg:col-start-10">
            {/* All four specs share one grid cell: the column keeps the tallest one's height, so
                changing shoe never moves the stage (CLS 0). Only the current one is live. */}
            {SHOES.map((s, i) => {
              const on = i === view.shoe;
              return (
                <motion.div
                  key={s.id}
                  className="[grid-area:1/1]"
                  initial={false}
                  animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: i < view.shoe ? -12 : 16 }}
                  transition={{ duration: DUR.ui, ease: EASE.cloth, delay: on ? DUR.ui * 0.4 : 0 }}
                  style={{ pointerEvents: on ? "auto" : "none" }}
                  aria-hidden={on ? undefined : true}
                  inert={!on}
                >
                  <ShoeSpec p={s} lang={lang} t={t} detail={detailOf(s)} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <MoreShoes />
    </>
  );
}

function ShoeSpec({ p, lang, t, detail }: { p: Product; lang: Lang; t: Dict; detail?: Product["photos"][number] }) {
  return (
    <div className="flex items-end justify-between gap-6 lg:block">
      <div className="min-w-0">
        <h3 className="f-serif t-h3 max-w-[18ch]">{tie(p.name[lang], 5)}</h3>
        <p className="t-small mt-1 text-[var(--fg-2)]">{p.colour[lang]}</p>
        <dl className="t-small mt-6 hidden gap-y-3 lg:grid">
          {p.composition && (
            <div className="hair-t grid grid-cols-[7rem_1fr] gap-3 pt-3">
              <dt className="text-[var(--fg-2)]">{t.shoes.upper}</dt>
              <dd>{tie(p.composition[lang])}</dd>
            </div>
          )}
          {p.details.length > 0 && (
            <div className="hair-t grid grid-cols-[7rem_1fr] gap-3 pt-3">
              <dt className="text-[var(--fg-2)]">{t.shoes.build}</dt>
              <dd>{tie(p.details.map((d) => d[lang]).join(", "))}</dd>
            </div>
          )}
          <div className="hair-t grid grid-cols-[7rem_1fr] gap-3 pt-3">
            <dt className="text-[var(--fg-2)]">{t.shoes.sizes}</dt>
            <dd className="tnum">{p.sizes.filter((s) => s.stock > 0).map((s) => s.size).join(" · ")}</dd>
          </div>
        </dl>
        {detail && (
          <div className="mt-6 hidden w-28 lg:block">
            <Photo photo={detail} alt={t.shoes.angles.detail} sizes="112px" className="aspect-square w-full object-cover" />
          </div>
        )}
      </div>
      <div className="shrink-0 text-right lg:mt-8 lg:text-left">
        <p className="f-serif t-h3 tnum">{p.price != null ? money(p.price, lang) : t.product.priceTodo}</p>
        <button type="button" onClick={() => ui.openSheet(p.id)} className="stitch-link t-micro mt-3">
          {t.figure.choose} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

function MoreShoes() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);
  return (
    <section ref={ref} data-theme="classic" className="surface pb-24 pt-16 md:pb-40 md:pt-24" aria-labelledby="more-shoes">
      <div className="k-grid hair-t pt-6">
        <h3 id="more-shoes" className="f-serif t-h3 col-span-full">
          <Line>{t.shoes.more}</Line>
        </h3>
      </div>
      <ul className="k-grid mt-10 gap-y-12">
        {MORE_SHOES_IDS.map(product).map((p, i) => (
          <motion.li key={p.id} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="col-span-2 md:col-span-4 lg:col-span-3">
            <button type="button" onClick={() => ui.openSheet(p.id)} className="figure-card block w-full text-left" aria-label={t.product.open(p.name[lang])}>
              <span className="relative block overflow-clip">
                <Photo photo={p.photos[0]} alt={p.name[lang]} sizes="(min-width: 1024px) 25vw, 50vw" className="figure-img aspect-[1080/1237] w-full object-contain" />
                {p.photos[1] && (
                  <Photo photo={p.photos[1]} alt="" sizes="(min-width: 1024px) 25vw, 50vw" className="figure-img-2 absolute inset-0 h-full w-full object-contain" />
                )}
              </span>
              <span className="mt-3 flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-4">
                <span className="t-small">
                  {p.name[lang]}
                  <span className="block text-[var(--fg-2)]">{p.colour[lang]}</span>
                </span>
                <span className="t-small tnum shrink-0">{p.price != null ? money(p.price, lang) : t.product.priceTodo}</span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
