// Hero renderers: the WebGL seam shader (primary) and a Canvas 2D fallback with the same geometry.
import {
  LinearFilter,
  LinearSRGBColorSpace,
  Mesh,
  NoColorSpace,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Texture,
  Vector2,
  Vector3,
  Vector4,
  VideoTexture,
  WebGLRenderer,
} from "three";
import type { Rect, Seam, Vec } from "@/lib/seam";
import { sportPolygon } from "@/lib/seam";

export type Crop = { u: number; v: number; du: number; dv: number };
export type HeroFrame = {
  W: number;
  H: number;
  panels: Rect[]; // 3 classic panels (w = 0 when hidden)
  panelSrc: Crop[];
  sportRect: Rect;
  sportSrc: Crop;
  seam: Seam;
  pull: number; // px, fabric pull near the seam while it moves
  open: number; // px along the seam: stitches are sewn up to here
  fade: number; // 0..1 photo opacity
};

export interface HeroRenderer {
  readonly kind: "webgl" | "2d";
  setSize(W: number, H: number): void;
  setClassic(src: HTMLVideoElement | HTMLImageElement): void;
  render(f: HeroFrame): void;
  dispose(): void;
}

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return new Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};
const PAL = { chalk: "#e0e4e7", graphite: "#15171a", brass: "#a8875a", signal: "#ff5b1f" };

const VERT = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform sampler2D uClassic;
uniform sampler2D uSport;
uniform vec4 uPanel[3];
uniform vec4 uPanelSrc[3];
uniform vec4 uSportRect;
uniform vec4 uSportSrc;
uniform vec2 uP;
uniform vec2 uN;
uniform float uPull;
uniform float uOpen;
uniform float uFade;
uniform vec3 uChalk;
uniform vec3 uGraphite;
uniform vec3 uBrass;
uniform vec3 uSignal;

