"use client";

// The cover shader: Classic photos on chalk, Sport photo on graphite, one living seam between.
// The Classic cloth is cut with pinking shears and lies on top; a brass lockstitch runs inside
// it, a signal flatlock inside the Sport side. Both are sewn top to bottom by uSewn.
import {
  LinearFilter,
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
  type WebGLRenderer,
} from "three";
import { CLOSE_SPREAD, ZIP_SPREAD, type Rect, type SeamShape } from "@/lib/seam";
import { dprCap } from "./stage";

export type Crop = { u: number; v: number; du: number; dv: number };
export type HeroFrame = {
  seam: SeamShape;
  panels: Rect[]; // 3 Classic frames (w = 0 when hidden at this width)
  panelSrc: Crop[];
  sport: Rect;
  sportSrc: Crop;
  sewn: number; // px along the seam
  fade: number; // 0..1 photos
  zoom: number; // photo scale around each frame's centre (settle + scroll)
  pull: number; // px, the cloth lag next to a moving seam
};

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return new Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
};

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
uniform vec4 uLine;   // x0, x1, H, W
uniform vec4 uBend;   // bendY, bendAmp, bendW, -
uniform vec2 uState;  // zip, close
uniform float uSewn;
uniform float uFade;
uniform float uZoom;
uniform float uPull;
uniform vec3 uChalk;
uniform vec3 uGraphite;
uniform vec3 uBrass;
uniform vec3 uSignal;

float sat(float v) { return clamp(v, 0.0, 1.0); }
float outCubic(float v) { return 1.0 - pow(1.0 - v, 3.0); }
float inOutCubic(float v) { return v < 0.5 ? 4.0 * v * v * v : 1.0 - pow(-2.0 * v + 2.0, 3.0) / 2.0; }

float seamX(float y) {
  float H = uLine.z;
  float v = y / H;
  float rest = uLine.x + (uLine.y - uLine.x) * v + uBend.y * exp(-pow((y - uBend.x) / uBend.z, 2.0));
  float off = uLine.w + 48.0 + abs(uLine.y - uLine.x);
  float f = outCubic(sat(uState.x * (1.0 + ${ZIP_SPREAD.toFixed(3)}) - v * ${ZIP_SPREAD.toFixed(3)}));
  float c = inOutCubic(sat(uState.y * (1.0 + ${CLOSE_SPREAD.toFixed(3)}) - (1.0 - v) * ${CLOSE_SPREAD.toFixed(3)}));
  float x = off + (rest - off) * f;
  return x + (off - x) * c;
}

