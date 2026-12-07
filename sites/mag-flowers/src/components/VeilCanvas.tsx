"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Sheer white organza: soft vertical drapes, a fine weave and a wavy hem that lifts on scroll.
const FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uLift;
  uniform float uIntro;
  uniform float uAspect;
  uniform vec2 uPointer;
  uniform float uPointerStrength;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.1;

    vec2 d = uv - uPointer;
    d.x *= uAspect;
    float push = exp(-dot(d, d) * 14.0) * 0.16 * uPointerStrength;

    float warp = fbm(vec2(uv.x * 2.0 + t, uv.y * 1.3 - t * 0.6));
    float folds = sin((uv.x + warp * 0.32 + push) * 21.0 + sin(uv.y * 2.6 + t * 2.2) * 1.3);
    float folds2 = sin((uv.x * 0.6 - uv.y * 0.35 + warp * 0.55) * 8.0 - t * 2.6);
    float light = 0.5 + 0.32 * folds + 0.18 * folds2;

    float hemBase = mix(-0.25, -0.1, uIntro) + uLift * 1.45;
    float hem = hemBase + (fbm(vec2(uv.x * 3.0, t * 1.5)) - 0.5) * 0.2 + sin(uv.x * 7.0 + t * 5.0) * 0.025;
    float edge = smoothstep(hem - 0.015, hem + 0.07, uv.y);

    float gather = smoothstep(0.22, 0.0, uv.y - hem) * 0.22;
    float density = mix(0.92, 0.2, uIntro);

    vec2 fc = gl_FragCoord.xy;
    float weave = sin(fc.x * 1.6) * sin(fc.y * 1.6) * 0.035;

    float a = (density + gather + (light - 0.5) * 0.28 + weave) * edge;
    vec3 col = mix(vec3(0.925, 0.92, 0.94), vec3(1.0), light);
    col = mix(col, vec3(0.98, 0.9, 0.89), gather * 1.4);
    col += pow(max(folds, 0.0), 10.0) * 0.07;

    gl_FragColor = vec4(col, clamp(a, 0.0, 0.94));
  }
`;

interface VeilCanvasProps {
  /** 0 → veil resting on the photo, 1 → fully lifted. Written by the parent's ScrollTrigger. */
  liftRef: React.MutableRefObject<number>;
  /** Pointer position in uv space (0..1, y up) or null. */
  pointerRef: React.MutableRefObject<{ x: number; y: number } | null>;
}

export function VeilCanvas({ liftRef, pointerRef }: VeilCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
        premultipliedAlpha: true,
      });
    } catch {
      return; // No WebGL: the photo simply shows without the veil.
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      uTime: { value: 0 },
      uLift: { value: 0 },
      uIntro: { value: 0 },
      uAspect: { value: 1 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uPointerStrength: { value: 0 },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    const resize = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      renderer.setSize(w, h, false);
      uniforms.uAspect.value = w / h;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const pointerTarget = new THREE.Vector2(0.5, 0.5);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      raf = window.requestAnimationFrame(tick);
      const lift = liftRef.current;
      if (!visible || document.hidden) return;
      // Fully lifted and settled: nothing left to draw.
      if (lift >= 0.995 && uniforms.uLift.value >= 0.98) return;

      const elapsed = (now - start) / 1000;
      const intro = Math.min(1, elapsed / 2.4);
      uniforms.uIntro.value = 1 - Math.pow(1 - intro, 3);
      uniforms.uTime.value = elapsed;
      uniforms.uLift.value += (lift - uniforms.uLift.value) * 0.12;

      const p = pointerRef.current;
      const targetStrength = p ? 1 : 0;
      uniforms.uPointerStrength.value += (targetStrength - uniforms.uPointerStrength.value) * 0.06;
      if (p) uniforms.uPointer.value.lerp(pointerTarget.set(p.x, p.y), 0.08);

      renderer.render(scene, camera);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [liftRef, pointerRef]);

  return <div ref={hostRef} className="pointer-events-none absolute inset-0 touch-pan-y" />;
}
