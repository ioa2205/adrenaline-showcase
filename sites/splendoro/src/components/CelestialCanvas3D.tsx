"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function CelestialCanvas3D({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 9.5 : 8.2);

    // Master celestial group centered slightly toward focal artwork on desktop
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(isMobile ? 0 : 1.9, isMobile ? -0.35 : 0.1, 0);
    scene.add(orbitGroup);

    // 3 sculpted brushed-gold orbital rings echoing the real SPLENDØRO tin lid
    const ringConfigs = [
      { r: 2.35, tube: 0.011, rx: 1.08, ry: 0.42, opacity: 0.36, color: 0xd6b572 },
      { r: 3.15, tube: 0.008, rx: -0.78, ry: 0.85, opacity: 0.24, color: 0xc5a059 },
      { r: 4.05, tube: 0.006, rx: 0.48, ry: -1.12, opacity: 0.16, color: 0xb86e3e },
    ];

    const ringGeos: THREE.BufferGeometry[] = [];
    const ringMats: THREE.Material[] = [];
    const rings: THREE.Mesh[] = [];

    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.r, cfg.tube, 12, 128);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, 0);
      orbitGroup.add(mesh);
      ringGeos.push(geo);
      ringMats.push(mat);
      rings.push(mesh);
    });

    // Small glowing gold orbital satellite pearls traveling on ring 1 & 2
    const orbGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const orbMat = new THREE.MeshBasicMaterial({
      color: 0xe6c886,
      transparent: true,
      opacity: 0.88,
    });
    const orbA = new THREE.Mesh(orbGeo, orbMat);
    const orbB = new THREE.Mesh(orbGeo, orbMat);
    orbB.scale.setScalar(0.68);
    orbitGroup.add(orbA, orbB);

    // Custom GLSL champagne-gold dust field (soft glowing circular motes)
    const count = isMobile ? 160 : 320;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * (isMobile ? 10 : 16);
      positions[i3 + 1] = (Math.random() - 0.5) * 11;
      positions[i3 + 2] = (Math.random() - 0.5) * 7;
      scales[i] = Math.random() * 1.45 + 0.45;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    dustGeo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    dustGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const dustMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uColorGold: { value: new THREE.Color(0xdcb973) },
        uColorBronze: { value: new THREE.Color(0xb86e3e) },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vMix;

        void main() {
          vec3 pos = position;
          pos.y += mod(uTime * 0.14 + aPhase, 11.0) - 5.5;
          pos.x += sin(uTime * 0.35 + aPhase) * 0.22;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aScale * 18.0 * uPixelRatio * (1.0 / max(1.0, -mvPosition.z));
          vAlpha = 0.28 + 0.52 * (0.5 + 0.5 * sin(uTime * 1.15 + aPhase * 2.0));
          vMix = fract(aPhase * 1.7);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorGold;
        uniform vec3 uColorBronze;
        varying float vAlpha;
        varying float vMix;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float glow = pow(1.0 - dist * 2.0, 2.2);
          vec3 col = mix(uColorGold, uColorBronze, vMix * 0.38);
          gl_FragColor = vec4(col, glow * vAlpha * 0.72);
        }
      `,
    });

    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Pointer + Scroll reactivity (desktop pointer + mobile touch scroll)
    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };
    let scrollTilt = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetRot.y = ((e.clientX / window.innerWidth) - 0.5) * 0.36;
      targetRot.x = ((e.clientY / window.innerHeight) - 0.5) * 0.24;
    };

    const onScroll = () => {
      scrollTilt = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const mobileNow = w < 768;
      camera.aspect = w / h;
      camera.position.z = mobileNow ? 9.5 : 8.2;
      camera.updateProjectionMatrix();
      orbitGroup.position.set(mobileNow ? 0 : 1.9, mobileNow ? -0.35 : 0.1, 0);
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Pause rendering automatically when Hero is off-screen
    let inViewport = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inViewport || !renderer) return;

      const elapsed = clock.getElapsedTime();
      dustMat.uniforms.uTime.value = elapsed;

      currentRot.x += (targetRot.x - currentRot.x) * 0.04;
      currentRot.y += (targetRot.y - currentRot.y) * 0.04;

      orbitGroup.rotation.y = elapsed * 0.09 + currentRot.y + scrollTilt * 0.55;
      orbitGroup.rotation.x = currentRot.x + scrollTilt * 0.28;

      rings[0].rotation.z = elapsed * 0.08;
      rings[1].rotation.z = -elapsed * 0.06;
      rings[2].rotation.z = elapsed * 0.045;

      // Orbit the golden pearls along tilted trajectories
      const a1 = elapsed * 0.42;
      orbA.position.set(
        Math.cos(a1) * 2.35,
        Math.sin(a1) * 1.15,
        Math.sin(a1) * 1.95
      );
      const a2 = -elapsed * 0.28 + 1.8;
      orbB.position.set(
        Math.cos(a2) * 3.15,
        Math.sin(a2) * 2.1,
        Math.cos(a2) * 1.4
      );

      dustPoints.rotation.y = elapsed * 0.025 + currentRot.y * 0.4;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      ringGeos.forEach((g) => g.dispose());
      ringMats.forEach((m) => m.dispose());
      orbGeo.dispose();
      orbMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[1] overflow-hidden ${className}`}
    />
  );
}
