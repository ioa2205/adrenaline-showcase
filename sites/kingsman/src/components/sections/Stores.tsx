"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { BRAND, STORES, routeUrl, type Lang, type Line as Edition, type Store } from "@/data/brand";
import type { Dict } from "@/data/translations";
import { reveal } from "@/lib/motion";
import { seamSources, type Seam } from "@/lib/seam";
import { clockLabel, hh, openState } from "@/lib/time";
import { useLang } from "@/state/lang";
import { Line } from "@/components/ui/Line";

// A minute clock shared by every store row (Tashkent time, never the visitor's).
let now = Date.now();
const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | undefined;
function subscribeClock(f: () => void) {
  clockListeners.add(f);
  if (!clockTimer) {
    now = Date.now();
    clockTimer = setInterval(() => {
      now = Date.now();
      clockListeners.forEach((l) => l());
    }, 15_000);
  }
  return () => {
    clockListeners.delete(f);
    if (!clockListeners.size) {
      clearInterval(clockTimer);
      clockTimer = undefined;
    }
  };
}
const useNow = () => useSyncExternalStore(subscribeClock, () => now, () => 0);

function openLabel(t: Dict, ts: number) {
  const s = openState(BRAND.hours.open, BRAND.hours.close, ts);
  if (s.kind === "open") return { open: true, text: t.stores.open(hh(BRAND.hours.close)) };
  if (s.kind === "opens-today") return { open: false, text: t.stores.opensToday(hh(BRAND.hours.open)) };
  return { open: false, text: t.stores.opensTomorrow(hh(BRAND.hours.open)) };
}

// Tashkent frame for the dot plots, in tenths of a kilometre.
const LON0 = 69.195;
const LAT0 = 41.375;
const KX = 83.6 * 10; // km per degree of longitude at 41.3°N
const KY = 111.2 * 10;
const PW = Math.round((69.335 - LON0) * KX);
const PH = Math.round((LAT0 - 41.28) * KY);
const px = (s: Store) => ({ x: (s.lon - LON0) * KX, y: (LAT0 - s.lat) * KY });

/** Stores: Classic and Sport side by side, split by the seam; live open state in Tashkent time. */
export function Stores() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const classicCol = useRef<HTMLDivElement>(null);
  const ts = useNow();

  useEffect(() => {
    const el = ref.current!;
    const c = classicCol.current!;
    let seam: Seam = { P: { x: 0, y: 0 }, N: { x: 1, y: 0 } };
    const measure = () => {
      const r = el.getBoundingClientRect();
      const cr = c.getBoundingClientRect();
      const wide = window.matchMedia("(min-width: 64rem)").matches;
      seam = wide ? { P: { x: cr.right - r.left, y: 0 }, N: { x: 1, y: 0 } } : { P: { x: 0, y: cr.bottom - r.top }, N: { x: 0, y: 1 } };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(c);
    const unreg = seamSources.add({ el, get: () => seam });
    return () => {
      ro.disconnect();
      unreg();
    };
  }, []);

  const state = ts ? openLabel(t, ts) : null;
  const classic = STORES.filter((s) => s.line === "classic");
  const sport = STORES.filter((s) => s.line === "sport");

  return (
    <section ref={ref} id="stores" tabIndex={-1} aria-labelledby="stores-title" className="stores relative">
      <div ref={classicCol} data-theme="classic" className="stores-col stores-col-c surface">
        <div className="stores-inner">
          <p className="t-micro text-[var(--accent-ink)]">05 · {t.stores.now}</p>
          <h2 id="stores-title" className="f-serif t-h1 optical-l mt-4">
            <Line>{t.stores.title}</Line>
          </h2>
          <motion.p {...reveal} className="t-lead mt-6 max-w-[34ch]">
            {t.stores.lede}
          </motion.p>
          <p className="t-small tnum mt-8 flex items-center gap-3" aria-live="off">
            <span className={`stores-led ${state?.open ? "is-open" : ""}`} aria-hidden="true" />
            <span className="tnum">{ts ? clockLabel(ts) : "--:--"}</span>
            <span className="text-[var(--fg-2)]">{state?.text ?? " "}</span>
          </p>

          <Column edition="classic" lang={lang} t={t} title={`Classic · ${t.stores.classicTashkent}`} stores={classic.filter((s) => s.region === "tashkent")} plot />
          <Column edition="classic" lang={lang} t={t} title={`Classic · ${t.stores.regions}`} stores={classic.filter((s) => s.region === "regions")} />
        </div>
      </div>

      <div data-theme="sport" className="stores-col stores-col-s surface">
        <div className="stores-inner">
          <p className="t-micro text-[var(--accent)]">{t.edition.sport}</p>
          <p className="f-cond t-h1 optical-l-cond mt-4" aria-hidden="true">
            Sport
          </p>
          <p className="t-lead mt-6 max-w-[30ch]">
            <a href={`tel:${BRAND.phones.sport.tel}`} className="stitch-link tnum">
              {BRAND.phones.sport.display}
            </a>
          </p>
          <Column edition="sport" lang={lang} t={t} title={`Sport · ${t.stores.sportTashkent}`} stores={sport} plot />
        </div>
      </div>
    </section>
  );
}

