"use client";

/* eslint-disable @next/next/no-img-element -- hero stills are pre-cut (scripts/hero_media.py) */
import { useEffect, useRef, type MouseEvent } from "react";
import type { Dict } from "@/data/translations";
import { useLang } from "@/state/lang";
import { goTo } from "@/state/ui";
import { addScene, getRenderer, loadImage } from "@/gl/stage";
import { HeroScene, type Crop, type HeroFrame } from "@/gl/hero-scene";
import { clamp, damp, gsap, pointer, prefersReducedMotion, ScrollTrigger, springStep } from "@/lib/motion";
import { scrollState } from "@/lib/scroll";
import { coverCrop, polygonCss, seamSources, sportPoly, type Rect, type SeamShape, type Vec } from "@/lib/seam";

// The suit film is a 1280×720 triptych; the Sport still is 928×976.
const FILM = { w: 1280, h: 720 };
const FILM_PANELS = [
  { x: 5, y: 0, w: 404, h: 720 },
  { x: 438, y: 0, w: 403, h: 720 },
  { x: 873, y: 0, w: 402, h: 720 },
];
const SPORT = { w: 928, h: 976 };
const ZERO: Rect = { x: 0, y: 0, w: 0, h: 0 };

/**
 * The cover. The type is set twice, Classic ink and Sport bone; the bone copy is clipped by
 * the same seam the shader draws, so each word changes colour exactly where the cloth does.
 * The first paint is complete without JavaScript or WebGL: stills, type, a closed seam.
 */
export function Hero() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const layerB = useRef<HTMLDivElement>(null);

  useEffect(() => mountHero(root.current!, stage.current!, host.current!, layerB.current!), []);

  return (
    <section ref={root} id="top" data-section="top" data-theme="classic" aria-labelledby="hero-title" className="hero surface">
      <div ref={stage} className="hero-stage">
        <div ref={host} className="hero-gl" aria-hidden="true" />
        <Cover t={t} side="classic" />
        {/* A 2px sliver of the Sport still on first paint: it counts as painted before the seam opens (LCP) */}
        <div ref={layerB} data-theme="sport" aria-hidden="true" inert className="hero-layer hero-layer-b" style={{ clipPath: "inset(50% var(--m) calc(50% - 2px) calc(100% - var(--m) - 2px))" }}>
          <Cover t={t} side="sport" />
        </div>
      </div>
    </section>
  );
}

function Cover({ t, side }: { t: Dict; side: "classic" | "sport" }) {
  const live = side === "classic";
  const Title = live ? "h1" : "p";
  const jump = (id: "classic" | "sport") => (e: MouseEvent) => {
    e.preventDefault();
    goTo(id, id);
  };
  return (
    <div className={`hero-layer hero-grid k-grid ${live ? "" : "surface"}`}>
      <Title id={live ? "hero-title" : undefined} className="hero-title">
        <span className="hero-w1 f-didone" data-hero={live ? "w1" : undefined}>
          {t.hero.word1}
        </span>
        <span className="sr-only"> </span>
        <span className="hero-w2 f-cond" data-hero={live ? "w2" : undefined}>
          {t.hero.word2}
        </span>
      </Title>

      {[0, 1, 2].map((i) => (
        <div key={i} className={`hero-frame hero-c${i}`} data-frame={live ? `c${i}` : undefined}>
          {live && <img className="hero-img" src={`/media/classic-${i}.webp`} alt="" width={404} height={720} fetchPriority={i === 1 ? "high" : "low"} decoding="async" />}
        </div>
      ))}
      <div className="hero-frame hero-s" data-frame={live ? "s" : undefined}>
        {!live && <img className="hero-img" src="/media/sport-hero.webp" alt="" width={928} height={976} decoding="async" />}
      </div>

      <a href="#classic" onClick={live ? jump("classic") : undefined} tabIndex={live ? undefined : -1} className="hero-link hero-link-c" data-magnetic>
        <span className="f-didone hero-link-name">Classic</span>
        <span className="t-small hero-link-line">{t.hero.classicLine}</span>
      </a>
      <a href="#sport" onClick={live ? jump("sport") : undefined} tabIndex={live ? undefined : -1} className="hero-link hero-link-s" data-magnetic>
        <span className="f-cond hero-link-name">Sport</span>
        <span className="t-small hero-link-line">{t.hero.sportLine}</span>
      </a>
    </div>
  );
}

type Geo = { W: number; H: number; x0: number; x1: number; panels: Rect[]; panelSrc: Crop[]; sport: Rect; sportSrc: Crop; L: number };

