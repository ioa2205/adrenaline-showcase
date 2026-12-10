// The seam: a stitched line that splits Classic (left) from Sport (right).
// One description is shared by the hero shader, the clipped DOM type layers and the nav.

export type Vec = { x: number; y: number };
export type Rect = { x: number; y: number; w: number; h: number };

/** A seam inside a W×H box. Sport lies to the right of x(y). */
export type SeamShape = {
  W: number;
  H: number;
  /** Rest line: x at the top and at the bottom edge. */
  x0: number;
  x1: number;
  /** Gaussian pull toward the pointer or finger. */
  bendY: number;
  bendAmp: number;
  bendW: number;
  /** 0 → sewn shut (all Classic), 1 → open at rest. Opens from the top down. */
  zip: number;
  /** 0 → at rest, 1 → pulled shut again (scroll). Closes from the bottom up. */
  close: number;
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const outCubic = (v: number) => 1 - Math.pow(1 - v, 3);
const inOutCubic = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

export const ZIP_SPREAD = 0.45;
export const CLOSE_SPREAD = 0.3;

export function seamX(s: SeamShape, y: number): number {
  const v = y / s.H;
  const rest = s.x0 + (s.x1 - s.x0) * v + s.bendAmp * Math.exp(-(((y - s.bendY) / s.bendW) ** 2));
  const off = s.W + 48 + Math.abs(s.x1 - s.x0);
  const f = outCubic(clamp01(s.zip * (1 + ZIP_SPREAD) - v * ZIP_SPREAD));
  const c = inOutCubic(clamp01(s.close * (1 + CLOSE_SPREAD) - (1 - v) * CLOSE_SPREAD));
  const x = off + (rest - off) * f;
  return x + (off - x) * c;
}

/** Sport side as a polygon, sampled along the seam. */
export function sportPoly(s: SeamShape, steps = 36): Vec[] {
  const pts: Vec[] = [];
  for (let i = 0; i <= steps; i++) {
    const y = (i / steps) * s.H;
    pts.push({ x: Math.max(-2, Math.min(s.W + 2, seamX(s, y))), y });
  }
  pts.push({ x: s.W + 2, y: s.H }, { x: s.W + 2, y: 0 });
  return pts;
}

export function polygonCss(pts: Vec[]): string {
  if (pts.length < 3) return "inset(0 0 0 100%)";
  return `polygon(${pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(",")})`;
}

export const pathOf = (pts: Vec[]) => (pts.length > 2 ? `M${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}Z` : "");

/** Cover-fit `rect` from a region of an image; returns the crop in 0..1 image space (top-left origin). */
export function coverCrop(
  rect: Rect,
  img: { w: number; h: number },
  region: { x: number; y: number; w: number; h: number } = { x: 0, y: 0, w: img.w, h: img.h },
  focus: Vec = { x: 0.5, y: 0.2 },
) {
  if (rect.w <= 0 || rect.h <= 0) return { u: 0, v: 0, du: 0, dv: 0 };
  const k = Math.max(rect.w / region.w, rect.h / region.h);
  const sw = rect.w / k;
  const sh = rect.h / k;
  const x = region.x + (region.w - sw) * focus.x;
  const y = region.y + (region.h - sh) * focus.y;
  return { u: x / img.w, v: y / img.h, du: sw / img.w, dv: sh / img.h };
}

// ───────── Live registry: sections that split the page publish their Sport region; the nav follows. ─────────

export type SeamSource = {
  el: HTMLElement;
  /** Solid edition, or the Sport region as polygons in the element's own coordinates. */
  get: () => "classic" | "sport" | Vec[][];
};

const sources = new Set<SeamSource>();
export const seamSources = {
  add(s: SeamSource) {
    sources.add(s);
    return () => {
      sources.delete(s);
    };
  },
  all: () => sources,
};
