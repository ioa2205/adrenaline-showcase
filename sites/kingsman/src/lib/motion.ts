"use client";

// The one motion vocabulary for CSS, GSAP and Framer Motion.
//   reveal      0.9–1.2 s   soft expo-out        things arriving (lines, images, sections)
//   transition  0.6–0.8 s   weighted in-out      things moving between states (menu, sheets, cuts)
//   micro       0.2–0.3 s   quint-out            controls answering a touch
//   spring      physics     hangers, magnets, the bag
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

type Bezier = [number, number, number, number];

export const EASE = {
  /** Soft expo-out: reveals. */
  out: [0.16, 1, 0.3, 1] as Bezier,
  /** Weighted in-out: transitions, cuts. */
  inOut: [0.7, 0, 0.2, 1] as Bezier,
  /** Quint-out: micro-interactions. */
  ui: [0.22, 1, 0.36, 1] as Bezier,
  // v1 names kept for the shop components
  cloth: [0.16, 1, 0.3, 1] as Bezier,
  snap: [0.7, 0, 0.2, 1] as Bezier,
};

export const DUR = {
  micro: 0.24,
  ui: 0.6,
  move: 0.72,
  reveal: 1.05,
  slow: 1.2,
} as const;

export const SPRING = {
  soft: { type: "spring", stiffness: 160, damping: 24, mass: 1 },
  firm: { type: "spring", stiffness: 380, damping: 32, mass: 0.8 },
  bounce: { type: "spring", stiffness: 520, damping: 18, mass: 0.6 },
} as const;

let ready = false;
function setup() {
  if (ready || typeof window === "undefined") return;
  ready = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  ScrollTrigger.config({ ignoreMobileResize: true });
  CustomEase.create("out", EASE.out.join(","));
  CustomEase.create("inOut", EASE.inOut.join(","));
  CustomEase.create("ui", EASE.ui.join(","));
  // v1 names
  CustomEase.create("cloth", EASE.out.join(","));
  CustomEase.create("snap", EASE.inOut.join(","));
}
setup();

export { gsap, ScrollTrigger };

// ───────── Framer presets (used below pinned sections, where GSAP reveals can stall) ─────────

const VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;

/** Masked line: the parent must be `.mask`. */
export const lineReveal = (i = 0, delay = 0) =>
  ({
    initial: { y: "108%" },
    whileInView: { y: "0%" },
    viewport: VIEW,
    transition: { duration: DUR.reveal, ease: EASE.out, delay: delay + i * 0.07 },
  }) as const;

/** Image curtain: the frame opens from the bottom while the photo settles from 1.12. */
export const curtain = (delay = 0) =>
  ({
    initial: { clipPath: "inset(100% 0% 0% 0%)" },
    whileInView: { clipPath: "inset(0% 0% 0% 0%)" },
    viewport: VIEW,
    transition: { duration: DUR.slow, ease: EASE.inOut, delay },
  }) as const;
export const curtainImg = (delay = 0) =>
  ({
    initial: { scale: 1.14 },
    whileInView: { scale: 1 },
    viewport: VIEW,
    transition: { duration: DUR.slow + 0.4, ease: EASE.out, delay },
  }) as const;

export const fadeUp = (i = 0) =>
  ({
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEW,
    transition: { duration: DUR.reveal, ease: EASE.out, delay: i * 0.06 },
  }) as const;

/** v1 name used by the shop. */
export const reveal = fadeUp(0);

// ───────── Physics ─────────

/** Frame-rate independent exponential approach (lambda ≈ 1/time-constant). */
export const damp = (a: number, b: number, lambda: number, dt: number) => a + (b - a) * (1 - Math.exp(-lambda * dt));

/** Semi-implicit Euler spring step. Mutates and returns `s`. */
export function springStep(s: { x: number; v: number }, target: number, k: number, c: number, dt: number) {
  const h = Math.min(dt, 1 / 30);
  s.v += (-(s.x - target) * k - s.v * c) * h;
  s.x += s.v * h;
  return s;
}

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// ───────── Shared pointer (one listener for the whole page) ─────────

export const pointer = { x: -1, y: -1, active: false, fine: false };
if (typeof window !== "undefined") {
  pointer.fine = window.matchMedia("(pointer: fine)").matches;
  const on = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  };
  window.addEventListener("pointermove", on, { passive: true });
  window.addEventListener("pointerdown", on, { passive: true });
  document.addEventListener("pointerleave", () => (pointer.active = false));
}

/**
 * True while `el` is within `margin` of the viewport. Per-frame scenes skip their work otherwise,
 * so only what can be seen costs frame time.
 */
export function watchNear(el: Element, margin = "60% 0px", onFirst?: () => void) {
  const near = { on: false };
  let first = true;
  const io = new IntersectionObserver(
    ([e]) => {
      near.on = e.isIntersecting;
      if (near.on && first) {
        first = false;
        onFirst?.();
      }
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return { near, stop: () => io.disconnect() };
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
