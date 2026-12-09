"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { anchors, jumpTo, prefersReducedMotion } from "@/lib/scroll";
import { sportPolygon, polygonCss, type Seam } from "@/lib/seam";
import { announceBus, bagTarget, flyBus, goToBus } from "@/state/ui";

/** Section jumps happen under a seam wipe, so long pinned distances are never scrubbed through. */
export function EditionWipe() {
  const cover = useRef<HTMLDivElement>(null);
  const thread = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let busy = false;
    return goToBus.on(({ id, theme }) => {
      const anchor = anchors.get(id);
      const target = document.getElementById(anchor ? id.split(":")[0] : id);
      if (!target || busy) return;
      const land = () => {
        jumpTo(id === "top" ? 0 : anchor ? anchor() : target);
        target.focus({ preventScroll: true });
      };
      if (prefersReducedMotion()) return land();
      busy = true;
      const el = cover.current!;
      const line = thread.current!;
      el.dataset.theme = theme;
      const W = window.innerWidth;
      const H = window.innerHeight;
      const a = 0.26;
      const N = { x: Math.cos(a), y: -Math.sin(a) };
      const ext = (H / 2) * Math.tan(a) + 48;
      const st = { x: W + ext, phase: 0 };
      const draw = () => {
        const seam: Seam = { P: { x: st.x, y: H / 2 }, N: st.phase === 0 ? N : { x: -N.x, y: -N.y } };
        el.style.clipPath = polygonCss(sportPolygon(seam, W, H), W, H);
        line.style.transform = `translate3d(${st.x}px, ${H / 2}px, 0) rotate(${-a}rad)`;
      };
      el.style.visibility = "visible";
      line.style.visibility = "visible";
      draw();
      gsap
        .timeline({ onComplete: () => {
          el.style.visibility = "hidden";
          line.style.visibility = "hidden";
          busy = false;
        } })
        .to(st, { x: -ext, duration: 0.62, ease: "snap", onUpdate: draw })
        .add(() => {
          land();
          st.phase = 1;
          st.x = W + ext;
          draw();
        })
        .to(st, { x: -ext, duration: 0.72, ease: "snap", onUpdate: draw }, "+=0.06");
    });
  }, []);

  return (
    <>
      <div ref={cover} aria-hidden="true" className="surface pointer-events-none fixed inset-0 z-[80]" style={{ visibility: "hidden" }} />
      <div
        ref={thread}
        aria-hidden="true"
        className="wipe-thread pointer-events-none fixed left-0 top-0 z-[81]"
        style={{ visibility: "hidden" }}
      />
    </>
  );
}

/** The product photo flies into the bag. */
export function FlyLayer() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      flyBus.on(({ src, from }) => {
        const bag = bagTarget.el;
        if (!bag || !layer.current) return;
        const to = bag.getBoundingClientRect();
        const bump = () => gsap.fromTo(bag, { y: -4 }, { y: 0, duration: 0.6, ease: "elastic.out(1, 0.35)", clearProps: "transform" });
        if (prefersReducedMotion() || to.width === 0) return void bump();
        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        Object.assign(img.style, {
          position: "fixed",
          left: `${from.left}px`,
          top: `${from.top}px`,
          width: `${from.width}px`,
          height: `${from.height}px`,
          objectFit: "contain",
          willChange: "transform, opacity",
        });
        layer.current.appendChild(img);
        const dx = to.left + to.width / 2 - (from.left + from.width / 2);
        const dy = to.top + to.height / 2 - (from.top + from.height / 2);
        const s = Math.max(0.06, 28 / Math.max(from.width, from.height));
        gsap
          .timeline({ onComplete: () => (img.remove(), bump()) })
          .to(img, { x: dx, duration: 0.85, ease: "power2.inOut" }, 0)
          .to(img, { y: dy, duration: 0.85, ease: "power3.in" }, 0)
          .to(img, { scale: s, rotate: 10, duration: 0.85, ease: "power2.in" }, 0)
          .to(img, { opacity: 0, duration: 0.18 }, 0.7);
      }),
    [],
  );
  return <div ref={layer} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]" />;
}

/** Polite screen-reader announcements (bag changes, copy state). */
export function Announcer() {
  const [msg, setMsg] = useState("");
  useEffect(() => announceBus.on((m) => setMsg((prev) => (prev === m ? `${m} ` : m))), []);
  return (
    <p role="status" aria-live="polite" className="sr-only">
      {msg}
    </p>
  );
}
