"use client";

import type Lenis from "lenis";
import { ScrollTrigger } from "./motion";

export { prefersReducedMotion } from "./motion";

let lenis: Lenis | null = null;
let locks = 0;

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

/** Shared scroll position and velocity (px/s), measured from real positions: works for wheel and touch. */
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

/** Instant jump (used under the seam wipe, so long pinned distances are never scrubbed through). */
export function jumpTo(target: HTMLElement | number, offset = 0) {
  const y = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
  ScrollTrigger.update();
}

/**
 * Keeps the reader in place while the page re-lays out (language switch): remembers which
 * section sits under the middle of the screen and how far into it, then restores that.
 */
export function holdPosition(): () => void {
  const mid = window.innerHeight / 2;
  const sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];
  const at = sections.find((s) => {
    const r = s.getBoundingClientRect();
    return r.top <= mid && r.bottom > mid;
  });
  if (!at) return () => {};
  const r = at.getBoundingClientRect();
  const ratio = (mid - r.top) / Math.max(1, r.height);
  return () => {
    const r2 = at.getBoundingClientRect();
    const y = window.scrollY + r2.top + ratio * r2.height - mid;
    jumpTo(Math.max(0, y));
  };
}