float inRect(vec2 p, vec4 r) {
  vec2 lo = smoothstep(r.xy - 0.5, r.xy + 0.5, p);
  vec2 hi = 1.0 - smoothstep(r.xy + r.zw - 0.5, r.xy + r.zw + 0.5, p);
  return lo.x * lo.y * hi.x * hi.y * step(0.5, r.z);
}
vec3 sampleIn(sampler2D tex, vec2 p, vec4 r, vec4 src) {
  vec2 l = clamp((p - r.xy) / max(r.zw, vec2(1.0)), 0.0, 1.0);
  l = (l - 0.5) / uZoom + 0.5;
  vec2 uv = src.xy + l * src.zw;
  return texture2D(tex, vec2(uv.x, 1.0 - uv.y)).rgb;
}
float tri(float x) { return abs(fract(x) - 0.5) * 2.0; }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
  float sx = seamX(p.y);
  float slope = (seamX(p.y + 1.5) - seamX(p.y - 1.5)) / 3.0;
  float cs = inversesqrt(1.0 + slope * slope);
  float d = (p.x - sx) * cs;                       // signed distance, + on the Sport side
  float t = p.y * length(vec2((uLine.y - uLine.x) / uLine.z, 1.0)); // arc length (approx.)

  // the cloth beside a moving seam lags a few pixels
  vec2 q = p - vec2(uPull * exp(-abs(d) / 80.0), 0.0);

  vec3 classic = uChalk;
  for (int i = 0; i < 3; i++) {
    float m = inRect(q, uPanel[i]) * uFade;
    if (m > 0.0) classic = mix(classic, sampleIn(uClassic, q, uPanel[i], uPanelSrc[i]) * vec3(0.972, 1.02, 1.012), m);
  }
  vec3 sport = uGraphite;
  float ms = inRect(q, uSportRect) * uFade;
  if (ms > 0.0) sport = mix(sport, sampleIn(uSport, q, uSportRect, uSportSrc) * 0.92, ms);

  // pinking-shear edge; the Classic cloth lies on top and casts a short shadow
  float edge = d + (tri(t / 10.0) - 0.5) * 4.0;
  float sm = smoothstep(-0.7, 0.7, edge);
  vec3 col = mix(classic, sport, sm);
  col *= 1.0 - 0.42 * sm * exp(-max(edge, 0.0) / 6.0);

  float sewn = 1.0 - smoothstep(uSewn - 18.0, uSewn, t);

  // brass lockstitch, 9px inside the Classic cloth
  float dc = abs(d + 9.0);
  float ph = fract(t / 9.0);
  float dash = smoothstep(0.0, 0.07, ph) * (1.0 - smoothstep(0.55, 0.62, ph));
  float thread = (1.0 - smoothstep(0.45, 1.15, dc)) * dash * sewn * (1.0 - sm);
  col = mix(col, uBrass * (0.86 + 0.26 * (1.0 - min(dc / 1.15, 1.0))), thread);

  // signal flatlock zig-zag, 10px inside the Sport side
  float zz = (tri(t / 7.0) - 0.5) * 6.0;
  float ds = abs(d - 10.0 - zz) * 0.505;
  float fl = (1.0 - smoothstep(0.35, 0.95, ds)) * sewn * sm;
  col = mix(col, uSignal, fl);

  gl_FragColor = vec4(col, 1.0);
}
`;

export class HeroScene {
  private scene = new Scene();
  private camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private geometry = new PlaneGeometry(2, 2);
  private material: ShaderMaterial;
  private classicTex: Texture;
  private sportTex: Texture;

  constructor(classic: HTMLImageElement, sport: HTMLImageElement) {
    this.classicTex = HeroScene.tex(classic);
    this.sportTex = HeroScene.tex(sport);
    this.material = new ShaderMaterial({
      vertexShader: "void main(){gl_Position=vec4(position.xy,0.0,1.0);}",
      fragmentShader: FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uRes: { value: new Vector2(1, 1) },
        uDpr: { value: 1 },
        uClassic: { value: this.classicTex },
        uSport: { value: this.sportTex },
        uPanel: { value: [new Vector4(), new Vector4(), new Vector4()] },
        uPanelSrc: { value: [new Vector4(), new Vector4(), new Vector4()] },
        uSportRect: { value: new Vector4() },
        uSportSrc: { value: new Vector4() },
        uLine: { value: new Vector4(0, 0, 1, 1) },
        uBend: { value: new Vector4(0, 0, 1, 0) },
        uState: { value: new Vector2() },
        uSewn: { value: 0 },
        uFade: { value: 0 },
        uZoom: { value: 1 },
        uPull: { value: 0 },
        uChalk: { value: rgb("#e0e4e7") },
        uGraphite: { value: rgb("#15171a") },
        uBrass: { value: rgb("#a8875a") },
        uSignal: { value: rgb("#ff5b1f") },
      },
    });
    this.scene.add(new Mesh(this.geometry, this.material));
  }

  private static tex(src: HTMLImageElement | HTMLVideoElement) {
    const t = src instanceof HTMLVideoElement ? new VideoTexture(src) : new Texture(src);
    t.colorSpace = NoColorSpace;
    t.minFilter = LinearFilter;
    t.magFilter = LinearFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  }

  /**
   * Compile the shader in parallel (KHR_parallel_shader_compile) and upload one texture per frame,
   * so the first rendered frame never stalls the main thread on a phone.
   */
  async warm(r: WebGLRenderer) {
    const frame = () => new Promise((ok) => requestAnimationFrame(ok));
    await r.compileAsync(this.scene, this.camera);
    await frame();
    r.initTexture(this.classicTex);
    await frame();
    r.initTexture(this.sportTex);
  }

  setClassic(src: HTMLVideoElement | HTMLImageElement) {
    const old = this.classicTex;
    this.classicTex = HeroScene.tex(src);
    this.material.uniforms.uClassic.value = this.classicTex;
    old.dispose();
  }

  resize(w: number, h: number) {
    this.material.uniforms.uRes.value.set(w, h);
    this.material.uniforms.uDpr.value = dprCap();
  }

  render(r: WebGLRenderer, f: HeroFrame) {
    const u = this.material.uniforms;
    f.panels.forEach((p, i) => u.uPanel.value[i].set(p.x, p.y, p.w, p.h));
    f.panelSrc.forEach((c, i) => u.uPanelSrc.value[i].set(c.u, c.v, c.du, c.dv));
    u.uSportRect.value.set(f.sport.x, f.sport.y, f.sport.w, f.sport.h);
    u.uSportSrc.value.set(f.sportSrc.u, f.sportSrc.v, f.sportSrc.du, f.sportSrc.dv);
    const s = f.seam;
    u.uLine.value.set(s.x0, s.x1, s.H, s.W);
    u.uBend.value.set(s.bendY, s.bendAmp, s.bendW, 0);
    u.uState.value.set(s.zip, s.close);
    u.uSewn.value = f.sewn;
    u.uFade.value = f.fade;
    u.uZoom.value = f.zoom;
    u.uPull.value = f.pull;
    r.render(this.scene, this.camera);
  }

  dispose() {
    this.classicTex.dispose();
    this.sportTex.dispose();
    this.material.dispose();
    this.geometry.dispose();
  }
}
