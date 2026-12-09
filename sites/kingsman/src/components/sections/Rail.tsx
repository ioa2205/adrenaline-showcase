"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RAIL_GROUPS, product, type Product } from "@/data/catalog";
import { money } from "@/lib/format";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { DUR, EASE } from "@/lib/motion";
import { anchors, prefersReducedMotion } from "@/lib/scroll";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { ui } from "@/state/ui";
import { Photo } from "@/components/ui/Photo";

const ITEMS = RAIL_GROUPS.flatMap((g, gi) => g.ids.map((id) => ({ p: product(id), group: gi, family: g.family })));
const FIRST = RAIL_GROUPS.map((g) => ITEMS.findIndex((i) => i.family === g.family));
const DEG = Math.PI / 180;

/**
 * Twenty-three pieces on one brass rail. Vertical scroll drives the rail sideways (pinned on
 * every screen size); each hanger swings on a damped spring fed by the rail's speed.
 */
export function Rail() {
  const { lang, t } = useLang();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [group, setGroup] = useState(0);

  useEffect(() => {
    const el = section.current!;
    const tr = track.current!;
    const reduced = prefersReducedMotion();
    const swings = Array.from(tr.querySelectorAll<HTMLElement>("[data-swing]"));
    const items = Array.from(tr.children) as HTMLElement[];
    const unreg = seamSources.add({ el, get: () => "classic" });

    let travel = 1;
    let step = 1;
    // The section is a tall track with a sticky stage; its extra height is the rail's travel.
    const measure = () => {
      travel = Math.max(1, tr.scrollWidth - document.documentElement.clientWidth);
      step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 1;
      el.style.setProperty("--pin", `${Math.round(travel * 0.85)}px`);
    };
    measure();

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onRefreshInit: measure,
    });

    FIRST.forEach((index, gi) => {
      anchors.set(`rail:${RAIL_GROUPS[gi].family}`, () => {
        const f = Math.min(1, (index * step) / travel);
        return st.start + f * (st.end - st.start) + 1;
      });
    });

    // Spring state per hanger: angle (rad) and angular velocity.
    const th = swings.map(() => 0);
    const om = swings.map(() => 0);
    const stiff = swings.map((_, i) => 70 + (i % 3) * 14);
    let x = 0;
    let lastGroup = 0;
    let lastIdx = -1;

    const tick = (_time: number, dtMs: number) => {
      const dt = Math.min(dtMs, 48) / 1000;
      const target = -st.progress * travel;
      const nx = x + (target - x) * (1 - Math.pow(0.0005, dt));
      const vx = (nx - x) / Math.max(dt, 1e-3); // px/s, negative while moving left
      x = Math.abs(nx - target) < 0.1 ? target : nx;
      tr.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      if (progress.current) progress.current.style.transform = `scaleX(${st.progress.toFixed(4)})`;

      const idx = Math.max(0, Math.min(items.length - 1, Math.round(-x / step)));
      if (idx !== lastIdx) {
        lastIdx = idx;
        if (counter.current) counter.current.textContent = String(idx + 1).padStart(2, "0");
        const g = ITEMS[idx].group;
        if (g !== lastGroup) {
          lastGroup = g;
          setGroup(g);
        }
      }
      if (reduced) return;
      // Cloth lags the rail: the hanger leans against the direction of travel.
      const lean = Math.max(-5 * DEG, Math.min(5 * DEG, vx * 0.00011));
      for (let i = 0; i < swings.length; i++) {
        const a = stiff[i] * (lean - th[i]) - 6.5 * om[i];
        om[i] += a * dt;
        th[i] += om[i] * dt;
        if (Math.abs(th[i]) < 1e-5 && Math.abs(om[i]) < 1e-5) continue;
        swings[i].style.transform = `rotate(${(th[i] / DEG).toFixed(3)}deg)`;
      }
    };
    gsap.ticker.add(tick);
    let w = tr.scrollWidth;
    const ro = new ResizeObserver(() => {
      if (tr.scrollWidth === w) return;
      w = tr.scrollWidth;
      ScrollTrigger.refresh();
    });
    ro.observe(tr);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      st.kill();
      FIRST.forEach((_, gi) => anchors.delete(`rail:${RAIL_GROUPS[gi].family}`));
      unreg();
    };
  }, []);

  const g = RAIL_GROUPS[group];

  return (
    <section ref={section} id="rail" tabIndex={-1} data-theme="classic" className="rail surface relative" aria-labelledby="rail-title">
      <div className="rail-pin">
      <div className="rail-head k-grid hair-t items-end pt-6">
        <div className="col-span-2 md:col-span-4 lg:col-span-6">
          <p className="t-micro text-[var(--accent-ink)]">02 · {t.rail.hint}</p>
          <h2 id="rail-title" className="f-serif t-h2 optical-l mt-3">
            {t.rail.title}
          </h2>
        </div>
        <p className="t-small col-span-2 text-right text-[var(--fg-2)] md:col-span-4 lg:col-span-4 lg:col-start-9">{t.rail.lede}</p>
      </div>

      <div className="rail-stage relative">
        <div className="rail-rod" aria-hidden="true" />
        <ol ref={track} className="rail-track flex w-max">
          {ITEMS.map((it, i) => (
            <RailItem key={it.p.id} p={it.p} clip={it.family === "trousers"} first={FIRST.includes(i)} label={`${t.families[it.family]} — ${it.p.name[lang]}`}>
              <span className="t-small block max-w-[24ch]">{it.p.name[lang]}</span>
              <span className="t-small tnum mt-1 block text-[var(--fg-2)]">{it.p.price != null ? money(it.p.price, lang) : t.product.priceTodo}</span>
            </RailItem>
          ))}
        </ol>
      </div>

      <div className="rail-foot k-grid items-end">
        <div className="col-span-2 md:col-span-4 lg:col-span-6">
          <div className="relative h-[1.2em] overflow-clip f-serif t-h3">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={g.family}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: DUR.ui, ease: EASE.cloth }}
              >
                {t.families[g.family]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <p className="t-micro tnum col-span-2 text-right md:col-span-4 lg:col-span-6" aria-hidden="true">
          <span ref={counter}>01</span>
          <span className="text-[var(--fg-2)]"> / {String(ITEMS.length).padStart(2, "0")}</span>
        </p>
        <div className="rail-progress col-span-full mt-4" aria-hidden="true">
          <div ref={progress} className="rail-progress-fill" />
        </div>
      </div>
      </div>
    </section>
  );
}

