"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import Lenis from "lenis";
import { getGsap } from "@/lib/gsap";

interface SmoothScrollContextValue {
  lockScroll: () => void;
  unlockScroll: () => void;
  scrollToHash: (hash: string) => void;
  scrollToTop: () => void;
  scrollToY: (y: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lockScroll: () => {},
  unlockScroll: () => {},
  scrollToHash: () => {},
  scrollToTop: () => {},
  scrollToY: () => {},
});

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const { gsap, ScrollTrigger } = getGsap();

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.0,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onNativeScroll = () => ScrollTrigger.update();
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Ensure pinned ScrollTrigger measurements stay sharp once webfonts finish loading
    let alive = true;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });
    }

    return () => {
      alive = false;
      window.removeEventListener("scroll", onNativeScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    if (lockCountRef.current === 1) {
      lenisRef.current?.stop();
      if (typeof document !== "undefined") {
        document.documentElement.classList.add("overflow-hidden");
        document.body.style.overflow = "hidden";
      }
    }
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      lenisRef.current?.start();
      if (typeof document !== "undefined") {
        document.documentElement.classList.remove("overflow-hidden");
        document.body.style.overflow = "";
      }
    }
  }, []);

  const scrollToHash = useCallback((hash: string) => {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    const id = hash.startsWith("#") ? hash.slice(1) : hash;
    const el = document.getElementById(id);
    if (!el) return;
    const isCoarseTouch = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarseTouch && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.2 });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (typeof window === "undefined") return;
    const isCoarseTouch = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarseTouch && lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const scrollToY = useCallback((y: number) => {
    if (typeof window === "undefined") return;
    const isCoarseTouch = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarseTouch && lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 1.2 });
    } else {
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  }, []);

  const value = useMemo(
    () => ({ lockScroll, unlockScroll, scrollToHash, scrollToTop, scrollToY }),
    [lockScroll, unlockScroll, scrollToHash, scrollToTop, scrollToY]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
