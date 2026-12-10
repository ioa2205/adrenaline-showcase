"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { anchors, jumpTo } from "@/lib/scroll";
import { announceBus, bagTarget, flyBus, goToBus } from "@/state/ui";

const A = 0.26; // seam lean (radians)

/** Region right of a leaning line through (x, H/2), as a CSS polygon. */
function rightOf(x: number, W: number, H: number, invert = false) {
  const dx = Math.tan(A) * (H / 2);
  const xt = x + dx;
  const xb = x - dx;
  const pts = invert
    ? [`-2px 0`, `${xt}px 0`, `${xb}px ${H}px`, `-2px ${H}px`]
    : [`${xt}px 0`, `${W + 2}px 0`, `${W + 2}px ${H}px`, `${xb}px ${H}px`];
  return `polygon(${pts.join(",")})`;
}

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
      const ext = Math.tan(A) * (H / 2) + 48;
      const st = { x: W + ext, phase: 0 };
      const draw = () => {
        el.style.clipPath = st.phase === 0 ? rightOf(st.x, W, H) : rightOf(st.x, W, H, true);
        line.style.transform = `translate3d(${st.x}px, ${H / 2}px, 0) rotate(${A}rad)`;
      };
      el.style.visibility = "visible";
      line.style.visibility = "visible";
      draw();
      gsap
        .timeline({
          onComplete: () => {
            el.style.visibility = "hidden";
            line.style.visibility = "hidden";
            busy = false;
          },
        })
        .to(st, { x: -ext, duration: 0.6, ease: "inOut", onUpdate: draw })
        .add(() => {
          land();
          st.phase = 1;
          st.x = W + ext;
          draw();
        })
        .to(st, { x: -ext, duration: 0.7, ease: "inOut", onUpdate: draw }, "+=0.05");
    });
  }, []);

  return (
    <>
      <div ref={cover} aria-hidden="true" className="wipe surface" style={{ visibility: "hidden" }} />
      <div ref={thread} aria-hidden="true" className="wipe-thread" style={{ visibility: "hidden" }} />
    </>
  );
}

/** The item folds in half like a garment on a counter, then flies along an arc into the bag. */
export function FlyLayer() {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(
    () =>
      flyBus.on(({ src, from, tone }) => {
        const bag = bagTarget.el;
        const land = () => document.dispatchEvent(new CustomEvent("bag:land"));
        if (!bag || !layer.current || prefersReducedMotion()) return void land();
        const to = bag.getBoundingClientRect();
        if (to.width === 0) return void land();
        const w = Math.min(from.width, 360);
        const h = (from.height * w) / from.width;
        const x0 = from.left + (from.width - w) / 2;
        const y0 = from.top + (from.height - h) / 2;

        const box = document.createElement("div");
        box.className = "fly";
        Object.assign(box.style, { left: `${x0}px`, top: `${y0}px`, width: `${w}px`, height: `${h}px` });
        const half = (bottom: boolean) => {
          const f = document.createElement("div");
          f.className = bottom ? "fly-half fly-bottom" : "fly-half";
          const img = document.createElement("img");
          img.src = src;
          img.alt = "";
          f.appendChild(img);
          if (bottom) {
            const back = document.createElement("div");
            back.className = "fly-back";
            back.style.background = tone || "#c8ced3";
            f.appendChild(back);
          }
          f.style.background = tone || "transparent";
          return f;
        };
        const top = half(false);
        const bottomHalf = half(true);
        box.append(top, bottomHalf);
        layer.current.appendChild(box);

        const dx = to.left + to.width / 2 - (x0 + w / 2);
        const dy = to.top + to.height / 2 - (y0 + h / 4);
        const s = Math.max(0.05, 26 / w);
        gsap
          .timeline({ onComplete: () => (box.remove(), land()) })
          .to(bottomHalf, { rotateX: 180, duration: 0.46, ease: "inOut" }, 0)
          .to(box, { scale: 0.86, duration: 0.46, ease: "inOut" }, 0)
          .to(box, { x: dx, duration: 0.8, ease: "power2.inOut" }, 0.4)
          .to(box, { y: dy, duration: 0.8, ease: "back.in(1.4)" }, 0.4)
          .to(box, { scale: s, rotate: 9, duration: 0.8, ease: "power2.in" }, 0.4)
          .to(box, { opacity: 0, duration: 0.14 }, 1.08);
      }),
    [],
  );
  return <div ref={layer} aria-hidden="true" className="fly-layer" />;
}

/** Polite screen-reader announcements (bag changes, copy state). */
export function Announcer() {
  const [msg, setMsg] = useState("");
  useEffect(() => announceBus.on((m) => setMsg((prev) => (prev === m ? `${m} ` : m))), []);
  return (
    <p role="status" aria-live="polite" className="sr-only">
      {msg}
    </p>
  );
}
