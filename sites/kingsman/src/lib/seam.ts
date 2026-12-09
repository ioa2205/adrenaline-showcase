// The seam: one straight cut, described by a point P and a unit normal N pointing into the Sport side.
// Shared by the hero shader, its 2D fallback, the clipped DOM layers and the nav.

export type Vec = { x: number; y: number };
export type Seam = { P: Vec; N: Vec };
export type Rect = { x: number; y: number; w: number; h: number };

export const signedDist = (s: Seam, x: number, y: number) => (x - s.P.x) * s.N.x + (y - s.P.y) * s.N.y;

/** Rectangle (0,0,w,h) ∩ {d > 0}: the Sport side as a convex polygon (Sutherland–Hodgman, one plane). */
export function sportPolygon(s: Seam, w: number, h: number, dy = 0): Vec[] {
  const corners: Vec[] = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h },
  ];
  const out: Vec[] = [];
  for (let i = 0; i < 4; i++) {
    const a = corners[i];
    const b = corners[(i + 1) % 4];
    const da = signedDist(s, a.x, a.y + dy);
    const db = signedDist(s, b.x, b.y + dy);
    if (da >= 0) out.push(a);
    if ((da >= 0) !== (db >= 0)) {
      const t = da / (da - db);
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  return out;
}

export function polygonCss(pts: Vec[], w: number, h: number): string {
  if (pts.length < 3) return "inset(0 0 100% 0)";
  const area = Math.abs(pts.reduce((a, p, i) => a + p.x * pts[(i + 1) % pts.length].y - pts[(i + 1) % pts.length].x * p.y, 0)) / 2;
  if (area >= w * h - 1) return "none";
  return `polygon(${pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(",")})`;
}

/** How far P must travel along N for the Sport side to leave the rectangle entirely. */
export function closeDistance(s: Seam, w: number, h: number) {
  return Math.max(signedDist(s, 0, 0), signedDist(s, w, 0), signedDist(s, w, h), signedDist(s, 0, h), 0) + 24;
}

export const shift = (s: Seam, by: number): Seam => ({ P: { x: s.P.x + s.N.x * by, y: s.P.y + s.N.y * by }, N: s.N });

/** Rotate a seam around its point by `rad`. */
export const rotate = (s: Seam, rad: number): Seam => {
  const c = Math.cos(rad);
  const n = Math.sin(rad);
  return { P: s.P, N: { x: s.N.x * c - s.N.y * n, y: s.N.x * n + s.N.y * c } };
};

/** Cover-fit `rect` from a source region of an image; returns the crop in 0..1 image space (top-left origin). */
export function coverCrop(
  rect: Rect,
  img: { w: number; h: number },
  region: { x: number; y: number; w: number; h: number } = { x: 0, y: 0, w: img.w, h: img.h },
  focus: Vec = { x: 0.5, y: 0.2 },
) {
  if (rect.w <= 0 || rect.h <= 0) return { u: 0, v: 0, du: 0, dv: 0 };
  const s = Math.max(rect.w / region.w, rect.h / region.h);
  const sw = rect.w / s;
  const sh = rect.h / s;
  const x = region.x + (region.w - sw) * focus.x;
  const y = region.y + (region.h - sh) * focus.y;
  return { u: x / img.w, v: y / img.h, du: sw / img.w, dv: sh / img.h };
}

// ───────── Live registry: sections that draw a seam publish it here, the nav follows. ─────────

export type SeamSource = {
  el: HTMLElement;
  /** Seam in the element's own coordinates, or a solid theme. */
  get: () => Seam | "classic" | "sport";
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
