"use client";

// Drives the hero: measures the DOM grid, places the seam, runs the intro, the pinned
// scroll close and the pointer nudge, renders the shader and clips the Sport text layer.
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/scroll";
import { closeDistance, coverCrop, polygonCss, seamSources, shift, sportPolygon, type Rect, type Seam } from "@/lib/seam";
import { createHeroRenderer, type Crop, type HeroRenderer } from "./renderers";

// The studio film is a 1280×720 triptych: three panels separated by black bars.
const FILM = { w: 1280, h: 720 };
const FILM_PANELS = [
  { x: 5, y: 0, w: 404, h: 720 },
  { x: 438, y: 0, w: 403, h: 720 },
  { x: 873, y: 0, w: 402, h: 720 },
];
const SPORT = { w: 928, h: 976 };

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

type Geo = {
  W: number;
  H: number;
  panels: Rect[];
  panelSrc: Crop[];
  sportRect: Rect;
  sportSrc: Crop;
  rest: Seam;
  close: number;
  L: number;
};

const ZERO: Rect = { x: 0, y: 0, w: 0, h: 0 };

function measure(section: HTMLElement): Geo {
  const box = section.getBoundingClientRect();
  const rel = (el: Element | null): Rect => {
    if (!el) return ZERO;
    const r = el.getBoundingClientRect();
    return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
  };
  const q = (k: string) => rel(section.querySelector(`[data-hero="${k}"]`));
  const W = box.width;
  const H = box.height;
  const panels = [0, 1, 2].map((i) => rel(section.querySelector(`[data-panel="${i}"]`)));
  const panelSrc = panels.map((r, i) => coverCrop(r, FILM, FILM_PANELS[i], { x: 0.5, y: 0.08 }));
  const sportRect = panels[2];
  const sportSrc = coverCrop(sportRect, SPORT, undefined, { x: 0.5, y: 0.45 });

  // Pivot: centre of the gutter between the last two panels, half way down.
  const B = panels[1];
  const C = panels[2];
  const pivot = { x: (B.x + B.w + C.x) / 2, y: C.y + C.h / 2 };

  const w1 = q("w1");
  const w2 = q("w2");
  const sameLine = Math.abs(w1.y + w1.h / 2 - (w2.y + w2.h / 2)) < 8;
  // Desktop: the seam leans "\" and threads the gap between the two words.
  // Phone and tablet: the words stack, so it leans "/" and cuts through them.
  let a = -0.24;
  if (sameLine) {
    const Q = { x: (w1.x + w1.w + w2.x) / 2, y: w1.y + w1.h / 2 };
    a = Math.min(0.42, Math.max(0.12, Math.atan2(pivot.x - Q.x, pivot.y - Q.y)));
  }
  // Keep the edition captions whole: Classic left of the seam, Sport right of it.
  const cc = q("cc");
  const cs = q("cs");
  const xAt = (ang: number, y: number) => pivot.x + Math.tan(ang) * (y - pivot.y);
  const fits = (ang: number) =>
    [cc.y, cc.y + cc.h].every((y) => cc.w === 0 || xAt(ang, y) > cc.x + cc.w + 12) &&
    [cs.y, cs.y + cs.h].every((y) => cs.w === 0 || xAt(ang, y) < cs.x - 12);
  for (let i = 0; i < 20 && !fits(a) && Math.abs(a) > 0.1; i++) a -= Math.sign(a) * 0.02;

  const rest: Seam = { P: pivot, N: { x: Math.cos(a), y: -Math.sin(a) } };
  return { W, H, panels, panelSrc, sportRect, sportSrc, rest, close: closeDistance(rest, W, H), L: Math.hypot(W, H) };
}

/**
 * `section` is the tall scroll track; `stage` is its sticky, viewport-sized child that holds
 * the canvas and both copy layers. Sticky (not a JS pin) keeps mobile scrolling native and
 * never reports a layout shift.
 */
