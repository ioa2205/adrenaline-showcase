"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";
import { getGsap } from "@/lib/gsap";

interface SmoothScrollContextValue {
  lockScroll: () => void;
  unlockScroll: () => void;
  scrollToHash: (hash: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lockScroll: () => {},
  unlockScroll: () => {},
  scrollToHash: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  const lockScroll = useCallback(() => {
    lockCountRef.current += 1;
    lenisRef.current?.stop();
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }
  }, []);

  const unlockScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      if (typeof document !== "undefined") {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      }
      lenisRef.current?.start();
    }
  }, []);

  const scrollToHash = useCallback((hash: string) => {
    if (!hash || hash === "#") return;
    const target = document.querySelector(hash);
    if (!(target instanceof HTMLElement)) return;
    const isCoarseTouch = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarseTouch && lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.2 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const onNativeScroll = () => ScrollTrigger.update();
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (target instanceof HTMLElement) {
        e.preventDefault();
        scrollToHash(hash);
      }
    };

    document.addEventListener("click", onAnchorClick);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("scroll", onNativeScroll);
      document.removeEventListener("click", onAnchorClick);
      if (tickerFn) {
        gsap.ticker.remove(tickerFn);
      }
      if (lenis) {
        lenis.destroy();
      }
      lenisRef.current = null;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [scrollToHash]);

  return (
    <SmoothScrollContext.Provider
      value={{ lockScroll, unlockScroll, scrollToHash }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
