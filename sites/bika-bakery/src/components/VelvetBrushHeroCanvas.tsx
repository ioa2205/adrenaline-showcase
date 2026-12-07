"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.05;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 st = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = vec2((st.x - 0.5) * aspect, st.y - 0.5);
    vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);

    float slow = uTime * 0.16;
    float swirl = fbm(p * 1.9 + vec2(slow, -slow * 0.6));
    float stroke = smoothstep(0.32, 0.78, swirl + 0.14 * sin(p.x * 2.4 + p.y * 1.6 + slow));

    float centerShift = aspect > 1.0 ? 0.24 : 0.0;
    float distToArc = length(p - vec2(centerShift, 0.02)) + (swirl - 0.5) * 0.35;
    float blushHalo = smoothstep(0.88, 0.18, distToArc);

    float pointerGlow = smoothstep(0.65, 0.0, length(p - m)) * 0.22;

    vec3 porcelain = vec3(0.984, 0.969, 0.957); // #FBF7F4
    vec3 blushSugar = vec3(0.965, 0.898, 0.910); // #F6E5E8
    vec3 roseBrush = vec3(0.910, 0.494, 0.631); // #E87EA1

    vec3 col = mix(porcelain, blushSugar, clamp(stroke * 0.65 + blushHalo * 0.45, 0.0, 1.0));
    col = mix(col, roseBrush, clamp(blushHalo * stroke * 0.30 + pointerGlow, 0.0, 0.38));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function VelvetBrushHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
    renderer.domElement.className = "block h-full w-full pointer-events-none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 1.2 },
      uMouse: { value: new THREE.Vector2(0.65, 0.45) },
      uResolution: {
        value: new THREE.Vector2(
          container.clientWidth || 1440,
          container.clientHeight || 900
        ),
      },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.65, 0.45);
    const onPointerMove = (e: PointerEvent) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;
      targetMouse.set(
        e.clientX / Math.max(1, window.innerWidth),
        e.clientY / Math.max(1, window.innerHeight)
      );
    };

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
      if (!isVisible || !renderer) return;
      uniforms.uTime.value = 1.2 + (now - start) * 0.001;
      uniforms.uMouse.value.lerp(targetMouse, 0.05);
      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full touch-pan-y bg-gradient-to-br from-[#FBF7F4] via-[#F6E5E8]/65 to-[#FBF7F4]"
    />
  );
}
