"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type FruitId = "raspberry" | "mango" | "blueberry";

export interface AnchorPoint {
  x: number;
  y: number;
}

interface FruitSpec {
  /** Lathe profile (radius, y) from bottom to top. */
  profile: [number, number][];
  body: string;
  sheen: string;
  roughness: number;
  clearcoat: number;
  /** Bottom → middle → top colours (vertex gradient). */
  gradient?: [string, string, string];
  cap: { shell: string; mousse: string; confit: string };
  drupelets?: { count: number; radius: number; color: string };
  crown?: string;
  stem?: string;
  scale: [number, number, number];
  tilt: number;
}

const SPECS: Record<FruitId, FruitSpec> = {
  raspberry: {
    profile: [
      [0.0, -0.78],
      [0.34, -0.74],
      [0.55, -0.62],
      [0.66, -0.42],
      [0.68, -0.18],
      [0.63, 0.08],
      [0.54, 0.34],
      [0.41, 0.58],
      [0.24, 0.78],
      [0.0, 0.88],
    ],
    body: "#3d040b",
    sheen: "#ff5c74",
    roughness: 0.3,
    clearcoat: 0.9,
    cap: { shell: "#8e0f22", mousse: "#f3d2d3", confit: "#a70f2b" },
    drupelets: { count: 168, radius: 0.118, color: "#b0102a" },
    scale: [1, 1, 1],
    tilt: 0.08,
  },
  mango: {
    profile: [
      [0.0, -1.0],
      [0.34, -0.95],
      [0.6, -0.8],
      [0.75, -0.52],
      [0.8, -0.16],
      [0.78, 0.2],
      [0.68, 0.52],
      [0.48, 0.8],
      [0.22, 0.96],
      [0.0, 1.0],
    ],
    body: "#ffffff",
    sheen: "#ffe3a0",
    roughness: 0.28,
    clearcoat: 0.85,
    gradient: ["#f2b51c", "#f39a1a", "#d9452b"],
    cap: { shell: "#e59a14", mousse: "#fbe5ab", confit: "#f07f10" },
    stem: "#5d4a1d",
    scale: [0.86, 0.95, 0.7],
    tilt: -0.75,
  },
  blueberry: {
    profile: [
      [0.0, -0.6],
      [0.4, -0.56],
      [0.66, -0.4],
      [0.78, -0.14],
      [0.78, 0.12],
      [0.7, 0.35],
      [0.52, 0.52],
      [0.3, 0.6],
      [0.13, 0.59],
      [0.0, 0.54],
    ],
    body: "#2c3a63",
    sheen: "#b8c6e6",
    roughness: 0.55,
    clearcoat: 0.25,
    cap: { shell: "#1f2a4a", mousse: "#e6deec", confit: "#4b2259" },
    crown: "#1b2442",
    scale: [1.08, 1.08, 1.08],
    tilt: 0.32,
  },
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const TAU = Math.PI * 2;

/** Rim light picks up each dessert's colour so the whole scene shifts with it. */
const RIM: Record<FruitId, string> = { raspberry: "#ff7d92", mango: "#ffb36b", blueberry: "#a5b2ff" };
/** Seconds: grow-in of a new dessert, and the yaw (radians) it spins in from. */
const SWAP_S = 0.95;
const SPIN_IN = 2.1;

interface BuiltFruit {
  id: FruitId;
  root: THREE.Group;
  halves: [THREE.Group, THREE.Group];
  planes: [THREE.Plane, THREE.Plane];
  anchors: THREE.Vector3[];
  height: number;
  width: number;
  dispose: () => void;
}

function buildFruit(id: FruitId): BuiltFruit {
  const spec = SPECS[id];
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T) => {
    disposables.push(x);
    return x;
  };

  const profile = new THREE.SplineCurve(spec.profile.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(72);
  profile[0].x = 0;
  profile[profile.length - 1].x = 0;
  const rAt = (y: number) => {
    let best = profile[0];
    for (const p of profile) if (Math.abs(p.y - y) < Math.abs(best.y - y)) best = p;
    return best.x;
  };
  const minY = profile[0].y;
  const maxY = Math.max(...profile.map((p) => p.y));

  const root = new THREE.Group();
  const halves: [THREE.Group, THREE.Group] = [new THREE.Group(), new THREE.Group()];
  const planes: [THREE.Plane, THREE.Plane] = [new THREE.Plane(), new THREE.Plane()];
  root.add(halves[0], halves[1]);

  const bodyMat = track(
    new THREE.MeshPhysicalMaterial({
      color: spec.body,
      // under drupelets the body only shows in the gaps: keep it matte and dark
      roughness: spec.drupelets ? 0.75 : spec.roughness,
      clearcoat: spec.drupelets ? 0 : spec.clearcoat,
      clearcoatRoughness: 0.22,
      sheen: 0.6,
      sheenColor: new THREE.Color(spec.sheen),
      sheenRoughness: 0.55,
      vertexColors: Boolean(spec.gradient),
      // half-lathe winding faces inward; render both sides so the outer wall always occludes the caps
      side: THREE.DoubleSide,
    }),
  );

  const capMats = {
    shell: track(new THREE.MeshStandardMaterial({ color: spec.cap.shell, roughness: 0.42, side: THREE.DoubleSide })),
    mousse: track(new THREE.MeshStandardMaterial({ color: spec.cap.mousse, roughness: 0.9, side: THREE.DoubleSide })),
    confit: track(
      new THREE.MeshPhysicalMaterial({
        color: spec.cap.confit,
        roughness: 0.18,
        clearcoat: 1,
        side: THREE.DoubleSide,
      }),
    ),
  };

  const capShape = (k: number, ky: number, dy = 0, wobble = 0) => {
    const shape = new THREE.Shape();
    const pts = profile.map((p, i) => {
      const w = wobble ? 1 + Math.sin(i * 1.7) * wobble : 1;
      return new THREE.Vector2(p.x * k * w, p.y * ky + dy);
    });
    shape.moveTo(pts[0].x, pts[0].y);
    for (const p of pts) shape.lineTo(p.x, p.y);
    for (let i = pts.length - 1; i >= 0; i--) shape.lineTo(-pts[i].x, pts[i].y);
    return shape;
  };

  const shellGeo = track(new THREE.ShapeGeometry(capShape(0.995, 0.995), 1));
  const mousseGeo = track(new THREE.ShapeGeometry(capShape(0.86, 0.88, 0.0), 1));
  const confitGeo = track(new THREE.ShapeGeometry(capShape(0.42, 0.46, 0.02, 0.06), 1));

  halves.forEach((half, side) => {
    const sign = side === 0 ? -1 : 1; // 0 = left (x ≤ 0), 1 = right (x ≥ 0)
    const geo = track(new THREE.LatheGeometry(profile, 72, side === 0 ? Math.PI : 0, Math.PI));
    if (spec.gradient) {
      const [a, b, c] = spec.gradient.map((h) => new THREE.Color(h));
      const pos = geo.attributes.position;
      const colors = new Float32Array(pos.count * 3);
      const tmp = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const t = (pos.getY(i) - minY) / (maxY - minY);
        const blush = clamp01((pos.getZ(i) + 0.2) * 0.9) * clamp01((t - 0.35) * 1.6);
        if (t < 0.5) tmp.copy(a).lerp(b, t * 2);
        else tmp.copy(b).lerp(c, (t - 0.5) * 2 * 0.55 + blush * 0.45);
        colors.set([tmp.r, tmp.g, tmp.b], i * 3);
      }
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    }
    half.add(new THREE.Mesh(geo, bodyMat));

    // Cross-section caps, layered towards the open side.
    const capRot = sign < 0 ? Math.PI / 2 : -Math.PI / 2;
    (
      [
        [shellGeo, capMats.shell, 0.002],
        [mousseGeo, capMats.mousse, 0.004],
        [confitGeo, capMats.confit, 0.006],
      ] as const
    ).forEach(([g, m, off]) => {
      const cap = new THREE.Mesh(g, m);
      cap.rotation.y = capRot;
      cap.position.x = -sign * off;
      half.add(cap);
    });

    const clipMat = (color: string, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
      track(
        new THREE.MeshPhysicalMaterial({
          color,
          roughness: spec.roughness,
          clearcoat: spec.clearcoat,
          clearcoatRoughness: 0.2,
          sheen: 0.25,
          sheenColor: new THREE.Color(spec.sheen),
          clippingPlanes: [planes[side]],
          side: THREE.DoubleSide,
          ...extra,
        }),
      );

    if (spec.drupelets) {
      const { count, radius, color } = spec.drupelets;
      const sphere = track(new THREE.SphereGeometry(1, 16, 12));
      const mat = clipMat(color);
      const golden = Math.PI * (3 - Math.sqrt(5));
      const dummy = new THREE.Object3D();
      const matrices: THREE.Matrix4[] = [];
      for (let i = 0; i < count; i++) {
        const t = 0.08 + (0.84 * (i + 0.5)) / count;
        const idx = Math.min(profile.length - 2, Math.floor(t * (profile.length - 1)));
        const p = profile[idx];
        const q = profile[idx + 1];
        const nr = q.y - p.y;
        const ny = -(q.x - p.x);
        const nl = Math.hypot(nr, ny) || 1;
        const a = i * golden;
        const sx = Math.sin(a);
        const cz = Math.cos(a);
        const x = p.x * sx;
        if (Math.sign(x || 1) !== sign && Math.abs(x) > radius) continue;
        const n = new THREE.Vector3((nr / nl) * sx, ny / nl, (nr / nl) * cz);
        const pos = new THREE.Vector3(p.x * sx, p.y, p.x * cz).addScaledVector(n, radius * 0.15);
        const taper = 0.7 + 0.3 * Math.min(1, p.x / 0.45);
        const s = radius * taper * (0.88 + ((i * 37) % 10) / 45);
        dummy.position.copy(pos);
        dummy.lookAt(pos.clone().add(n));
        dummy.scale.set(s, s, s * 0.82);
        dummy.updateMatrix();
        matrices.push(dummy.matrix.clone());
      }
      const inst = new THREE.InstancedMesh(sphere, mat, matrices.length);
      matrices.forEach((m, i) => inst.setMatrixAt(i, m));
      inst.instanceMatrix.needsUpdate = true;
      half.add(inst);
    }

    if (spec.crown) {
      const cone = track(new THREE.ConeGeometry(0.075, 0.2, 5));
      const mat = clipMat(spec.crown, { roughness: 0.7, clearcoat: 0 });
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3;
        const x = Math.sin(a) * 0.16;
        if (Math.sign(x || 1) !== sign && Math.abs(x) > 0.08) continue;
        const m = new THREE.Mesh(cone, mat);
        m.position.set(x, maxY - 0.02, Math.cos(a) * 0.16);
        m.lookAt(new THREE.Vector3(Math.sin(a) * 0.6, maxY + 0.45, Math.cos(a) * 0.6));
        m.rotateX(Math.PI / 2);
        half.add(m);
      }
    }

    if (spec.stem && sign > 0) {
      const stem = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.035, 0.05, 0.16, 10)),
        clipMat(spec.stem, { roughness: 0.8, clearcoat: 0 }),
      );
      stem.position.set(0, maxY + 0.05, 0);
      half.add(stem);
    }
  });

  root.rotation.z = spec.tilt;

  // Label anchors in the left half's local space (its cut face turns to the camera).
  const yShell = minY + (maxY - minY) * 0.62;
  const yMousse = minY + (maxY - minY) * 0.3;
  const anchors = [
    new THREE.Vector3(0.008, yShell, rAt(yShell) * 0.97),
    new THREE.Vector3(0.008, yMousse, rAt(yMousse) * 0.66),
    new THREE.Vector3(0.008, 0.02, 0.0),
  ];

  return {
    id,
    root,
    halves,
    planes,
    anchors,
    height: (maxY - minY) * spec.scale[1],
    width: 2 * Math.max(...profile.map((p) => p.x)) * Math.max(spec.scale[0], spec.scale[2]),
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

function makeDotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.45)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(10,0,2,0.75)");
  grad.addColorStop(0.55, "rgba(10,0,2,0.25)");
  grad.addColorStop(1, "rgba(10,0,2,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface ArtFruit3DProps {
  fruit: FruitId;
  /** 0 = closed, 1 = fully opened. Written by the scroll timeline. */
  progressRef: React.RefObject<number>;
  reduced: boolean;
  label: string;
  onFallback: () => void;
  onAnchors?: (points: AnchorPoint[], open: number) => void;
  /** Called when the visitor starts spinning the dessert by hand. */
  onInteract?: () => void;
  /** Called once, after the first frame is on screen. */
  onReady?: () => void;
}