float inRect(vec2 p, vec4 r) {
  vec2 lo = smoothstep(r.xy - 0.5, r.xy + 0.5, p);
  vec2 hi = 1.0 - smoothstep(r.xy + r.zw - 0.5, r.xy + r.zw + 0.5, p);
  return lo.x * lo.y * hi.x * hi.y * step(0.5, r.z);
}
vec3 sampleIn(sampler2D tex, vec2 p, vec4 r, vec4 src) {
  vec2 l = clamp((p - r.xy) / max(r.zw, vec2(1.0)), 0.0, 1.0);
  vec2 uv = src.xy + l * src.zw;
  return texture2D(tex, vec2(uv.x, 1.0 - uv.y)).rgb;
}
float tri(float x) { return abs(fract(x) - 0.5) * 2.0; }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 T = vec2(-uN.y, uN.x);
  float d = dot(p - uP, uN);
  float t = dot(p - uP, T);

  // Fabric pull: while the seam travels, the cloth next to it lags a few pixels.
  vec2 q = p - uN * uPull * exp(-abs(d) / 70.0);

  vec3 classic = uChalk;
  for (int i = 0; i < 3; i++) {
    float m = inRect(q, uPanel[i]) * uFade;
    if (m > 0.0) {
      // neutralise the warm studio cast of the video towards the chalk page
      vec3 s = sampleIn(uClassic, q, uPanel[i], uPanelSrc[i]) * vec3(0.968, 1.024, 1.014);
      classic = mix(classic, s, m);
    }
  }
  vec3 sport = uGraphite;
  float ms = inRect(q, uSportRect) * uFade;
  if (ms > 0.0) sport = mix(sport, sampleIn(uSport, q, uSportRect, uSportSrc) * 0.9, ms);

  // Pinked edge: the Classic cloth is cut with pinking shears (10px teeth) and lies on top.
  float edge = d + (tri(t / 10.0) - 0.5) * 4.0;
  float sportMask = smoothstep(-0.7, 0.7, edge);
  vec3 col = mix(classic, sport, sportMask);
  col *= 1.0 - 0.45 * sportMask * exp(-max(edge, 0.0) / 5.0);

  // Stitches are sewn from the top down (uOpen).
  float sewn = 1.0 - smoothstep(uOpen - 16.0, uOpen, t);

  // Classic: straight lockstitch in brass, 9px inside the cloth.
  float dc = abs(d + 9.0);
  float ph = fract(t / 9.0);
  float dash = smoothstep(0.0, 0.07, ph) * (1.0 - smoothstep(0.55, 0.62, ph));
  float thread = (1.0 - smoothstep(0.45, 1.15, dc)) * dash * sewn * (1.0 - sportMask);
  col = mix(col, uBrass * (0.84 + 0.28 * (1.0 - min(dc / 1.15, 1.0))), thread);

  // Sport: flatlock zig-zag in signal orange, 10px inside.
  float zz = (tri(t / 7.0) - 0.5) * 6.0;
  float ds = abs(d - 10.0 - zz) * 0.505;
  float fl = (1.0 - smoothstep(0.35, 0.95, ds)) * sewn * sportMask;
  col = mix(col, uSignal, fl);

  gl_FragColor = vec4(col, 1.0);
}
`;

class GLRenderer implements HeroRenderer {
  readonly kind = "webgl" as const;
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private material: ShaderMaterial;
  private geometry = new PlaneGeometry(2, 2);
  private classicTex: Texture | null = null;
  private sportTex: Texture;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement, context: WebGL2RenderingContext, sport: HTMLImageElement, classic: HTMLImageElement) {
    this.renderer = new WebGLRenderer({ canvas, context, antialias: false, alpha: false, powerPreference: "default" });
    this.renderer.outputColorSpace = LinearSRGBColorSpace; // keep sRGB values untouched end to end
    this.sportTex = this.texture(sport);
    this.material = new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uRes: { value: new Vector2(1, 1) },
        uDpr: { value: 1 },
        uClassic: { value: null },
        uSport: { value: this.sportTex },
        uPanel: { value: [new Vector4(), new Vector4(), new Vector4()] },
        uPanelSrc: { value: [new Vector4(), new Vector4(), new Vector4()] },
        uSportRect: { value: new Vector4() },
        uSportSrc: { value: new Vector4() },
        uP: { value: new Vector2() },
        uN: { value: new Vector2(1, 0) },
        uPull: { value: 0 },
        uOpen: { value: 0 },
        uFade: { value: 0 },
        uChalk: { value: rgb(PAL.chalk) },
        uGraphite: { value: rgb(PAL.graphite) },
        uBrass: { value: rgb(PAL.brass) },
        uSignal: { value: rgb(PAL.signal) },
      },
    });
    this.scene.add(new Mesh(this.geometry, this.material));
    this.setClassic(classic);
  }

  private texture(img: HTMLImageElement) {
    const t = new Texture(img);
    t.colorSpace = NoColorSpace;
    t.minFilter = LinearFilter;
    t.magFilter = LinearFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  }

  setClassic(src: HTMLVideoElement | HTMLImageElement) {
    const old = this.classicTex;
    if (src instanceof HTMLVideoElement) {
      const v = new VideoTexture(src);
      v.colorSpace = NoColorSpace;
      v.minFilter = LinearFilter;
      v.magFilter = LinearFilter;
      v.generateMipmaps = false;
      this.classicTex = v;
    } else {
      this.classicTex = this.texture(src);
    }
    this.material.uniforms.uClassic.value = this.classicTex;
    old?.dispose();
  }

  setSize(W: number, H: number) {
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(W, H, false);
    this.material.uniforms.uRes.value.set(W, H);
    this.material.uniforms.uDpr.value = this.dpr;
  }

  render(f: HeroFrame) {
    const u = this.material.uniforms;
    f.panels.forEach((r, i) => u.uPanel.value[i].set(r.x, r.y, r.w, r.h));
    f.panelSrc.forEach((c, i) => u.uPanelSrc.value[i].set(c.u, c.v, c.du, c.dv));
    u.uSportRect.value.set(f.sportRect.x, f.sportRect.y, f.sportRect.w, f.sportRect.h);
    u.uSportSrc.value.set(f.sportSrc.u, f.sportSrc.v, f.sportSrc.du, f.sportSrc.dv);
    u.uP.value.set(f.seam.P.x, f.seam.P.y);
    u.uN.value.set(f.seam.N.x, f.seam.N.y);
    u.uPull.value = f.pull;
    u.uOpen.value = f.open;
    u.uFade.value = f.fade;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.classicTex?.dispose();
    this.sportTex.dispose();
    this.material.dispose();
    this.geometry.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

class Canvas2DRenderer implements HeroRenderer {
  readonly kind = "2d" as const;
  private ctx: CanvasRenderingContext2D;
  private classic: HTMLVideoElement | HTMLImageElement;
  private dpr = 1;
  private W = 1;
  private H = 1;

  constructor(
    private canvas: HTMLCanvasElement,
    private sport: HTMLImageElement,
    classic: HTMLImageElement,
  ) {
    this.ctx = canvas.getContext("2d")!;
    this.classic = classic;
  }
  setClassic(src: HTMLVideoElement | HTMLImageElement) {
    this.classic = src;
  }
  setSize(W: number, H: number) {
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.W = W;
    this.H = H;
    this.canvas.width = Math.round(W * this.dpr);
    this.canvas.height = Math.round(H * this.dpr);
  }
  private draw(img: CanvasImageSource, iw: number, ih: number, r: Rect, c: Crop) {
    if (r.w <= 0) return;
    this.ctx.drawImage(img, c.u * iw, c.v * ih, c.du * iw, c.dv * ih, r.x, r.y, r.w, r.h);
  }
  render(f: HeroFrame) {
    const { ctx } = this;
    const cw = this.classic instanceof HTMLVideoElement ? this.classic.videoWidth : this.classic.naturalWidth;
    const ch = this.classic instanceof HTMLVideoElement ? this.classic.videoHeight : this.classic.naturalHeight;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.fillStyle = PAL.chalk;
    ctx.fillRect(0, 0, this.W, this.H);
    ctx.globalAlpha = f.fade;
    if (cw) f.panels.forEach((r, i) => this.draw(this.classic, cw, ch, r, f.panelSrc[i]));
    ctx.globalAlpha = 1;
    const poly = sportPolygon(f.seam, this.W, this.H);
    if (poly.length > 2) {
      ctx.save();
      ctx.beginPath();
      poly.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = PAL.graphite;
      ctx.fillRect(0, 0, this.W, this.H);
      ctx.globalAlpha = f.fade * 0.9;
      this.draw(this.sport, this.sport.naturalWidth, this.sport.naturalHeight, f.sportRect, f.sportSrc);
      ctx.restore();
    }
    // stitches
    const { P, N } = f.seam;
    const T: Vec = { x: -N.y, y: N.x };
    const L = Math.hypot(this.W, this.H);
    const at = (t: number, d: number): Vec => ({ x: P.x + T.x * t + N.x * d, y: P.y + T.y * t + N.y * d });
    const end = Math.min(L, f.open);
    if (end > -L) {
      ctx.save();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = PAL.brass;
      ctx.setLineDash([5.6, 3.4]);
      ctx.beginPath();
      const a = at(-L, -9);
      const b = at(end, -9);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = PAL.signal;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let t = -L, k = 0; t < end; t += 3.5, k++) {
        const p = at(t, 10 + (k % 2 ? 3 : -3));
        if (k) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }
  dispose() {
    this.canvas.remove();
  }
}

/** Builds its own canvas inside `host`: a canvas that failed to become WebGL can never become 2D. */
export function createHeroRenderer(host: HTMLElement, sport: HTMLImageElement, classic: HTMLImageElement): HeroRenderer {
  const make = () => {
    const c = document.createElement("canvas");
    c.className = "absolute inset-0 h-full w-full touch-pan-y";
    c.setAttribute("aria-hidden", "true");
    host.appendChild(c);
    return c;
  };
  const canvas = make();
  const opts: WebGLContextAttributes = { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "default" };
  const gl = canvas.getContext("webgl2", opts);
  if (gl) {
    try {
      return new GLRenderer(canvas, gl, sport, classic);
    } catch {
      canvas.remove();
      return new Canvas2DRenderer(make(), sport, classic);
    }
  }
  return new Canvas2DRenderer(canvas, sport, classic);
}
