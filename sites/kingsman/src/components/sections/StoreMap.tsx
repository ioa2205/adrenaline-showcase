"use client";

import { useEffect, useRef } from "react";
import { LngLatBounds, Map as MLMap, Marker, setWorkerUrl, type StyleSpecification } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Lang, Store } from "@/data/brand";
import { prefersReducedMotion } from "@/lib/motion";

export type MapFocus = "tashkent" | "regions";
type Props = {
  stores: Store[];
  show: { classic: boolean; sport: boolean };
  selected: string | null;
  hover: string | null;
  focus: MapFocus;
  lang: Lang;
  gestures: { touch: string; windows: string; mac: string };
  pinLabel: (s: Store) => string;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  onReady: (ok: boolean) => void;
};

// Served from /public: the bundler cannot resolve MapLibre's own worker URL.
setWorkerUrl("/vendor/maplibre-gl-worker-6.21.0.js");

const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";
// The site's own chalk palette, applied to OpenFreeMap's Positron layers.
const C = {
  ground: "#e0e4e7",
  water: "#c5ccd2",
  green: "#d8dde0",
  living: "#dce0e3",
  building: "#d2d7db",
  road: "#f1f3f4",
  casing: "#cfd5d9",
  rail: "#c4cacf",
  border: "#a8875a",
  text: "#474e57",
};

function restyle(style: StyleSpecification, lang: Lang): StyleSpecification {
  const name = ["coalesce", ["get", `name:${lang}`], ["get", "name:latin"], ["get", "name"]];
  style.layers = style.layers
    .filter((l) => !/shield|aeroway|ice|glacier/.test(l.id))
    .map((l) => {
      const id = l.id;
      const paint = { ...(("paint" in l && l.paint) || {}) } as Record<string, unknown>;
      if (l.type === "background") paint["background-color"] = C.ground;
      else if (l.type === "fill") {
        paint["fill-color"] = id === "water" ? C.water : id === "building" ? C.building : /park|wood/.test(id) ? C.green : C.living;
        paint["fill-outline-color"] = paint["fill-color"];
      } else if (l.type === "line") {
        paint["line-color"] = /boundary/.test(id) ? C.border : id.startsWith("waterway") ? C.water : /rail/.test(id) ? C.rail : /casing/.test(id) ? C.casing : C.road;
        if (/boundary/.test(id)) paint["line-opacity"] = 0.45;
      } else if (l.type === "symbol") {
        paint["text-color"] = C.text;
        paint["text-halo-color"] = C.ground;
        paint["text-halo-width"] = 1.4;
        const layout = { ...(l.layout || {}) } as Record<string, unknown>;
        if (layout["text-field"]) layout["text-field"] = name;
        return { ...l, paint, layout } as typeof l;
      }
      return { ...l, paint } as typeof l;
    });
  return style;
}

const bounds = (list: Store[]) => {
  const b = new LngLatBounds();
  list.forEach((s) => b.extend([s.lon, s.lat]));
  return b;
};

/** MapLibre on OpenFreeMap vector tiles, restyled in chalk. Loaded only when the section is near. */
export default function StoreMap(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const pins = useRef(new Map<string, { m: Marker; el: HTMLButtonElement }>());
  const live = useRef(props);
  useEffect(() => {
    live.current = props;
  });
  const reduced = useRef(false);

  useEffect(() => {
    const el = host.current!;
    reduced.current = prefersReducedMotion();
    let dead = false;
    let m: MLMap | null = null;
    const pinMap = pins.current;
    const { lang, gestures, stores } = live.current;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    // Building the map is one long main-thread task: wait until the page is still (no scroll for
    // 200 ms), then an idle moment, so it never lands mid-swipe.
    let wait = 0;
    const arm = () => {
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        window.removeEventListener("scroll", arm);
        if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 600 });
        else go();
      }, 200);
    };
    let go = () => {};
    const still = new Promise<void>((ok) => (go = ok));
    window.addEventListener("scroll", arm, { passive: true });
    arm();
    fetch(STYLE_URL)
      .then((r) => r.json() as Promise<StyleSpecification>)
      .then((style) => still.then(() => style))
      .then((style) => {
        if (dead) return;
        const mm = new MLMap({
          container: el,
          style: restyle(style, lang),
          bounds: bounds(stores.filter((s) => s.region === "tashkent")),
          fitBoundsOptions: { padding: coarse ? 40 : 80 },
          cooperativeGestures: true,
          attributionControl: { compact: true },
          pitchWithRotate: false,
          dragRotate: false,
          maxPitch: 0,
          pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
          locale: {
            "CooperativeGesturesHandler.WindowsHelpText": gestures.windows,
            "CooperativeGesturesHandler.MacHelpText": gestures.mac,
            "CooperativeGesturesHandler.MobileHelpText": gestures.touch,
          },
        });
        m = mm;
        mm.touchZoomRotate.disableRotation();
        map.current = mm;
        stores.forEach((s) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pin";
          b.dataset.line = s.line;
          b.setAttribute("aria-label", live.current.pinLabel(s));
          b.addEventListener("click", (e) => {
            e.stopPropagation();
            live.current.onSelect(s.id);
          });
          b.addEventListener("pointerenter", () => live.current.onHover(s.id));
          b.addEventListener("pointerleave", () => live.current.onHover(null));
          const mk = new Marker({ element: b, anchor: "bottom" }).setLngLat([s.lon, s.lat]).addTo(mm);
          pinMap.set(s.id, { m: mk, el: b });
        });
        mm.once("load", () => !dead && live.current.onReady(true));
        mm.on("error", () => undefined);
      })
      .catch(() => !dead && live.current.onReady(false));
    return () => {
      dead = true;
      clearTimeout(wait);
      window.removeEventListener("scroll", arm);
      pinMap.clear();
      m?.remove();
      map.current = null;
    };
  }, []);

  // Edition toggle, selection, hover → pins.
  const { show, selected, hover, focus, stores } = props;
  useEffect(() => {
    pins.current.forEach(({ el }, id) => {
      const s = stores.find((x) => x.id === id)!;
      el.hidden = !show[s.line];
      el.toggleAttribute("data-active", id === selected);
      el.toggleAttribute("data-hover", id === hover);
    });
  });

  useEffect(() => {
    const m = map.current;
    const s = stores.find((x) => x.id === selected);
    if (!m || !s) return;
    const zoom = Math.max(m.getZoom(), s.region === "regions" ? 12 : 13);
    if (reduced.current) m.jumpTo({ center: [s.lon, s.lat], zoom });
    else m.flyTo({ center: [s.lon, s.lat], zoom, duration: 900, curve: 1.3, essential: true });
  }, [selected, stores]);

  const first = useRef(true);
  useEffect(() => {
    const m = map.current;
    if (first.current) {
      first.current = false;
      return;
    }
    if (!m) return;
    const list = stores.filter((s) => s.region === focus);
    const pad = window.matchMedia("(pointer: coarse)").matches ? 40 : 80;
    m.fitBounds(bounds(list), { padding: pad, duration: reduced.current ? 0 : 1100, maxZoom: 12.5 });
  }, [focus, stores]);

  return <div ref={host} className="map-gl" />;
}