export function ArtFruit3D({ fruit, progressRef, reduced, label, onFallback, onAnchors, onInteract, onReady }: ArtFruit3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const fruitRef = useRef(fruit);
  const onAnchorsRef = useRef(onAnchors);
  const onFallbackRef = useRef(onFallback);
  const reducedRef = useRef(reduced);
  const labelRef = useRef(label);
  const onInteractRef = useRef(onInteract);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    labelRef.current = label;
    onAnchorsRef.current = onAnchors;
    onFallbackRef.current = onFallback;
    reducedRef.current = reduced;
    onInteractRef.current = onInteract;
    onReadyRef.current = onReady;
  });

  useEffect(() => {
    fruitRef.current = fruit;
  }, [fruit]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      onFallbackRef.current();
      return;
    }

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.localClippingEnabled = true;
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", labelRef.current);
    host.appendChild(canvas);

    const onLost = (e: Event) => {
      e.preventDefault();
      onFallbackRef.current();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTex = pmrem.fromScene(room, 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.42;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(0, 0, 7);

    const key = new THREE.DirectionalLight("#fff0e4", 2.4);
    key.position.set(-3, 4, 5);
    const rim = new THREE.DirectionalLight("#ff8296", 2.6);
    rim.position.set(4, 2.5, -4);
    const fill = new THREE.DirectionalLight("#ffd6c4", 0.55);
    fill.position.set(3, -2, 4);
    scene.add(key, rim, fill);

    const shadowTex = makeShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    scene.add(shadow);

    const stage = new THREE.Group();
    scene.add(stage);

    // Built desserts are cached: auto-cycling never rebuilds geometry.
    const cache = new Map<FruitId, BuiltFruit>();
    const getFruit = (id: FruitId) => {
      let f = cache.get(id);
      if (!f) {
        f = buildFruit(id);
        cache.set(id, f);
      }
      return f;
    };
    let current = getFruit(fruitRef.current);
    let currentId = fruitRef.current;
    let outgoing: BuiltFruit | null = null;
    const intro = !reducedRef.current;
    let swapT = intro ? 0 : 1; // 0..1 grow-in of `current` (also the first-load entrance)
    let outT = 0; // 1..0 shrink of `outgoing`
    stage.add(current.root);
    rim.color.set(RIM[currentId]);
    const rimTarget = new THREE.Color(RIM[currentId]);

    // Warm the other desserts once the page is idle so the first swap doesn't hitch.
    const warm = window.setTimeout(() => {
      (Object.keys(SPECS) as FruitId[]).forEach(getFruit);
    }, 1800);

    // Sugar dust: a few soft motes orbiting the dessert, gone once it opens.
    const DUST = isCoarse ? 22 : 34;
    const dustSeed = Array.from({ length: DUST }, () => ({
      r: 1.15 + Math.random() * 1.0,
      a: Math.random() * TAU,
      y: (Math.random() * 2 - 1) * 1.05,
      s: 0.12 + Math.random() * 0.22,
      p: Math.random() * TAU,
    }));
    const dustPos = new Float32Array(DUST * 3);
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dotTex = makeDotTexture();
    const dustMat = new THREE.PointsMaterial({
      size: 0.045,
      map: dotTex,
      color: "#ffe2e6",
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    dust.frustumCulled = false;
    scene.add(dust);

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Grab-and-spin with inertia (mouse drag or a horizontal swipe; vertical swipes still scroll).
    const drag = { active: false, moved: false, id: -1, lastX: 0, lastT: 0, vel: 0, yaw: 0 };
    const fruitScreen = { x: 0, y: 0, r: 0 };
    let lastOpen = 0;
    const overFruit = (e: PointerEvent, pad: number) => {
      const rect = host.getBoundingClientRect();
      const dx = e.clientX - rect.left - fruitScreen.x;
      const dy = e.clientY - rect.top - fruitScreen.y;
      return dx * dx + dy * dy < (fruitScreen.r * pad) ** 2;
    };
    const onDown = (e: PointerEvent) => {
      if (reducedRef.current || e.button > 0 || lastOpen > 0.05) return;
      if (!overFruit(e, e.pointerType === "mouse" ? 1 : 1.25)) return;
      drag.active = true;
      drag.moved = false;
      drag.id = e.pointerId;
      drag.lastX = e.clientX;
      drag.lastT = performance.now();
      drag.vel = 0;
      if (e.pointerType === "mouse") {
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
      }
      start();
    };
    const onMove = (e: PointerEvent) => {
      if (drag.active && e.pointerId === drag.id) {
        const now = performance.now();
        const dx = e.clientX - drag.lastX;
        const d = (dx / Math.max(320, width)) * 5.2;
        drag.yaw += d;
        drag.vel = drag.vel * 0.35 + (d / Math.max(0.008, (now - drag.lastT) / 1000)) * 0.65;
        drag.lastX = e.clientX;
        drag.lastT = now;
        if (!drag.moved && Math.abs(dx) > 2) {
          drag.moved = true;
          onInteractRef.current?.();
        }
        return;
      }
      if (e.pointerType === "mouse") canvas.style.cursor = lastOpen < 0.05 && overFruit(e, 1) ? "grab" : "";
    };
    const onUp = (e: PointerEvent) => {
      if (!drag.active || e.pointerId !== drag.id) return;
      drag.active = false;
      if (performance.now() - drag.lastT > 90) drag.vel = 0; // held still before release
      drag.vel = Math.max(-9, Math.min(9, drag.vel));
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      canvas.style.cursor = e.pointerType === "mouse" && overFruit(e, 1) ? "grab" : "";
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(host);
    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const tmp = new THREE.Vector3();
    const anchorOut: AnchorPoint[] = [
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 0 },
    ];
    let smooth = progressRef.current ?? 0;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    let shown = false;

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const isReduced = reducedRef.current;
      time += isReduced ? 0 : dt;

      // fruit swap
      if (fruitRef.current !== currentId) {
        if (outgoing) stage.remove(outgoing.root);
        outgoing = current;
        outT = 1;
        current = getFruit(fruitRef.current);
        currentId = fruitRef.current;
        swapT = 0;
        stage.add(current.root);
        rimTarget.set(RIM[currentId]);
      }
      if (outgoing) {
        outT = isReduced ? 0 : Math.max(0, outT - dt / 0.38);
        if (outT <= 0) {
          stage.remove(outgoing.root);
          outgoing = null;
        }
      }
      swapT = isReduced ? 1 : Math.min(1, swapT + dt / SWAP_S);
      rim.color.lerp(rimTarget, isReduced ? 1 : 1 - Math.exp(-dt * 3));

      // hand spin: inertia after release
      if (!drag.active) {
        drag.yaw += drag.vel * dt;
        drag.vel *= Math.exp(-dt * 2.4);
      }

      // key light drifts in a slow orbit so the glaze sheen keeps moving
      const la = time * 0.3;
      key.position.set(-3 + Math.sin(la) * 2.4, 4 + Math.cos(la * 0.7) * 0.7, 5 + Math.cos(la) * 1.3);

      const target = progressRef.current ?? 0;
      smooth = isReduced ? target : smooth + (target - smooth) * (1 - Math.exp(-dt * 7));
      const open = ease(clamp01((smooth - 0.06) / 0.64));
      lastOpen = open;

      const portrait = width / height < 0.85;
      const sep = (portrait ? 0.58 : 0.92) * open;
      const angle = (portrait ? 1.0 : 1.12) * open;

      // camera distance: fit the closed fruit by height and the opened pair by width
      const fitH = (frac: number) => 1.9 / (2 * tanHalf * frac);
      const fitW = (w: number, frac: number) => w / (2 * tanHalf * camera.aspect * frac);
      const fw = Math.max(current.width, 1.2);
      const closedDist = Math.max(fitH(portrait ? 0.34 : 0.52), fitW(fw * 1.15, portrait ? 0.72 : 0.4));
      const openDist = Math.max(closedDist, fitW(2 * sep + fw * 1.12, portrait ? 0.9 : 0.56));
      const dist = closedDist + (openDist - closedDist) * open;
      camera.position.set(0, 0, dist);
      camera.lookAt(0, 0, 0);
      const viewH = 2 * dist * tanHalf;
      const viewW = viewH * camera.aspect;

      // stage placement: right of the copy on landscape, above it on portrait
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      if (portrait) stage.position.set(0, viewH * (0.2 + 0.02 * open), 0);
      else stage.position.set(viewW * (0.2 - 0.04 * open), viewH * 0.02, 0);
      // a hand spin eases back to a whole turn as the dessert opens, so the cut faces the camera
      const handYaw = drag.yaw + (Math.round(drag.yaw / TAU) * TAU - drag.yaw) * open;
      stage.rotation.y = (isReduced ? 0 : Math.sin(time * 0.45) * 0.55 * (1 - open)) + handYaw + pointer.x * 0.25;
      stage.rotation.x = 0.12 + pointer.y * 0.12 - open * 0.08;
      const bob = isReduced ? 0 : Math.sin(time * 1.3) * 0.045 * (1 - open);

      const place = (f: BuiltFruit, scale: number, yaw: number) => {
        const [l, r] = f.halves;
        l.position.x = -sep;
        r.position.x = sep;
        l.rotation.y = -angle;
        r.rotation.y = angle;
        f.root.position.y = bob;
        f.root.rotation.y = yaw * (1 - open);
        const s = SPECS[f.id].scale;
        f.root.scale.set(s[0] * scale, s[1] * scale, s[2] * scale);
      };
      const back = (t: number) => {
        const c1 = 1.70158;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      };
      place(current, Math.max(0.0001, back(swapT)), SPIN_IN * (1 - easeOut(swapT)));
      if (outgoing) place(outgoing, Math.max(0.0001, outT * outT), -1.4 * (1 - outT));

      stage.updateMatrixWorld(true);
      const updatePlanes = (f: BuiltFruit) => {
        f.planes[0].set(new THREE.Vector3(-1, 0, 0), 0).applyMatrix4(f.halves[0].matrixWorld);
        f.planes[1].set(new THREE.Vector3(1, 0, 0), 0).applyMatrix4(f.halves[1].matrixWorld);
      };
      updatePlanes(current);
      if (outgoing) updatePlanes(outgoing);

      const bottom = stage.position.y - (current.height / 2) * 1.05 - 0.08;
      shadow.position.set(stage.position.x, bottom, 0);
      const sw = 1.9 + sep * 1.6;
      shadow.scale.set(sw, 1.1, 1);
      shadowMat.opacity = 0.55 * (1 - open * 0.45) * Math.min(1, swapT * 1.6 + (outgoing ? outT : 0));

      // sugar dust orbits the stage, fades as the dessert opens
      const dustAlpha = isReduced ? 0 : 0.5 * (1 - open) * clamp01(time / 1.6);
      dustMat.opacity = dustAlpha;
      dust.visible = dustAlpha > 0.01;
      if (dust.visible) {
        for (let i = 0; i < DUST; i++) {
          const d = dustSeed[i];
          const a = d.a + time * d.s * 0.5;
          dustPos[i * 3] = stage.position.x + Math.cos(a) * d.r;
          dustPos[i * 3 + 1] = stage.position.y + d.y + Math.sin(time * 0.55 + d.p) * 0.09;
          dustPos[i * 3 + 2] = Math.sin(a) * d.r * 0.7;
        }
        dustGeo.attributes.position.needsUpdate = true;
      }

      // screen-space disc of the dessert, for the grab cursor and drag hit test
      tmp.copy(stage.position).project(camera);
      fruitScreen.x = ((tmp.x + 1) / 2) * width;
      fruitScreen.y = ((1 - tmp.y) / 2) * height;
      fruitScreen.r = ((Math.max(current.height, fw) / 2) * 1.05 * height) / viewH;

      renderer.render(scene, camera);
      if (!shown) {
        shown = true;
        onReadyRef.current?.();
      }

      const cb = onAnchorsRef.current;
      if (cb) {
        current.anchors.forEach((a, i) => {
          tmp.copy(a).applyMatrix4(current.halves[0].matrixWorld).project(camera);
          anchorOut[i].x = ((tmp.x + 1) / 2) * width;
          anchorOut[i].y = ((1 - tmp.y) / 2) * height;
        });
        cb(anchorOut, open);
      }

      const settling = Math.abs(target - smooth) > 0.0005 || swapT < 1 || outgoing !== null;
      if (visible && !document.hidden && (!isReduced || settling)) start();
    };

    function start() {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }
    start();

    // In reduced-motion mode the loop sleeps; wake it when progress or fruit changes.
    const wake = window.setInterval(() => {
      if (reducedRef.current && visible) start();
    }, 250);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(wake);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.clearTimeout(warm);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      cache.forEach((f) => f.dispose());
      dustGeo.dispose();
      dustMat.dispose();
      dotTex.dispose();
      shadow.geometry.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTex.dispose();
      pmrem.dispose();
      room.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [progressRef]);

  useEffect(() => {
    hostRef.current?.querySelector("canvas")?.setAttribute("aria-label", label);
  }, [label]);

  return <div ref={hostRef} className="absolute inset-0 touch-pan-y" />;
}
