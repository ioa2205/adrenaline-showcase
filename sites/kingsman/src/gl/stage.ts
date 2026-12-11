"use client";

// One WebGL canvas for the whole page. Scenes (hero seam, shoe turntable) register a host
// element; the canvas moves into whichever host is on screen, renders only that scene, and
// stops entirely when none is visible or the tab is hidden. DPR is capped.
import { LinearSRGBColorSpace, WebGLRenderer } from "three";
import { gsap } from "@/lib/motion";

export interface GLScene {
  host: HTMLElement;
  /** Called once, the first time the scene becomes active. */
  init(r: WebGLRenderer): void;
  resize(w: number, h: number): void;
  render(r: WebGLRenderer, dt: number): void;
  dispose(): void;
  /** Fired when the canvas starts or stops drawing this scene. */
  onActive?(on: boolean): void;
}

let renderer: WebGLRenderer | null = null;
let failed = false;
let active: GLScene | null = null;
const scenes = new Set<GLScene>();
const inited = new WeakSet<GLScene>();
const ratio = new Map<GLScene, number>();
let io: IntersectionObserver | null = null;
let ro: ResizeObserver | null = null;
let ticking = false;

export const dprCap = () => Math.min(window.devicePixelRatio || 1, window.matchMedia("(pointer: coarse)").matches ? 1.35 : 1.5);

function make(): WebGLRenderer | null {
  if (renderer || failed) return renderer;
  try {
    const canvas = document.createElement("canvas");
    canvas.className = "gl-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "default" });
    if (!gl) throw new Error("no webgl2");
    renderer = new WebGLRenderer({ canvas, context: gl, antialias: false, alpha: false });
    renderer.outputColorSpace = LinearSRGBColorSpace; // keep sRGB values untouched end to end
    renderer.autoClear = false;
    canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
  } catch {
    failed = true;
    renderer = null;
  }
  return renderer;
}

export const glSupported = () => !!make();
/** The shared renderer (created on first call; context creation is its own task). */
export const getRenderer = () => make();

function size() {
  if (!renderer || !active) return;
  const w = active.host.clientWidth;
  const h = active.host.clientHeight;
  renderer.setPixelRatio(dprCap());
  renderer.setSize(w, h, false);
  active.resize(w, h);
}

let last = 0;
function tick(time: number) {
  if (!renderer || !active || document.hidden) return;
  const dt = last ? Math.min(0.05, time - last) : 1 / 60;
  last = time;
  active.render(renderer, dt);
}

function setActive(next: GLScene | null) {
  if (next === active) return;
  active?.onActive?.(false);
  if (active) ro?.unobserve(active.host);
  active = next;
  if (!next || !renderer) {
    if (ticking) gsap.ticker.remove(tick);
    ticking = false;
    last = 0;
    return;
  }
  if (!inited.has(next)) {
    next.init(renderer);
    inited.add(next);
  }
  next.host.appendChild(renderer.domElement);
  ro?.observe(next.host);
  size();
  next.render(renderer, 1 / 60); // never show a stale frame from the previous host
  next.onActive?.(true);
  if (!ticking) gsap.ticker.add(tick);
  ticking = true;
}

function pick() {
  let best: GLScene | null = null;
  let br = 0;
  for (const s of scenes) {
    const r = ratio.get(s) ?? 0;
    if (r > br) {
      br = r;
      best = s;
    }
  }
  setActive(best);
}

/** Returns false when WebGL is unavailable (the scene keeps its DOM fallback). */
export function addScene(scene: GLScene): (() => void) | false {
  if (!make()) return false;
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const s = [...scenes].find((x) => x.host === e.target);
          if (s) ratio.set(s, e.isIntersecting ? Math.max(e.intersectionRatio, 0.001) : 0);
        }
        pick();
      },
      { threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] },
    );
    ro = new ResizeObserver(size);
  }
  scenes.add(scene);
  io.observe(scene.host);
  return () => {
    io?.unobserve(scene.host);
    scenes.delete(scene);
    ratio.delete(scene);
    if (active === scene) setActive(null);
    if (inited.has(scene)) scene.dispose();
    inited.delete(scene);
  };
}

/** Image → texture source once decoded. */
export const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