export function mountHero(section: HTMLElement, stage: HTMLElement, host: HTMLElement, layerB: HTMLElement) {
  const reduced = prefersReducedMotion();
  const fine = window.matchMedia("(pointer: fine)").matches;
  let geo = measure(stage);
  let renderer: HeroRenderer | null = null;
  let video: HTMLVideoElement | null = null;
  let playing = false;
  let visible = true;
  let dirty = true;
  let disposed = false;
  let lastClip = "";

  // Animated state. `intro` is the seam offset of the opening sweep (closed → rest).
  const st = { intro: reduced ? 0 : 1, fade: reduced ? 1 : 0, open: reduced ? 1 : 0, p: 0, pTarget: 0, nudge: 0, nudgeTarget: 0, pull: 0, last: 0 };
  let seam: Seam = shift(geo.rest, geo.close);

  const offset = () => {
    const s0 = st.intro * geo.close;
    return s0 + (geo.close - s0) * st.p + st.nudge * (1 - st.p);
  };

  const unregister = seamSources.add({ el: stage, get: () => seam });

  // Opening: the Sport side is cut in, then both seams are sewn top to bottom.
  const tl = gsap.timeline({ paused: true });
  if (!reduced) {
    tl.to(st, { intro: 0, duration: 1.4, ease: "snap", onUpdate: () => void (dirty = true) }, 0.25);
    tl.to(st, { open: 1, duration: 1.6, ease: "cloth", onUpdate: () => void (dirty = true) }, 0.95);
  }

  const track = reduced
    ? null
    : ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          st.pTarget = self.progress;
        },
      });

  const io = new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      if (!video) return;
      if (visible) video.play().catch(() => {});
      else video.pause();
    },
    { rootMargin: "64px" },
  );
  io.observe(stage);

  const ro = new ResizeObserver(() => {
    geo = measure(stage);
    renderer?.setSize(geo.W, geo.H);
    dirty = true;
  });
  ro.observe(stage);
  stage.querySelectorAll("[data-hero]").forEach((el) => ro.observe(el));

  const onPointer = (e: PointerEvent) => {
    st.nudgeTarget = (e.clientX / window.innerWidth - 0.5) * 28;
  };
  if (fine && !reduced) window.addEventListener("pointermove", onPointer, { passive: true });

  // The Sport copy of the cover paints a 1px sliver in the first frame (set in Hero.tsx), so the
  // browser records its words as already painted; revealing them later is then not a new LCP.
  let painted = false;
  const tick = (_t: number, dt: number) => {
    const k = 1 - Math.pow(0.001, Math.min(dt, 64) / 1000); // ~frame-rate independent lerp
    const p = st.p + (st.pTarget - st.p) * Math.min(1, k * 14);
    const n = st.nudge + (st.nudgeTarget - st.nudge) * Math.min(1, k * 4);
    if (Math.abs(p - st.p) > 1e-4 || Math.abs(n - st.nudge) > 0.01) dirty = true;
    st.p = Math.abs(p - st.pTarget) < 1e-4 ? st.pTarget : p;
    st.nudge = n;

    const off = offset();
    const pullTarget = Math.max(-14, Math.min(14, (off - st.last) * 0.9));
    st.pull += (pullTarget - st.pull) * 0.2;
    if (Math.abs(st.pull) > 0.02) dirty = true;
    st.last = off;

    if (!dirty && !(playing && visible)) return;
    dirty = false;
    seam = shift(geo.rest, off);

    const clip = polygonCss(sportPolygon(seam, geo.W, geo.H), geo.W, geo.H);
    if (painted && clip !== lastClip) {
      layerB.style.clipPath = clip;
      lastClip = clip;
    }
    renderer?.render({
      W: geo.W,
      H: geo.H,
      panels: geo.panels,
      panelSrc: geo.panelSrc,
      sportRect: geo.sportRect,
      sportSrc: geo.sportSrc,
      seam,
      pull: reduced ? 0 : st.pull,
      open: -geo.L + st.open * 2 * geo.L,
      fade: st.fade,
    });
  };
  gsap.ticker.add(tick);

  // The page paints its type first; compiling the shader waits for an idle moment after that
  // first frame, so it never holds up the first paint (LCP) on slower phones.
  const afterFirstPaint = new Promise<void>((resolve) =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        painted = true;
        dirty = true;
        const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
        if (ric) ric(() => resolve(), { timeout: 700 });
        else setTimeout(resolve, 60);
      }),
    ),
  );
  Promise.all([loadImage("/media/classic-poster.webp"), loadImage("/media/sport-hero.webp"), afterFirstPaint])
    .then(([poster, sport]) => {
      if (disposed) return;
      renderer = createHeroRenderer(host, sport, poster);
      renderer.setSize(geo.W, geo.H);
      dirty = true;
      tick(0, 16); // first frame in the same task: never a blank canvas
      if (!reduced) gsap.to(st, { fade: 1, duration: 0.9, ease: "ui", onUpdate: () => void (dirty = true) });
      tl.play();
      if (reduced) return;
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (saveData) return;
      const v = document.createElement("video");
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = "auto";
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.src = "/media/classic.mp4";
      v.addEventListener(
        "playing",
        () => {
          if (disposed || !renderer) return;
          renderer.setClassic(v);
          playing = true;
        },
        { once: true },
      );
      video = v;
      if (visible) v.play().catch(() => {});
    })
    .catch(() => {
      // Images failed: the seam stays shut and the cover stays typographic (all Classic).
    });

  return {
    dispose() {
      disposed = true;
      gsap.ticker.remove(tick);
      tl.kill();
      track?.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      unregister();
      video?.pause();
      video?.removeAttribute("src");
      video?.load();
      renderer?.dispose();
    },
  };
}
