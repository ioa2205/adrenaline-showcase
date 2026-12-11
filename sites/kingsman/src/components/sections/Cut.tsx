"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger, clamp, damp, gsap, prefersReducedMotion, watchNear } from "@/lib/motion";
import { polygonCss, seamSources, type Vec } from "@/lib/seam";
import { useLang } from "@/state/lang";

const smooth = (x: number) => x * x * (3 - 2 * x);
// Fixed fray: the same tear every time (seeded), never Math.random on render.
const FRAY = Array.from({ length: 64 }, (_, i) => {
  const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
});

/**
 * Classic → Sport. Scroll tears the chalk page from the top down along a frayed line;
 * the graphite page underneath is already there.
 */
export function Cut() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const under = useRef<HTMLDivElement>(null);
  const edges = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = section.current!;
    const box = stage.current!;
    const reduced = prefersReducedMotion();
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom" });
    let gap: Vec[] = [];
    let k = 0;
    const unreg = seamSources.add({ el: box, get: () => (k < 0.002 ? "classic" : k > 0.998 ? "sport" : [gap]) });

    let p = 0;
    let lastKey = "";
    const { near, stop } = watchNear(el);
    const tick = (_t: number, ms: number) => {
      if (!near.on) return;
      p = reduced ? st.progress : damp(p, st.progress, 8, Math.min(ms, 48) / 1000);
      k = reduced ? (p > 0.5 ? 1 : 0) : clamp((p - 0.12) / 0.72, 0, 1);
      const W = box.clientWidth;
      const H = box.clientHeight;
      const key = `${k.toFixed(4)}:${W}:${H}`;
      if (key === lastKey) return;
      lastKey = key;

      const n = 28;
      const L: Vec[] = [];
      const R: Vec[] = [];
      for (let i = 0; i <= n; i++) {
        const y = (i / n) * H;
        const ex = W * (0.56 - 0.12 * (y / H)) + FRAY[i] * Math.min(16, W * 0.025);
        const g = smooth(clamp(k * 1.7 - (y / H) * 0.7, 0, 1));
        L.push({ x: ex - g * (ex + 60), y });
        R.push({ x: ex + g * (W - ex + 60), y });
      }
      gap = [...L, ...R.slice().reverse()];
      left.current!.style.clipPath = polygonCss([{ x: -2, y: -2 }, ...L.map((v, i) => (i === 0 ? { x: v.x, y: -2 } : i === n ? { x: v.x, y: H + 2 } : v)), { x: -2, y: H + 2 }]);
      right.current!.style.clipPath = polygonCss([...R.map((v, i) => (i === 0 ? { x: v.x, y: -2 } : i === n ? { x: v.x, y: H + 2 } : v)), { x: W + 2, y: H + 2 }, { x: W + 2, y: -2 }]);
      if (!reduced) {
        left.current!.style.transform = `rotate(${(-k * 2.2).toFixed(3)}deg)`;
        right.current!.style.transform = `rotate(${(k * 2.2).toFixed(3)}deg)`;
        under.current!.style.transform = `scale(${(0.94 + k * 0.06).toFixed(4)})`;
      }
      const d = (pts: Vec[]) => `M${pts.map((v) => `${v.x.toFixed(1)} ${v.y.toFixed(1)}`).join("L")}`;
      edges.current?.setAttribute("d", k > 0.002 && k < 0.998 ? `${d(L)}${d(R)}` : "");
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      stop();
      st.kill();
      unreg();
    };
  }, []);

  const sheet = (
    <div className="cut-sheet k-grid" aria-hidden="true">
      <p className="cut-a f-didone">{t.cut.a}</p>
    </div>
  );

  return (
    <section ref={section} id="cut" data-section="cut" data-theme="classic" className="cut" aria-label={`${t.cut.a} ${t.cut.b}`}>
      <div ref={stage} className="cut-pin">
        <div data-theme="sport" className="cut-under surface">
          <div ref={under} className="cut-under-in k-grid" aria-hidden="true">
            <p className="cut-b f-cond">{t.cut.b}</p>
          </div>
        </div>
        <div ref={left} className="cut-half surface" style={{ transformOrigin: "0 0" }}>
          {sheet}
        </div>
        <div ref={right} className="cut-half surface" style={{ transformOrigin: "100% 0", clipPath: "inset(0 0 0 100%)" }}>
          {sheet}
        </div>
        <svg className="cut-edges" aria-hidden="true">
          <path ref={edges} />
        </svg>
      </div>
    </section>
  );
}