function measure(stage: HTMLElement): Geo {
  const box = stage.getBoundingClientRect();
  const rel = (el: Element | null): Rect => {
    if (!el) return ZERO;
    const r = el.getBoundingClientRect();
    if (r.width === 0) return ZERO;
    return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
  };
  const q = (s: string) => rel(stage.querySelector(s));
  const W = box.width;
  const H = box.height;
  const panels = [0, 1, 2].map((i) => q(`[data-frame="c${i}"]`));
  const panelSrc = panels.map((r, i) => coverCrop(r, FILM, FILM_PANELS[i], { x: 0.5, y: 0.06 }));
  const sport = q('[data-frame="s"]');
  const sportSrc = coverCrop(sport, SPORT, undefined, { x: 0.5, y: 0.4 });

  // The seam threads the gutter between the last visible Classic frame and the Sport frame…
  const lastC = [...panels].reverse().find((r) => r.w > 0) ?? ZERO;
  const G: Vec = { x: (lastC.x + lastC.w + sport.x) / 2, y: sport.y + sport.h / 2 };
  // …and, when both words sit on one line, the gap between them ("\"); otherwise it leans "/".
  const w1 = q('[data-hero="w1"]');
  const w2 = q('[data-hero="w2"]');
  let k = -0.14;
  if (Math.abs(w1.y + w1.h / 2 - (w2.y + w2.h / 2)) < 8 && w2.x > w1.x + w1.w) {
    const Q = { x: (w1.x + w1.w + w2.x) / 2, y: w1.y + w1.h * 0.55 };
    k = clamp((G.x - Q.x) / Math.max(1, G.y - Q.y), -0.05, 0.4);
  }
  const x0 = G.x + k * (0 - G.y);
  const x1 = G.x + k * (H - G.y);
  return { W, H, x0, x1, panels, panelSrc, sport, sportSrc, L: Math.hypot(H, x1 - x0) };
}

