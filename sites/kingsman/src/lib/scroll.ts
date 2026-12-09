"use client";

import type Lenis from "lenis";
import { ScrollTrigger } from "./gsap";

let lenis: Lenis | null = null;
let locks = 0;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

/** Shared scroll velocity (px/s), measured from real scroll positions so it works for wheel and touch. */
export const scrollState = { y: 0, v: 0 };

export function lockScroll(lock: boolean) {
  locks = Math.max(0, locks + (lock ? 1 : -1));
  const locked = locks > 0;
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/** Scroll positions inside pinned sections (e.g. a rail group), registered by the section. */
export const anchors = new Map<string, () => number>();

/** Instant jump (used under the seam wipe, so the long pinned distance is never scrubbed through). */
export function jumpTo(target: HTMLElement | number, offset = 0) {
  const y = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
  ScrollTrigger.update();
}

export function smoothTo(y: number) {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (lenis && !coarse) lenis.scrollTo(y, { duration: 1.2, force: true });
  else window.scrollTo({ top: y, behavior: "smooth" });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
