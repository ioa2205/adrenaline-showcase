"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { createQuad, GLSL_DRIP, prefersReducedMotion } from "@/lib/gl";
import { COPY } from "@/data/copy";
import { BRAND } from "@/data/brand";
import { useLanguage } from "@/context/LanguageContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

/** x (0..1 of width), radius, length, phase. Radius and length are in viewport-height units. */
type Drip = [number, number, number, number];

const N = 14;
const OFF: Drip = [-9, 0, 0, 0];

const DESKTOP: Drip[] = [
  [0.025, 0.011, 0.045, 0.1],
  [0.085, 0.016, 0.08, 0.7],
  [0.15, 0.01, 0.035, 0.3],
  [0.215, 0.017, 0.055, 0.9],
  [0.3, 0.012, 0.1, 0.5],
  [0.37, 0.02, 0.2, 0.2],
  [0.435, 0.011, 0.085, 0.8],
  [0.515, 0.016, 0.15, 0.4],
  [0.585, 0.024, 0.29, 0.6],
  [0.655, 0.012, 0.11, 0.15],
  [0.715, 0.019, 0.21, 0.75],
  [0.8, 0.012, 0.055, 0.35],
  [0.875, 0.017, 0.085, 0.55],
  [0.95, 0.011, 0.045, 0.95],
];

const MOBILE: Drip[] = [
  [0.05, 0.011, 0.04, 0.1],
  [0.16, 0.015, 0.09, 0.6],
  [0.29, 0.01, 0.05, 0.3],
  [0.41, 0.018, 0.15, 0.85],
  [0.53, 0.012, 0.07, 0.45],
  [0.645, 0.019, 0.2, 0.2],
  [0.77, 0.011, 0.06, 0.7],
  [0.885, 0.015, 0.11, 0.4],
  [0.975, 0.01, 0.035, 0.9],
  OFF,
  OFF,
  OFF,
  OFF,
  OFF,
];

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uBase;
uniform float uGrow;
uniform float uFill;
uniform vec2 uPtr;
uniform float uPtrAmt;
uniform vec4 uDrips[${N}];
${GLSL_DRIP}
float aspect;

float edgeY(float x) {
  return uBase
    + 0.009 * sin(x * 6.0 + uTime * 0.35)
    + 0.005 * sin(x * 15.0 - uTime * 0.22 + 1.3);
}

float field(vec2 p) {
  float fe = uFill * uFill * (3.0 - 2.0 * uFill);
  float flood = fe * 1.0;
  float d = p.y - (edgeY(p.x) + flood);
  for (int i = 0; i < ${N}; i++) {
    vec4 dr = uDrips[i];
    float x = dr.x * aspect;
    float r = dr.y * (1.0 + fe * 0.6);
    if (r <= 0.0) continue;
    if (abs(p.x - x) - r * 1.35 > d + 0.05) continue;
    float pull = uPtrAmt * 0.055 * exp(-pow((x - uPtr.x) / 0.085, 2.0));
    float breathe = 0.9 + 0.1 * sin(uTime * 0.55 + dr.w * 6.2831);
    float len = (dr.z * breathe + pull) * uGrow + fe * 0.3;
    float top = edgeY(x) + flood - 0.03;
    float c = sdCapV(p, x, top, top + len, r);
    float b = length(p - vec2(x, top + len + r * 0.2)) - r * 1.24;
    c = smin(c, b, r * 0.85);
    d = smin(d, c, 0.032);
  }
  return d;
}

float height(vec2 p) {
  float t = clamp(-field(p) / 0.05, 0.0, 1.0);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}

void main() {
  aspect = uRes.x / uRes.y;
  vec2 p = vec2(gl_FragCoord.x / uRes.y, (uRes.y - gl_FragCoord.y) / uRes.y);
  float px = 1.0 / uRes.y;
  float d = field(p);
  float alpha = 1.0 - smoothstep(-px * 1.25, px * 1.25, d);
  if (alpha <= 0.0) { gl_FragColor = vec4(0.0); return; }

  vec3 n = vec3(0.0, 0.0, 1.0);
  if (d > -0.06) {
    float e = px * 2.0;
    float hx = height(p + vec2(e, 0.0)) - height(p - vec2(e, 0.0));
    float hy = height(p + vec2(0.0, e)) - height(p - vec2(0.0, e));
    n = normalize(vec3(-hx / (2.0 * e) * 0.034, -hy / (2.0 * e) * 0.034, 1.0));
  }
  float s1 = sin(p.y * 7.0 - uTime * 0.5 + sin(p.x * 2.3 + uTime * 0.17) * 1.7);
  float s2 = sin(p.x * 3.6 + p.y * 2.4 + uTime * 0.27);
  n = normalize(n + vec3(0.03 * s2, 0.045 * s1, 0.0));

  vec3 L = normalize(vec3(-0.45, -0.62, 0.66));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float ndl = clamp(dot(n, L), 0.0, 1.0);
  float ndh = clamp(dot(n, H), 0.0, 1.0);
  float spec = pow(ndh, 90.0);
  float sheen = pow(ndh, 14.0);
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 1.4);

  vec3 base = vec3(0.141, 0.071, 0.055);
  vec3 col = base * (0.6 + 0.6 * ndl);
  col += vec3(1.0, 0.88, 0.9) * spec * 0.95;
  col += vec3(0.5, 0.26, 0.24) * sheen * 0.1;
  col += vec3(0.95, 0.62, 0.7) * rim * 0.18;
  float fe = uFill * uFill * (3.0 - 2.0 * uFill);
  col = mix(col, base, pow(fe, 3.0));
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