function Column({ edition, lang, t, title, stores, plot }: { edition: Edition; lang: Lang; t: Dict; title: string; stores: Store[]; plot?: boolean }) {
  const [hot, setHot] = useState<string | null>(null);
  return (
    <div className="mt-14 md:mt-20">
      <div className="flex items-end justify-between gap-6">
        <h3 className="t-micro text-[var(--fg-2)]">{title}</h3>
        <span className="t-micro tnum text-[var(--fg-2)]">{String(stores.length).padStart(2, "0")}</span>
      </div>
      {plot && <Plot stores={stores} edition={edition} hot={hot} label={t.stores.plot} km={t.stores.km} lang={lang} />}
      <ul className="mt-4">
        {stores.map((s) => (
          <li key={s.id} className="hair-t" onPointerEnter={() => setHot(s.id)} onPointerLeave={() => setHot(null)}>
            <div className="stores-row grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-4">
              <div className="min-w-0">
                <p className={edition === "classic" ? "f-serif t-h3" : "f-cond text-[28px] leading-none md:text-[32px]"}>{s.name[lang]}</p>
                {s.area && <p className="t-small mt-1 text-[var(--fg-2)]">{s.area[lang]}</p>}
              </div>
              <div className="t-small flex flex-col items-end gap-1 text-right">
                <a href={routeUrl(s)} target="_blank" rel="noopener noreferrer" className="stitch-link" onFocus={() => setHot(s.id)} onBlur={() => setHot(null)}>
                  {t.stores.route} <span aria-hidden="true">↗</span>
                </a>
                {s.phone &&
                  (s.phone.tel ? (
                    <a href={`tel:${s.phone.tel}`} className="tnum text-[var(--fg-2)] hover:text-[var(--fg)]">
                      {s.phone.display}
                    </a>
                  ) : (
                    <span className="tnum text-[var(--fg-2)]">{s.phone.display}</span>
                  ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Plot({ stores, edition, hot, label, km, lang }: { stores: Store[]; edition: Edition; hot: string | null; label: string; km: string; lang: Lang }) {
  const bar = 2 * 10; // 2 km
  return (
    <figure className="mt-6">
      <svg viewBox={`0 0 ${PW} ${PH}`} className="stores-plot block w-full" role="img" aria-label={label}>
        {/* faint 2 km graticule */}
        {Array.from({ length: Math.floor(PW / bar) }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * bar} x2={(i + 1) * bar} y1={0} y2={PH} className="stores-grid" />
        ))}
        {Array.from({ length: Math.floor(PH / bar) }, (_, i) => (
          <line key={`h${i}`} y1={(i + 1) * bar} y2={(i + 1) * bar} x1={0} x2={PW} className="stores-grid" />
        ))}
        {stores.map((s) => {
          const p = px(s);
          const on = hot === s.id;
          return (
            <g key={s.id} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`} className={`stores-pin ${on ? "is-hot" : ""}`}>
              <circle r={on ? 1.9 : 1.3} className={edition === "classic" ? "stores-dot-c" : "stores-dot-s"} />
              <text x={3} y={1.2} className="stores-label">
                {s.name[lang]}
              </text>
            </g>
          );
        })}
        <g transform={`translate(2 ${PH - 4})`} className="stores-scale">
          <line x1={0} x2={bar} y1={0} y2={0} />
          <line x1={0} x2={0} y1={-1.5} y2={1.5} />
          <line x1={bar} x2={bar} y1={-1.5} y2={1.5} />
          <text x={bar + 3} y={1.4}>
            {km}
          </text>
        </g>
      </svg>
    </figure>
  );
}
