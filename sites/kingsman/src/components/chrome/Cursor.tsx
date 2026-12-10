"use client";

import { useEffect, useRef } from "react";
import { gsap, pointer, prefersReducedMotion } from "@/lib/motion";
import { useLang } from "@/state/lang";

/**
 * Desktop only: a hairline ring that trails the pointer, opens into a label over products
 * ([data-cursor="view"]) and tightens over controls. Controls marked [data-magnetic] lean
 * toward the pointer and spring back. The system cursor stays visible.
 */
export function Cursor() {
  const { t } = useLang();
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const el = ring.current!;
    el.style.display = "block";
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    let mode = "";
    let magnet: HTMLElement | null = null;
    let mx: ((v: number) => void) | null = null;
    let my: ((v: number) => void) | null = null;

    const release = () => {
      if (!magnet) return;
      gsap.to(magnet, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
      magnet = null;
    };

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target as Element | null;
      const next = target?.closest?.('[data-cursor="view"]') ? "view" : target?.closest?.("a,button,[role=button],input,select,textarea,label") ? "link" : "";
      if (next !== mode) {
        mode = next;
        el.dataset.mode = mode;
      }
      const m = target?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) {
        release();
        magnet = m;
        if (m) {
          mx = gsap.quickTo(m, "x", { duration: 0.35, ease: "power3" });
          my = gsap.quickTo(m, "y", { duration: 0.35, ease: "power3" });
        }
      }
      if (magnet && mx && my) {
        const r = magnet.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        mx(Math.max(-10, Math.min(10, dx * 0.22)));
        my(Math.max(-8, Math.min(8, dy * 0.28)));
      }
    };
    const leave = () => {
      el.dataset.mode = "out";
      mode = "out";
      release();
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    if (pointer.active) {
      xTo(pointer.x);
      yTo(pointer.y);
    }
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      release();
    };
  }, []);

  return (
    <div ref={ring} className="cursor" aria-hidden="true" style={{ display: "none" }}>
      <span ref={label} className="cursor-label">
        {t.cursor.view}
      </span>
    </div>
  );
}
