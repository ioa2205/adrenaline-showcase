"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RAIL_GROUPS, product, type Product } from "@/data/catalog";
import { money } from "@/lib/format";
import { DUR, EASE, ScrollTrigger, damp, gsap, pointer, prefersReducedMotion, watchNear } from "@/lib/motion";
import { anchors } from "@/lib/scroll";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";
import { ui } from "@/state/ui";
import { Photo } from "@/components/ui/Photo";

const ITEMS = RAIL_GROUPS.flatMap((g, gi) => g.ids.map((id) => ({ p: product(id), group: gi, family: g.family })));
const FIRST = RAIL_GROUPS.map((g) => ITEMS.findIndex((i) => i.family === g.family));
const DEG = Math.PI / 180;

/**
 * Fifteen pieces on one brass rail. Vertical scroll drives the rail sideways (pinned on every
 * screen size) with inertia; each hanger is a damped spring fed by the rail's speed, so the
 * cloth leans as the rail moves, overshoots when it stops, and settles.
 */
export function Rail() {
  const { lang, t } = useLang();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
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
    const measure = () => {
      travel = Math.max(1, tr.scrollWidth - document.documentElement.clientWidth);
      step = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 1;
      el.style.setProperty("--pin", `${Math.round(travel * 0.72)}px`);
    };
    measure();

    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onRefreshInit: measure });

    FIRST.forEach((index, gi) => {
      anchors.set(`rail:${RAIL_GROUPS[gi].family}`, () => {
        const f = Math.min(1, (index * step) / travel);
        return st.start + f * (st.end - st.start) + 1;
      });
    });

    const th = swings.map(() => 0);
    const om = swings.map(() => 0);
    const stiff = swings.map((_, i) => 64 + ((i * 7) % 5) * 7);
    let x = 0;
    let lastGroup = 0;
    let lastIdx = -1;
    let lastPx = pointer.x;

    // Off-screen photos on a sideways track never meet lazy-loading's trigger in time: load them
    // all as the rail approaches. Off-screen, the rail does no per-frame work at all.
    const { near, stop } = watchNear(el, "100% 0px", () => tr.querySelectorAll("img").forEach((img) => (img.loading = "eager")));

    const tick = (_time: number, ms: number) => {
      if (!near.on) return;
      const dt = Math.min(ms, 48) / 1000;
      const target = -st.progress * travel;
      const nx = reduced ? target : damp(x, target, 7, dt);
      const vx = (nx - x) / Math.max(dt, 1e-3);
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
      // the pointer brushing past a garment gives it a nudge
      const pvx = pointer.fine ? (pointer.x - lastPx) / Math.max(dt, 1e-3) : 0;
      lastPx = pointer.x;
      const lean = Math.max(-6 * DEG, Math.min(6 * DEG, vx * 0.00012));
      for (let i = 0; i < swings.length; i++) {
        let a = stiff[i] * (lean - th[i]) - 5.2 * om[i];
        if (pvx && swings[i].matches(":hover")) a += Math.max(-40, Math.min(40, pvx * 0.012));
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
      stop();
      ro.disconnect();
      st.kill();
      FIRST.forEach((_, gi) => anchors.delete(`rail:${RAIL_GROUPS[gi].family}`));
      unreg();
    };
  }, []);

  const g = RAIL_GROUPS[group];

  return (
    <section ref={section} id="rail" data-section="rail" tabIndex={-1} data-theme="classic" className="rail surface" aria-label={t.rail.label}>
      <div className="rail-pin">
        <div className="rail-head k-grid">
          <h2 className="rail-title f-didone">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={g.family} className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} exit={{ y: "-105%" }} transition={{ duration: DUR.move, ease: EASE.inOut }}>
                {t.families[g.family]}
              </motion.span>
            </AnimatePresence>
          </h2>
          <p className="rail-count t-micro tnum" aria-hidden="true">
            <span ref={counter}>01</span>
            <span className="text-[var(--fg-2)]"> / {String(ITEMS.length).padStart(2, "0")}</span>
          </p>
        </div>

        <div className="rail-stage">
          <div className="rail-rod" aria-hidden="true" />
          <ol ref={track} className="rail-track">
            {ITEMS.map((it) => (
              <RailItem key={it.p.id} p={it.p} clip={it.family === "trousers"}>
                <span className="t-small block rail-name">{it.p.name[lang]}</span>
                <span className="t-small tnum block text-[var(--fg-2)]">{it.p.price != null ? money(it.p.price, lang) : t.product.priceTodo}</span>
              </RailItem>
            ))}
          </ol>
        </div>

        <div className="rail-foot k-pad" aria-hidden="true">
          <span className="rail-progress">
            <span ref={progress} className="rail-progress-fill" />
          </span>
        </div>
      </div>
    </section>
  );
}

function RailItem({ p, clip, children }: { p: Product; clip: boolean; children: ReactNode }) {
  const photo = p.photos[0];
  const box = photo.box ?? { top: 0.12, bottom: 0.86, left: 0.1, right: 0.9, collar: 0.5 };
  const cx = box.collar * 100;
  return (
    <li className="rail-item">
      <button type="button" onClick={() => ui.openSheet(p.id)} className="rail-btn" data-cursor="view">
        <span data-swing className="rail-swing" style={{ transformOrigin: `${cx}% 0` }}>
          <svg className="rail-hook" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            {clip ? (
              <path
                d={`M${cx - 2.6} 7 A2.6 4.4 0 1 1 ${cx + 2.6} 6 Q${cx + 2.6} 11 ${cx} 14 L${cx} 30 M${box.left * 100 + 4} 30 L${box.right * 100 - 4} 30 M${box.left * 100 + 8} 30 L${box.left * 100 + 8} 40 M${box.right * 100 - 8} 30 L${box.right * 100 - 8} 40`}
              />
            ) : (
              <path d={`M${cx - 2.6} 7 A2.6 4.4 0 1 1 ${cx + 2.6} 6 Q${cx + 2.6} 11 ${cx} 14 L${cx} 40`} />
            )}
          </svg>
          <span className="rail-garment" style={{ marginTop: `calc(${-box.top} * var(--item-h))` }}>
            <Photo photo={photo} alt="" sizes="(min-width: 1024px) 26vw, (min-width: 768px) 40vw, 64vw" className="aspect-[4/5] w-full" />
          </span>
        </span>
        <span className="rail-caption">
          {children}
        </span>
      </button>
    </li>
  );
}
