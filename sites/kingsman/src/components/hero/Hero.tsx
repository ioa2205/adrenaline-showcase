"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { Dict } from "@/data/translations";
import { useLang } from "@/state/lang";
import { goTo } from "@/state/ui";
import { mountHero } from "./controller";

/**
 * The cover. One WebGL canvas draws both editions and the stitched seam between them;
 * the copy is set twice (Classic ink, Sport bone) and the Sport copy is clipped by the
 * same seam, so type changes colour exactly where the cloth changes.
 */

// First frame only: three 1px columns (left margin, centre, right margin) so the Sport copy's
// words count as painted before the seam opens; the controller replaces it after that frame.
const X = ["calc(var(--m) + 8px)", "50%", "calc(100% - var(--m) - 24px)"];
const X1 = X.map((x) => `calc(${x} + 1px)`);
const FIRST_FRAME_CLIP = `polygon(${X[0]} 0, ${X1[0]} 0, ${X1[0]} 100%, ${X[1]} 100%, ${X[1]} 0, ${X1[1]} 0, ${X1[1]} 100%, ${X[2]} 100%, ${X[2]} 0, ${X1[2]} 0, ${X1[2]} 100%, ${X[0]} 100%)`;

export function Hero() {
  const { t } = useLang();
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const layerB = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctl = mountHero(root.current!, pin.current!, host.current!, layerB.current!);
    return () => ctl.dispose();
  }, []);

  return (
    <section ref={root} id="top" data-theme="classic" aria-labelledby="hero-title" className="hero surface relative">
      <div ref={pin} className="hero-pin">
        <div ref={host} className="absolute inset-0 touch-pan-y" aria-hidden="true" />
        <Cover t={t} live />
        <div
          ref={layerB}
          data-theme="sport"
          aria-hidden="true"
          inert
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: FIRST_FRAME_CLIP }}
        >
          <Cover t={t} />
        </div>
      </div>
    </section>
  );
}

function Cover({ t, live = false }: { t: Dict; live?: boolean }) {
  const Title = live ? "h1" : "p";
  const jump = (id: "classic" | "sport") => (e: MouseEvent) => {
    e.preventDefault();
    goTo(id, id);
  };
  return (
    <div className="hero-grid k-grid relative">
      <p className="hero-eyebrow t-micro intro-fade col-span-full" style={{ animationDelay: "0.1s" }}>
        {t.hero.eyebrow}
      </p>

      <Title id={live ? "hero-title" : undefined} className="hero-title col-span-full">
        <span className="hero-word" data-hero={live ? "w1" : undefined}>
          <span className="f-serif optical-l intro-rise block" style={{ animationDelay: "0.15s" }}>
            {t.hero.word1}
          </span>
        </span>
        <span className="sr-only"> </span>
        <span className="hero-word hero-word-2" data-hero={live ? "w2" : undefined}>
          <span className="f-cond intro-rise block" style={{ animationDelay: "0.25s" }}>
            {t.hero.word2}
          </span>
        </span>
      </Title>

      <div className="hero-cover hero-cover-c intro-fade" style={{ animationDelay: "0.55s" }}>
        <p className="t-micro text-[var(--accent-ink)]">Classic · {t.edition.classic}</p>
        <a href="#classic" onClick={live ? jump("classic") : undefined} tabIndex={live ? undefined : -1} className="stitch-link t-small mt-2" data-hero={live ? "cc" : undefined}>
          <span>{t.hero.classicLine}</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="hero-cover hero-cover-s intro-fade" style={{ animationDelay: "0.65s" }}>
        <p className="t-micro text-[var(--accent-ink)]">Sport · {t.edition.sport}</p>
        <a href="#sport" onClick={live ? jump("sport") : undefined} tabIndex={live ? undefined : -1} className="stitch-link t-small mt-2" data-hero={live ? "cs" : undefined}>
          <span>{t.hero.sportLine}</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="hero-panel hero-panel-0" data-panel={live ? 0 : undefined} />
      <div className="hero-panel hero-panel-1" data-panel={live ? 1 : undefined} />
      <div className="hero-panel hero-panel-2" data-panel={live ? 2 : undefined} />
    </div>
  );
}
