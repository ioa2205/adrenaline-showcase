"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/scroll";
import { polygonCss, seamSources, signedDist, sportPolygon, type Seam, type Vec } from "@/lib/seam";
import { useLang } from "@/state/lang";

const A = 0.3; // seam lean, radians
const N: Vec = { x: Math.cos(A), y: -Math.sin(A) }; // points into the Sport side (right of the cut)
const T: Vec = { x: Math.sin(A), y: Math.cos(A) };

/** Edge points of the Sport region with a pinked (zig-zag) cut along the seam. */
function pinked(seam: Seam, w: number, h: number): Vec[] {
  const poly = sportPolygon(seam, w, h);
  const out: Vec[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    out.push(a);
    if (Math.abs(signedDist(seam, a.x, a.y)) < 0.5 && Math.abs(signedDist(seam, b.x, b.y)) < 0.5) {
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.floor(len / 5);
      for (let k = 1; k < steps; k++) {
        const t = k / steps;
        const off = k % 2 ? 2.2 : -2.2;
        out.push({ x: a.x + (b.x - a.x) * t + seam.N.x * off, y: a.y + (b.y - a.y) * t + seam.N.y * off });
      }
    }
  }
  return out;
}

const split = (s: string) => {
  const words = s.split(/[\s ]+/);
  return [words.slice(0, -1).join(" "), words[words.length - 1]];
};

/** The cut: scroll tears the Classic page along a seam and the Sport edition shows through. */
export function Cut() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const layerB = useRef<HTMLDivElement>(null);
  const brass = useRef<SVGLineElement>(null);
  const zig = useRef<SVGPolylineElement>(null);

  useEffect(() => {
    const el = section.current!;
    const box = stage.current!;
    const b = layerB.current!;
    const reduced = prefersReducedMotion();
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom" });
    let seam: Seam = { P: { x: 1e5, y: 0 }, N };
    const unreg = seamSources.add({ el: box, get: () => seam });

    let last = -1;
    let p = 0;
    const tick = () => {
      p += (st.progress - p) * (reduced ? 1 : 0.18);
      if (Math.abs(st.progress - p) < 1e-4) p = st.progress;
      const W = box.clientWidth;
      const H = box.clientHeight;
      const ext = (H / 2) * Math.tan(A) + 40;
      // Hold the clean page a moment, tear across, hold the dark page.
      const k = Math.min(1, Math.max(0, (p - 0.12) / 0.7));
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const x = W + ext - e * (W + 2 * ext);
      const key = Math.round(x * 4) + W * 1e4 + H;
      if (key === last) return;
      last = key;
      seam = { P: { x, y: H / 2 }, N };
      const poly = pinked(seam, W, H);
      b.style.clipPath = polygonCss(poly, W, H);
      // Two rows of stitches, sewn either side of the cut.
      const L = Math.hypot(W, H);
      const c = { x: x - N.x * 9, y: H / 2 - N.y * 9 };
      brass.current?.setAttribute("x1", String(c.x - T.x * L));
      brass.current?.setAttribute("y1", String(c.y - T.y * L));
      brass.current?.setAttribute("x2", String(c.x + T.x * L));
      brass.current?.setAttribute("y2", String(c.y + T.y * L));
      const pts: string[] = [];
      for (let s = -L, i = 0; s <= L; s += 3.5, i++) {
        const d = 10 + (i % 2 ? 3 : -3);
        pts.push(`${(x + N.x * d + T.x * s).toFixed(1)},${(H / 2 + N.y * d + T.y * s).toFixed(1)}`);
      }
      zig.current?.setAttribute("points", pts.join(" "));
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      unreg();
    };
  }, []);

  const [a1, a2] = split(t.cut.a);
  const [b1, b2] = split(t.cut.b);

  return (
    <section ref={section} id="cut" data-theme="classic" className="cut surface relative" aria-label={`${t.cut.a} ${t.cut.b}`}>
      <div ref={stage} className="cut-pin">
        <div className="cut-layer" aria-hidden="true">
          <div className="k-grid h-full grid-rows-[auto_1fr]">
            <p className="t-micro col-span-full flex justify-between pt-[calc(var(--nav-h)+24px)] text-[var(--accent-ink)]">
              <span>{t.edition.classic}</span>
              <span className="text-[var(--fg-2)]">Classic</span>
            </p>
            <p className="f-serif t-display col-span-full optical-l mt-[6svh] self-start">
              {a1}
              <br />
              {a2}
            </p>
          </div>
        </div>
        <div ref={layerB} data-theme="sport" className="cut-layer surface" aria-hidden="true" style={{ clipPath: "inset(0 0 100% 0)" }}>
          <div className="k-grid h-full grid-rows-[auto_1fr]">
            <p className="t-micro col-span-full flex justify-between pt-[calc(var(--nav-h)+24px)] text-[var(--accent-ink)]">
              <span>{t.edition.sport}</span>
              <span className="text-[var(--fg-2)]">Sport</span>
            </p>
            <p className="f-cond t-display col-span-full self-end pb-[calc(var(--m)+2svh)] text-right">
              {b1}
              <br />
              {b2}
            </p>
          </div>
        </div>
        <svg className="cut-stitches pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <line ref={brass} className="cut-brass" />
          <polyline ref={zig} className="cut-zig" />
        </svg>
      </div>
    </section>
  );
}
