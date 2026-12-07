"use client";

import React from "react";
import { COOKIES } from "@/data/catalog";

export function FlavourMarquee() {
  const row = (
    <ul className="flex shrink-0 items-center gap-8 pr-8">
      {COOKIES.map((c) => (
        <li key={c.id} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-display text-[clamp(1.1rem,3vw,1.8rem)] font-semibold tracking-[-0.03em]">{c.name}</span>
          <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ background: c.swatch, boxShadow: "0 0 0 2px rgba(251,247,241,0.35)" }} />
        </li>
      ))}
    </ul>
  );
  return (
    <div aria-hidden className="relative overflow-hidden bg-crimson-deep py-5 text-cream">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
