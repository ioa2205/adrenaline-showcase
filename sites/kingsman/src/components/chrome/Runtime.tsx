"use client";

import { useEffect, useSyncExternalStore } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/motion";
import { prefersReducedMotion, scrollState, setLenis } from "@/lib/scroll";
import { useLang } from "@/state/lang";

const noop = () => () => {};

/** Smooth scroll, one shared ticker, scroll velocity, and re-measuring when fonts or copy change. */
export function Runtime() {
  const { lang } = useLang();
  const grid = useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).has("grid"),
    () => false,
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    // Touch keeps native scrolling (never trapped); wheels get Lenis.
    const lenis = reduced || coarse ? null : new Lenis({ autoRaf: false, smoothWheel: true, lerp: 0.11, anchors: false });
    setLenis(lenis);
    lenis?.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onScroll = () => ScrollTrigger.update();
    window.addEventListener("scroll", onScroll, { passive: true });

    let lastY = window.scrollY;
    let lastT = performance.now();
    const measure = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dt = Math.max(8, now - lastT);
      const v = ((y - lastY) / dt) * 1000;
      scrollState.v += (v - scrollState.v) * 0.25;
      if (Math.abs(scrollState.v) < 0.5) scrollState.v = 0;
      scrollState.y = y;
      lastY = y;
      lastT = now;
    };
    gsap.ticker.add(measure);

    // Pinned tracks read their scroll range from the layout above them, so re-measure whenever the
    // page's height really changes (fonts, filters, late images), not only once at load: "load"
    // can fire before this effect runs, which left the ranges stale under reduced motion.
    let frame = 0;
    let lastH = -1;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        lastH = document.body.offsetHeight;
        ScrollTrigger.refresh();
      });
    };
    const onResize = () => {
      if (Math.abs(document.body.offsetHeight - lastH) >= 1) refresh();
    };
    const heightWatch = new ResizeObserver(onResize);
    heightWatch.observe(document.body);
    document.fonts?.ready.then(refresh);
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });

    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.remove(measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", refresh);
      heightWatch.disconnect();
      cancelAnimationFrame(frame);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  if (!grid) return null;
  return (
    <div className="grid-overlay k-grid" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className={i >= 4 ? (i >= 8 ? "hidden lg:block" : "hidden md:block") : undefined} />
      ))}
    </div>
  );
}