function mountHero(section: HTMLElement, stage: HTMLElement, host: HTMLElement, layerB: HTMLElement) {
  const reduced = prefersReducedMotion();
  let geo = measure(stage);
  let disposed = false;
  let scene: HeroScene | null = null;
  let video: HTMLVideoElement | null = null;
  let visible = true;
  let lastClip = "";
  let painted = false;

  const st = { zip: reduced ? 1 : 0, sewn: reduced ? 1e5 : 0, fade: 1, settle: reduced ? 0 : 1, close: 0, closeT: 0, pull: 0 };
  const bend = { x: 0, v: 0 };
  let bendY = geo.H / 2;
  let bendTarget = 0;
  let touching = false;

  const shape = (): SeamShape => ({
    W: geo.W,
    H: geo.H,
    x0: geo.x0,
    x1: geo.x1,
    bendY,
    bendAmp: bend.x,
    bendW: Math.max(120, geo.H * 0.22),
    zip: st.zip,
    close: st.close,
  });
  let current = shape();
  const unregister = seamSources.add({ el: stage, get: () => [sportPoly(current, 18)] });

  // Opening: the seam unpicks from the top down, then the two threads are sewn along it.
  const intro = gsap.timeline({ paused: reduced });
  if (!reduced) {
    intro.to(st, { zip: 1, duration: 1.5, ease: "out" }, 0.2);
    intro.to(st, { sewn: () => geo.L + 40, duration: 1.4, ease: "inOut" }, 0.75);
    intro.fromTo(st, { settle: 1 }, { settle: 0, duration: 2.2, ease: "out" }, 0);
  }

  const track = reduced
    ? null
    : ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => void (st.closeT = self.progress),
      });

  // Pointer and finger pull the seam like cloth under a fingertip.
  const pull = (x: number, y: number) => {
    const r = stage.getBoundingClientRect();
    const ly = y - r.top;
    if (ly < 0 || ly > r.height) return void (bendTarget = 0);
    bendY = ly;
    const base = geo.x0 + (geo.x1 - geo.x0) * (ly / geo.H);
    const dx = x - r.left - base;
    bendTarget = clamp(dx, -260, 260) * 0.32 * Math.exp(-Math.abs(dx) / 420);
  };
  const onTouch = (e: TouchEvent) => {
    const p = e.touches[0];
    if (!p) return;
    touching = true;
    pull(p.clientX, p.clientY);
  };
  const onTouchEnd = () => {
    touching = false;
    bendTarget = 0;
  };
  if (!reduced) {
    stage.addEventListener("touchstart", onTouch, { passive: true });
    stage.addEventListener("touchmove", onTouch, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
  }

  let pendingStart: (() => void) | null = null;
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && pendingStart) {
      const go = pendingStart;
      pendingStart = null;
      go();
    }
    if (!video) return;
    if (visible) video.play().catch(() => {});
    else video.pause();
  });
  io.observe(stage);

  const ro = new ResizeObserver(() => {
    geo = measure(stage);
    scene?.resize(geo.W, geo.H);
  });
  ro.observe(stage);
  stage.querySelectorAll("[data-hero],[data-frame]").forEach((el) => ro.observe(el));

  const frame = (): HeroFrame => ({
    seam: current,
    panels: geo.panels,
    panelSrc: geo.panelSrc,
    sport: geo.sport,
    sportSrc: geo.sportSrc,
    sewn: st.sewn,
    fade: st.fade,
    zoom: 1 + 0.05 * st.settle + 0.07 * st.close,
    pull: st.pull,
  });

  let lastHp = "";
  const tick = (_t: number, ms: number) => {
    // Off-screen the cover costs nothing: no spring, no clip, no style writes.
    if (!visible) return;
    const dt = Math.min(ms, 64) / 1000;
    if (!reduced) {
      if (pointer.fine && !touching) {
        if (pointer.active) pull(pointer.x, pointer.y);
        else bendTarget = 0;
      }
      springStep(bend, bendTarget, 70, 9, dt);
      st.close = damp(st.close, st.closeT, 9, dt);
      // scroll speed tugs the cloth sideways
      const v = clamp(scrollState.v / 2400, -1, 1);
      st.pull = damp(st.pull, v * 10, 6, dt);
    }
    current = shape();
    const hp = st.close.toFixed(4);
    if (hp !== lastHp) {
      lastHp = hp;
      stage.style.setProperty("--hp", hp);
    }
    if (painted) {
      const clip = polygonCss(sportPoly(current));
      if (clip !== lastClip) {
        layerB.style.clipPath = clip;
        lastClip = clip;
      }
    }
  };
  gsap.ticker.add(tick);

  const unscene = { fn: null as null | (() => void) };
  // Wait for the first paint, then start the intro; WebGL compiles in an idle moment after.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      painted = true;
      intro.play();
      const idle = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      const later = () => new Promise<void>((ok) => (idle ? idle(() => ok(), { timeout: 900 }) : setTimeout(ok, 0)));
      // Three separate idle tasks — create the context, compile, upload — never one long freeze.
      const start = () =>
        Promise.all([loadImage("/media/classic-poster.webp"), loadImage("/media/sport-hero.webp"), later().then(() => getRenderer())])
          .then(async ([poster, sport, r]) => {
            if (disposed || !r) return;
            await later();
            if (disposed) return;
            scene = new HeroScene(poster, sport);
            await scene.warm(r);
            if (disposed) return;
            const off = addScene({
              host,
              init: () => {},
              resize: (w, h) => scene?.resize(w, h),
              render: (r) => {
                // keep the canvas out of the way until its first frame matches the DOM
                scene?.render(r, frame());
                if (!stage.dataset.gl) requestAnimationFrame(() => (stage.dataset.gl = "on"));
              },
              dispose: () => scene?.dispose(),
            });
            if (!off) return;
            unscene.fn = off;
            const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
            if (reduced || saveData) return;
            const v = document.createElement("video");
            v.muted = true;
            v.loop = true;
            v.playsInline = true;
            v.preload = "auto";
            v.setAttribute("muted", "");
            v.setAttribute("playsinline", "");
            v.src = "/media/classic.mp4";
            v.addEventListener("playing", () => !disposed && scene?.setClassic(v), { once: true });
            video = v;
            if (visible) v.play().catch(() => {});
          })
          .catch(() => {
            /* stills failed: the DOM cover stays */
          });
      // Only build the cover's WebGL while the cover is on screen: a visitor already reading
      // further down never pays for it mid-swipe.
      const kick = () => (idle ? idle(start, { timeout: 900 }) : setTimeout(start, 120));
      const whenSeen = () => (visible ? kick() : (pendingStart = kick));
      if (idle) idle(whenSeen, { timeout: 900 });
      else setTimeout(whenSeen, 120);
    }),
  );

  return () => {
    disposed = true;
    gsap.ticker.remove(tick);
    intro.kill();
    track?.kill();
    io.disconnect();
    ro.disconnect();
    stage.removeEventListener("touchstart", onTouch);
    stage.removeEventListener("touchmove", onTouch);
    stage.removeEventListener("touchend", onTouchEnd);
    unregister();
    unscene.fn?.();
    video?.pause();
    video?.removeAttribute("src");
    video?.load();
  };
}
