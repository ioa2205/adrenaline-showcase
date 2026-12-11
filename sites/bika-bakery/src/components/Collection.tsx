"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { createQuad, GLSL_DRIP, loadTexture, prefersReducedMotion } from "@/lib/gl";
import { CATALOG, MenuItem } from "@/data/catalog";
import { COPY } from "@/data/copy";
import { formatPrice, Language, useLanguage } from "@/context/LanguageContext";
import { buildMenuLineId, useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const LOOK_IDS = ["d-cake", "napoleon", "meringue-cake", "san-sebastian", "tarte-tatin", "poppy-babka"];

const ND = 9;
// x (0..1 of width), radius, length (height units), unused
const POUR: [number, number, number, number][] = [
  [0.06, 0.03, 0.1, 0],
  [0.17, 0.045, 0.2, 0],
  [0.29, 0.028, 0.08, 0],
  [0.4, 0.05, 0.26, 0],
  [0.52, 0.032, 0.12, 0],
  [0.63, 0.042, 0.19, 0],
  [0.74, 0.028, 0.07, 0],
  [0.85, 0.048, 0.23, 0],
  [0.95, 0.03, 0.11, 0],
];

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform sampler2D uA;
uniform sampler2D uB;
uniform vec2 uSizeA;
uniform vec2 uSizeB;
uniform float uP;
uniform vec4 uDrips[${ND}];
${GLSL_DRIP}
float aspect;

vec2 cover(vec2 uv, vec2 img, float zoom) {
  float rs = uRes.x / uRes.y;
  float ri = img.x / img.y;
  vec2 s = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
  vec2 c = uv * s + (1.0 - s) * 0.5;
  return (c - 0.5) / zoom + 0.5;
}

float field(vec2 p) {
  float e = mix(-0.34, 1.06, uP) + 0.012 * sin(p.x * 5.0 + uP * 6.0);
  float d = p.y - e;
  for (int i = 0; i < ${ND}; i++) {
    vec4 dr = uDrips[i];
    float x = dr.x * aspect;
    float r = dr.y;
    if (abs(p.x - x) - r * 1.35 > d + 0.06) continue;
    float len = dr.z * (0.55 + 0.45 * sin(3.14159 * clamp(uP * 1.15, 0.0, 1.0)));
    float c = sdCapV(p, x, e - 0.04, e + len, r);
    float b = length(p - vec2(x, e + len + r * 0.2)) - r * 1.22;
    c = smin(c, b, r * 0.8);
    d = smin(d, c, 0.05);
  }
  return d;
}

float lip(vec2 p) {
  float t = clamp(-field(p) / 0.045, 0.0, 1.0);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}

void main() {
  aspect = uRes.x / uRes.y;
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(gl_FragCoord.x / uRes.y, (uRes.y - gl_FragCoord.y) / uRes.y);
  float px = 1.0 / uRes.y;

  vec3 a = texture2D(uA, cover(uv, uSizeA, 1.0 + 0.07 * uP)).rgb;
  if (uP <= 0.0005) { gl_FragColor = vec4(a, 1.0); return; }

  float d = field(p);
  float m = 1.0 - smoothstep(-px, px, d);

  vec3 n = vec3(0.0, 0.0, 1.0);
  float h = 1.0;
  if (d > -0.05 && d < 0.002) {
    float e = px * 2.0;
    h = lip(p);
    float hx = lip(p + vec2(e, 0.0)) - lip(p - vec2(e, 0.0));
    float hy = lip(p + vec2(0.0, e)) - lip(p - vec2(0.0, e));
    n = normalize(vec3(-hx / (2.0 * e) * 0.03, -hy / (2.0 * e) * 0.03, 1.0));
  }

  vec2 uvB = cover(uv, uSizeB, 1.1 - 0.1 * uP) + vec2(n.x, -n.y) * 0.03 * (1.0 - h);
  vec3 b = texture2D(uB, uvB).rgb;

  vec3 L = normalize(vec3(-0.4, -0.65, 0.65));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, H), 0.0, 1.0), 70.0);
  b = b * (0.86 + 0.14 * h) + vec3(1.0, 0.93, 0.92) * spec * 0.75 * (1.0 - h * 0.6);

  float shadow = d > 0.0 ? exp(-d / 0.028) * 0.38 : 0.0;
  a *= 1.0 - shadow;

  gl_FragColor = vec4(mix(a, b, m), 1.0);
}
`;

function variantLabel(v: MenuItem["variants"][number], lang: Language) {
  return lang === "ru" ? v.labelRu : lang === "uz" ? v.labelUz : v.labelEn;
}

export function Collection({ onInspect }: { onInspect: (item: MenuItem, variantKey: string) => void }) {
  const { lang } = useLanguage();
  const c = COPY[lang].collection;
  const { addItem } = useCart();
  const { scrollToY } = useSmoothScroll();
  const looks = useMemo(
    () => LOOK_IDS.map((id) => CATALOG.find((m) => m.id === id)).filter(Boolean) as MenuItem[],
    []
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<{ start: number; end: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [glReady, setGlReady] = useState(false);
  const [variantByLook, setVariantByLook] = useState<Record<string, string>>({});
  const prevIndex = useRef(0);

  // Scroll-driven stage: a sticky screen inside a tall wrapper; scroll pours one
  // cake over the next. CSS sticky (not a GSAP pin) keeps layout stable.
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!root || !stage || !canvas) return;
    const { gsap, ScrollTrigger } = getGsap();
    const reduced = prefersReducedMotion();
    const n = looks.length;

    const quad = reduced ? null : createQuad(canvas, FRAG, { alpha: false });
    const textures: { tex: WebGLTexture; w: number; h: number }[] = [];
    let size = { w: 1, h: 1 };
    let pair = -1;
    let ready = false;
    let progress = 0;
    let alive = true;

    const draw = () => {
      if (!quad || !ready) return;
      const raw = Math.min(n - 1, Math.max(0, progress * (n - 1)));
      let seg = Math.floor(raw);
      let f = raw - seg;
      if (seg >= n - 1) {
        seg = n - 2;
        f = 1;
      }
      const local = f <= 0.12 ? 0 : f >= 0.88 ? 1 : (f - 0.12) / 0.76;
      const eased = local * local * (3 - 2 * local);
      const { gl, u } = quad;
      if (pair !== seg) {
        pair = seg;
        const A = textures[seg];
        const B = textures[seg + 1];
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, A.tex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, B.tex);
        gl.uniform1i(u("uA"), 0);
        gl.uniform1i(u("uB"), 1);
        gl.uniform2f(u("uSizeA"), A.w, A.h);
        gl.uniform2f(u("uSizeB"), B.w, B.h);
      }
      gl.uniform2f(u("uRes"), size.w, size.h);
      gl.uniform1f(u("uP"), eased);
      quad.draw();
    };

    const layout = () => {
      if (!quad) return;
      const r = stage.getBoundingClientRect();
      size = quad.resize(r.width, r.height, 1.6);
      const flat = new Float32Array(ND * 4);
      POUR.forEach((d, i) => flat.set(d, i * 4));
      quad.gl.uniform4fv(quad.u("uDrips[0]"), flat);
      draw();
    };

    if (quad) {
      layout();
      Promise.all(looks.map((l) => loadTexture(quad.gl, l.image)))
        .then((list) => {
          if (!alive) return;
          textures.push(...list);
          ready = true;
          pair = -1;
          draw();
          setGlReady(true);
        })
        .catch(() => {
          /* keep the image fallback */
        });
    }

    const ro = new ResizeObserver(layout);
    ro.observe(stage);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          stRef.current = { start: self.start, end: self.end };
        },
        onUpdate: (self) => {
          stRef.current = { start: self.start, end: self.end };
          progress = self.progress;
          const raw = progress * (n - 1);
          const seg = Math.floor(raw);
          const f = raw - seg;
          const next = Math.min(n - 1, f >= 0.5 ? seg + 1 : seg);
          setIndex((cur) => (cur === next ? cur : next));
          draw();
        },
      });
    }, root);

    return () => {
      alive = false;
      ro.disconnect();
      ctx.revert();
      quad?.dispose();
    };
  }, [looks]);

  // Text change between looks.
  useEffect(() => {
    const el = textRef.current;
    if (!el || prevIndex.current === index) return;
    const dir = index > prevIndex.current ? 1 : -1;
    prevIndex.current = index;
    if (prefersReducedMotion()) return;
    const { gsap } = getGsap();
    gsap.fromTo(
      el.querySelectorAll("[data-look-line]"),
      { yPercent: 100 * dir, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.05, overwrite: true }
    );
  }, [index]);

  const look = looks[index];
  const chosenKey = variantByLook[look.id] ?? look.variants[0].key;
  const chosen = look.variants.find((v) => v.key === chosenKey) ?? look.variants[0];

  const jumpTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    const y = st.start + ((st.end - st.start) * i) / (looks.length - 1);
    scrollToY(y + 2);
  };

  return (
    <div
      ref={rootRef}
      id="collection"
      className="relative bg-porcelain"
      style={{ height: `${100 + (looks.length - 1) * 95}svh` }}
    >
      <section
        data-tone="light"
        aria-roledescription="carousel"
        aria-label={c.title}
        className="sticky top-0 h-[100svh] overflow-hidden bg-porcelain text-ink"
      >
        <div className="flex h-full flex-col lg:flex-row-reverse">
          {/* Stage */}
          <div
            ref={stageRef}
            className="relative h-[min(50svh,max(30svh,calc(100svh-390px)))] w-full shrink-0 overflow-hidden bg-cocoa lg:h-full lg:w-[52%] xl:w-[57%]"
          >
            {looks.map((l, i) => (
              <Image
                key={l.id}
                src={l.image}
                alt={i === index ? l[lang].name : ""}
                aria-hidden={i !== index}
                fill
                sizes="(min-width: 1280px) 57vw, (min-width: 1024px) 52vw, 100vw"
                loading={i === 0 ? "eager" : "lazy"}
                className={`object-cover transition-opacity duration-700 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
                glReady ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>

          {/* Text */}
          <div className="relative flex min-h-0 flex-1 flex-col page-x pt-5 pb-[max(20px,3svh)] lg:pt-[calc(76px+3vh)] lg:pb-8">
            <div className="flex items-baseline justify-between text-[14px] text-muted lg:text-[15px]">
              <span className="hidden lg:inline">{c.title}</span>
              <span className="tabular">
                {c.look} {index + 1} {c.of} {looks.length}
              </span>
            </div>

            <div
              ref={textRef}
              className="flex min-h-0 flex-1 flex-col justify-end pt-3 lg:pt-0 lg:pb-[3vh]"
              aria-live="polite"
            >
              {/* Two lines reserved on desktop; the block sits on a fixed baseline. */}
              <div className="flex shrink-0 flex-col justify-end overflow-hidden pb-[0.06em] text-[clamp(40px,min(14.5vw,8.2svh),96px)] leading-[0.9] lg:min-h-[1.86em] lg:text-[clamp(60px,min(7.8vw,calc(20vh-54px)),184px)] xl:text-[clamp(60px,min(6.8vw,calc(20vh-54px)),184px)]">
                <h2
                  data-look-line
                  className="f-condensed font-[360] tracking-[-0.01em] text-claret [text-wrap:balance]"
                >
                  {look[lang].name}
                </h2>
              </div>
              <div className="shrink-0 overflow-hidden">
                <p
                  data-look-line
                  className="mt-3 max-w-[36ch] text-[15px] leading-[1.5] text-ink/75 lg:mt-5 lg:text-[17px]"
                >
                  {look[lang].subtitle}
                </p>
              </div>

              <div data-look-line className="mt-4 shrink-0 lg:mt-8">
                <div className="flex flex-wrap gap-x-6 gap-y-1" role="radiogroup" aria-label={look[lang].name}>
                  {look.variants.map((v) => {
                    const active = v.key === chosen.key;
                    return (
                      <button
                        key={v.key}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setVariantByLook((s) => ({ ...s, [look.id]: v.key }))}
                        className={`py-1 text-left text-[15px] transition-colors lg:text-[16px] ${
                          active ? "text-ink" : "text-muted hover:text-ink"
                        }`}
                      >
                        <span className={active ? "link-under" : ""}>{variantLabel(v, lang)}</span>
                        <span className="ml-2 tabular">{formatPrice(v.price, lang)}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center gap-6 lg:mt-6">
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        lineId: buildMenuLineId(look.id, chosen.key),
                        kind: "menu",
                        sourceId: look.id,
                        variantKey: chosen.key,
                        name: look[lang].name,
                        subtitle: look[lang].subtitle,
                        image: look.image,
                        unitPrice: chosen.price,
                        variantLabel: variantLabel(chosen, lang),
                      })
                    }
                    className="h-12 bg-claret px-6 text-[15px] font-medium text-porcelain transition-colors duration-300 hover:bg-cocoa"
                  >
                    {c.add}
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspect(look, chosen.key)}
                    className="link-draw text-[15px] text-ink"
                  >
                    {c.details}
                  </button>
                </div>
              </div>
            </div>

            <ol className="hidden grid-flow-col grid-rows-3 gap-x-8 gap-y-1 text-[14px] lg:grid lg:w-max">
              {looks.map((l, i) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-current={i === index ? "step" : undefined}
                    className={`transition-colors duration-300 ${
                      i === index ? "text-claret" : "text-muted hover:text-ink"
                    }`}
                  >
                    {l[lang].name}
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-3 flex gap-1.5 lg:hidden" aria-hidden="true">
              {looks.map((l, i) => (
                <span
                  key={l.id}
                  className={`h-[2px] flex-1 transition-colors duration-500 ${
                    i <= index ? "bg-claret" : "bg-ink/12"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