function dripPath(drips: Drip[], w: number, h: number, base: number) {
  // Static fallback: a band with rounded drips (no WebGL / reduced data).
  const parts = [`M0 0H${w}V${base * h}H0Z`];
  for (const [x, r, len] of drips) {
    if (r <= 0) continue;
    const cx = x * w;
    const rr = r * h;
    const y1 = (base + len) * h;
    parts.push(
      `M${cx - rr} ${base * h - 2}V${y1}a${rr} ${rr} 0 0 0 ${rr * 2} 0V${base * h - 2}Z`
    );
  }
  return parts.join("");
}

export function PourHero() {
  const { lang } = useLanguage();
  const c = COPY[lang].hero;
  const { scrollToHash } = useSmoothScroll();
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [noGL, setNoGL] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const { gsap, ScrollTrigger } = getGsap();
    const reduced = prefersReducedMotion();
    const quad = createQuad(canvas, FRAG);
    if (!quad) {
      queueMicrotask(() => setNoGL(true));
    }

    const state = {
      base: reduced ? 1 : -0.08,
      grow: reduced ? 1 : 0,
      fill: 0,
      ptrX: 0.5,
      ptrY: 0.3,
      ptrTX: 0.5,
      ptrAmt: 0,
      ptrAmtT: 0,
      time: 0,
    };
    let targetBase = 0.15;
    let drips: Drip[] = DESKTOP;
    let size = { w: 1, h: 1 };
    let visible = true;
    let lastNow = performance.now();

    const layout = () => {
      const r = root.getBoundingClientRect();
      const mobile = r.width < 768;
      drips = mobile ? MOBILE : DESKTOP;
      targetBase = mobile ? 0.112 : 0.148;
      if (reduced) state.base = targetBase;
      if (quad) {
        size = quad.resize(r.width, r.height, mobile ? 1.5 : 1.6);
        const flat = new Float32Array(N * 4);
        drips.forEach((d, i) => flat.set(d, i * 4));
        quad.gl.uniform4fv(quad.u("uDrips[0]"), flat);
      }
    };

    const render = () => {
      if (!quad || !visible) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      if (!reduced) state.time += dt;
      state.ptrX += (state.ptrTX - state.ptrX) * Math.min(1, dt * 4);
      state.ptrAmt += (state.ptrAmtT - state.ptrAmt) * Math.min(1, dt * 2.5);
      state.ptrAmtT *= 0.985;
      const { gl, u } = quad;
      gl.uniform2f(u("uRes"), size.w, size.h);
      gl.uniform1f(u("uTime"), state.time);
      gl.uniform1f(u("uBase"), state.base);
      gl.uniform1f(u("uGrow"), state.grow);
      gl.uniform1f(u("uFill"), state.fill);
      gl.uniform2f(u("uPtr"), state.ptrX, state.ptrY);
      gl.uniform1f(u("uPtrAmt"), state.ptrAmt);
      quad.draw();
    };

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      render();
    });
    ro.observe(root);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) lastNow = performance.now();
      },
      { threshold: 0 }
    );
    io.observe(root);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      state.ptrTX = (e.clientX - r.left) / r.height;
      state.ptrY = (e.clientY - r.top) / r.height;
      state.ptrAmtT = 1;
    };
    root.addEventListener("pointermove", onPointer, { passive: true });

    gsap.ticker.add(render);

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-intro]", { opacity: 1 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.to(state, { base: targetBase, duration: 1.6, ease: "power3.inOut" }, 0)
        .to(state, { grow: 1, duration: 2.6, ease: "power2.out" }, 0.55)
        .fromTo(
          "[data-hero-clip]",
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5 },
          0.5
        )
        .fromTo("[data-hero-img]", { scale: 1.18 }, { scale: 1, duration: 2.2 }, 0.5)
        .fromTo(
          "[data-hero-char]",
          { yPercent: 104 },
          { yPercent: 0, duration: 1.3, stagger: 0.07 },
          0.75
        )
        .fromTo(
          "[data-intro]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, clearProps: "transform" },
          1.15
        );

      // Scroll: the pour floods the first screen and becomes the next section.
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "+=85%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          state.fill = self.progress;
          root.style.backgroundColor = self.progress > 0.96 ? "#24120E" : "";
          if (self.progress > 0.02) {
            // Make sure the intro is never caught half-way by a fast scroll.
            if (tl.progress() < 1) tl.progress(1);
          }
        },
      });
      gsap.to("[data-hero-photo]", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "+=85%", scrub: true },
      });
      gsap.to("[data-hero-word]", {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "+=85%", scrub: true },
      });
    }, root);

    return () => {
      gsap.ticker.remove(render);
      root.removeEventListener("pointermove", onPointer);
      ro.disconnect();
      io.disconnect();
      ctx.revert();
      quad?.dispose();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      data-tone="dark"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-pink text-claret"
    >
      <h1 className="sr-only">{c.srTitle}</h1>

      {/* Mobile: a column. Desktop: an editorial composition. */}
      <div className="relative flex h-full flex-col items-center lg:block">
        <div className="h-[13svh] shrink-0 lg:hidden" />

        <figure
          data-hero-photo
          className="relative z-10 w-[min(62vw,29svh)] shrink-0 lg:absolute lg:top-[21vh] lg:left-[47%] lg:w-[min(25vw,47vh)]"
        >
          <div data-hero-clip className="relative aspect-[3/4] overflow-hidden bg-rose/60">
            <Image
              data-hero-img
              src="/images/d-cake.webp"
              alt={c.photoCaption}
              fill
              preload
              sizes="(min-width: 1024px) 25vw, 62vw"
              className="object-cover"
            />
          </div>
          <figcaption
            data-intro
            className="absolute bottom-0 left-[calc(100%+14px)] hidden w-[16ch] text-[13px] leading-snug text-claret/75 lg:block"
          >
            {c.photoCaption}
          </figcaption>
        </figure>

        <div
          data-hero-word
          aria-hidden="true"
          className="pointer-events-none relative z-0 -mt-[0.22em] w-full text-center text-[min(39vw,21svh)] leading-[0.8] lg:absolute lg:bottom-[0.02em] lg:left-0 lg:mt-0 lg:text-left lg:text-[min(30vw,60vh)] page-x"
        >
          <span className="f-display inline-block font-[440] tracking-[-0.035em]">
            {["B", "i", "k", "a"].map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                <span data-hero-char className="inline-block">
                  {ch}
                </span>
              </span>
            ))}
          </span>
        </div>

        <div className="relative z-10 mt-auto w-full pb-[max(28px,4.5svh)] page-x lg:absolute lg:top-[31vh] lg:mt-0 lg:w-auto lg:pb-0">
          <p
            data-intro
            className="f-display mb-3 text-[22px] italic leading-tight text-claret lg:hidden"
          >
            {c.tagline}
          </p>
          <p
            data-intro
            className="max-w-[34ch] text-[15px] leading-[1.5] text-claret/85 lg:max-w-[24ch] lg:text-[17px]"
          >
            {c.lead}
            <span className="lg:hidden [@media(max-height:640px)]:hidden"> {c.facts[0]}. {c.facts[1]}.</span>
          </p>
          <div data-intro className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => scrollToHash("#collection")}
              className="h-12 bg-claret px-6 text-[15px] font-medium text-porcelain transition-colors duration-300 hover:bg-cocoa"
            >
              {c.cta}
            </button>
            <a
              href={BRAND.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-under text-[15px] font-medium text-claret"
            >
              {c.secondary}
            </a>
          </div>
        </div>

        <p
          data-intro
          className="f-display absolute top-[31vh] right-[clamp(20px,4vw,64px)] z-10 hidden max-w-[11ch] text-right text-[clamp(26px,2.3vw,38px)] leading-[1.08] italic text-claret lg:block"
        >
          {c.tagline}
        </p>
        <p
          data-intro
          className="absolute right-[clamp(20px,4vw,64px)] bottom-[5vh] z-10 hidden text-right text-[15px] leading-[1.6] text-claret/80 lg:block"
        >
          {c.facts[0]}
          <br />
          {c.facts[1]}
        </p>
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />
      {noGL && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
        >
          <path d={dripPath(DESKTOP, 1000, 1000, 0.148)} fill="#24120E" />
        </svg>
      )}
    </section>
  );
}