function RailItem({ p, clip, first, label, children }: { p: Product; clip: boolean; first: boolean; label: string; children: React.ReactNode }) {
  const photo = p.photos[0];
  const box = photo.box ?? { top: 0.12, bottom: 0.86, left: 0.1, right: 0.9, collar: 0.5 };
  const cx = box.collar * 100;
  return (
    <li className="rail-item relative shrink-0" data-first={first || undefined}>
      <button type="button" onClick={() => ui.openSheet(p.id)} aria-label={label} className="block w-full text-left">
        <span data-swing className="rail-swing block" style={{ transformOrigin: `${cx}% 0` }}>
          <svg className="rail-hook" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            {clip ? (
              <path
                d={`M${cx - 2.6} 7 A2.6 4.4 0 1 1 ${cx + 2.6} 6 Q${cx + 2.6} 11 ${cx} 14 L${cx} 30 M${box.left * 100 + 4} 30 L${box.right * 100 - 4} 30 M${box.left * 100 + 8} 30 L${box.left * 100 + 8} 40 M${box.right * 100 - 8} 30 L${box.right * 100 - 8} 40`}
              />
            ) : (
              <path d={`M${cx - 2.6} 7 A2.6 4.4 0 1 1 ${cx + 2.6} 6 Q${cx + 2.6} 11 ${cx} 14 L${cx} 40`} />
            )}
          </svg>
          <span className="rail-garment block" style={{ marginTop: `calc(${-box.top} * var(--item-h))` }}>
            <Photo photo={photo} alt="" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 70vw" className="aspect-[4/5] w-full" />
          </span>
        </span>
        <span className="rail-caption block" aria-hidden="true">
          {children}
        </span>
      </button>
    </li>
  );
}
