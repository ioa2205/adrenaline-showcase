"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, STORES, routeUrl, type Line, type Store } from "@/data/brand";
import { DUR, EASE } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { clockLabel, hh, openState, type OpenState } from "@/lib/time";
import { useLang } from "@/state/lang";
import { Mask } from "@/components/ui/Mask";
import type { MapFocus } from "./StoreMap";

const StoreMap = dynamic(() => import("./StoreMap"), { ssr: false });
const EDITION: Record<Line, string> = { classic: "Classic", sport: "Sport" };

/** Fourteen stores on a chalk map; the list and the pins are one selection. */
export function Stores() {
  const { lang, t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const mapBox = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState<boolean | null>(null);
  const [show, setShow] = useState({ classic: true, sport: true });
  const [focus, setFocus] = useState<MapFocus>("tashkent");
  const [selected, setSelected] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [now, setNow] = useState<{ clock: string; state: OpenState } | null>(null);

  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);

  // Mount the map only when the section is near the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "900px 0px" });
    io.observe(mapBox.current!);
    return () => io.disconnect();
  }, []);

  // Tashkent time, never the visitor's.
  useEffect(() => {
    const read = () => setNow({ clock: clockLabel(), state: openState(BRAND.hours.open, BRAND.hours.close) });
    read();
    const id = setInterval(read, 30_000);
    return () => clearInterval(id);
  }, []);

  const toggle = (l: Line) =>
    setShow((s) => {
      const next = { ...s, [l]: !s[l] };
      return next.classic || next.sport ? next : s;
    });

  const pick = (s: Store) => {
    setSelected(s.id);
  };

  const sel = STORES.find((s) => s.id === selected) ?? null;
  const visible = STORES.filter((s) => show[s.line]);
  const status = (st: OpenState) =>
    st.kind === "open" ? t.stores.open(hh(BRAND.hours.close)) : st.kind === "opens-today" ? t.stores.opensToday(hh(BRAND.hours.open)) : t.stores.opensTomorrow(hh(BRAND.hours.open));

  return (
    <section ref={ref} id="stores" data-section="stores" tabIndex={-1} data-theme="classic" className="stores surface" aria-labelledby="stores-title">
      <div className="k-grid stores-head">
        <h2 id="stores-title" className="stores-title f-didone">
          <Mask>{t.stores.title}</Mask>
        </h2>
        <p className="stores-line t-lead">
          {t.stores.line}
          {now && (
            <span className="stores-now t-small tnum" data-open={now.state.kind === "open" || undefined}>
              {t.stores.now} {now.clock} · {status(now.state)}
            </span>
          )}
        </p>
        <div className="stores-toggles" role="group" aria-label={t.stores.map}>
          {(["classic", "sport"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={show[l]} onClick={() => toggle(l)} className="stores-toggle" data-line={l}>
              <span className="stores-dot" aria-hidden="true" />
              {EDITION[l]}
            </button>
          ))}
        </div>
      </div>

      <div className="stores-body k-grid">
        <div ref={mapBox} className="stores-map" data-ready={ready || undefined} role="region" aria-label={t.stores.map}>
          {near && (
            <StoreMap
              key={lang}
              stores={STORES}
              show={show}
              selected={selected}
              hover={hover}
              focus={focus}
              lang={lang}
              gestures={t.stores.gestures}
              pinLabel={(s) => t.stores.show(`${EDITION[s.line]} ${s.name[lang]}`)}
              onSelect={(id) => setSelected(id)}
              onHover={setHover}
              onReady={setReady}
            />
          )}
          {!ready && (
            <p className="stores-fallback t-small" aria-hidden="true">
              {t.stores.fallback}
            </p>
          )}
          <AnimatePresence>
            {sel && (
              <motion.div
                key={sel.id}
                className="store-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10, transition: { duration: DUR.micro } }}
                transition={{ duration: DUR.ui * 0.8, ease: EASE.out }}
                data-line={sel.line}
              >
                <p className="t-micro store-card-ed">{EDITION[sel.line]}</p>
                <h3 className="f-didone t-h3">{sel.name[lang]}</h3>
                {sel.area && <p className="t-small text-[var(--fg-2)]">{sel.area[lang]}</p>}
                <p className="t-small tnum store-card-hours">
                  {hh(BRAND.hours.open)}–{hh(BRAND.hours.close)}
                  {now && <span> · {status(now.state)}</span>}
                </p>
                <div className="store-card-actions t-small">
                  {sel.phone?.tel ? (
                    <a href={`tel:${sel.phone.tel}`} className="stitch-link tnum">
                      {sel.phone.display}
                    </a>
                  ) : sel.phone ? (
                    <span className="tnum">{sel.phone.display}</span>
                  ) : null}
                  <a href={routeUrl(sel)} target="_blank" rel="noopener noreferrer" className="stitch-link">
                    {t.stores.route} <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <button type="button" className="store-card-close" onClick={() => setSelected(null)} aria-label={t.nav.close}>
                  <span aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="stores-list">
          {(["tashkent", "regions"] as const).map((r) => {
            const list = visible.filter((s) => s.region === r);
            return (
              <div key={r} className="stores-group">
                <button type="button" className="stores-group-btn f-didone" aria-pressed={focus === r} onClick={() => setFocus(r)}>
                  {r === "tashkent" ? t.stores.tashkent : t.stores.regions}
                  <sup className="tnum">{list.length}</sup>
                </button>
                <ul>
                  {list.map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        className="store-row"
                        aria-current={selected === s.id || undefined}
                        data-hover={hover === s.id || undefined}
                        data-line={s.line}
                        onClick={() => pick(s)}
                        onPointerEnter={() => setHover(s.id)}
                        onPointerLeave={() => setHover(null)}
                      >
                        <span className="store-row-name">{s.name[lang]}</span>
                        <span className="store-row-ed t-micro">{EDITION[s.line]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
