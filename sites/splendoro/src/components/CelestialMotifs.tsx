"use client";

import React, { useId } from "react";

export function SplendoroWordmark({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={`font-editorial inline-flex items-baseline tracking-[0.16em] sm:tracking-[0.26em] font-medium select-none ${
        light ? "text-[#F6F1E6]" : "text-[#1C1917]"
      } ${className}`}
      aria-label="SPLENDØRO"
    >
      <span>SPLEND</span>
      <span className="relative inline-block mr-[0.16em] sm:mr-[0.26em]">
        <span>O</span>
        <span
          className={`pointer-events-none absolute left-1/2 top-1/2 h-[1.06em] w-[1.15px] -translate-x-1/2 -translate-y-[49%] rotate-[28deg] ${
            light ? "bg-[#C5A059]" : "bg-[#9E7B3B]"
          }`}
        />
      </span>
      <span className="-ml-[0.16em] sm:-ml-[0.26em]">RO</span>
    </span>
  );
}

/**
 * Brand-authentic crest modeled on the real MotoMoto tin lid & L'Artisan collaboration card:
 * antique-gold swallowtail ribbon with SPLENDØRO serif lettering and "* GIFT DESSERT *".
 */
export function SplendoroRibbonCrest({
  className = "w-56",
  light = false,
  showMotto = false,
}: {
  className?: string;
  light?: boolean;
  showMotto?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `splendoro-gold-${uid}`;
  const ink = light ? "#161210" : "#1C1917";
  const subColor = light ? "#C5A059" : "#665E56";
  const mottoColor = light ? "#F6F1E6" : "#665E56";

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      {showMotto && (
        <p
          className="mb-2 text-center font-editorial italic text-xs tracking-[0.06em]"
          style={{ color: mottoColor, opacity: 0.82 }}
        >
          Every bite holds a universe of flavor
        </p>
      )}

      <svg
        viewBox="0 0 280 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="SPLENDØRO Gift Dessert"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A68240" />
            <stop offset="22%" stopColor="#D6B572" />
            <stop offset="50%" stopColor="#E4C684" />
            <stop offset="78%" stopColor="#C9A35B" />
            <stop offset="100%" stopColor="#9E7B3B" />
          </linearGradient>
        </defs>

        {/* Left & Right Ribbon Swallowtails */}
        <path
          d="M14 23 L42 20 L42 52 L14 55 L24 39 Z"
          fill="#8E6C32"
          opacity="0.92"
        />
        <path
          d="M266 23 L238 20 L238 52 L266 55 L256 39 Z"
          fill="#8E6C32"
          opacity="0.92"
        />

        {/* Main Center Ribbon Banner */}
        <path
          d="M34 15 C100 10, 180 10, 246 15 L242 51 C178 46, 102 46, 38 51 Z"
          fill={`url(#${gradId})`}
        />
        {/* Subtle engraved inner ribbon line */}
        <path
          d="M38 19 C102 14, 178 14, 242 19"
          stroke="#FAF7F0"
          strokeOpacity="0.45"
          strokeWidth="0.7"
        />
        <path
          d="M41 47 C104 42, 176 42, 239 47"
          stroke="#161210"
          strokeOpacity="0.22"
          strokeWidth="0.7"
        />

        {/* Serif SPLENDØRO inside Ribbon */}
        <text
          x="140"
          y="38.5"
          textAnchor="middle"
          fill={ink}
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "24px",
            fontWeight: 600,
            letterSpacing: "4.5px",
          }}
        >
          SPLENDØRO
        </text>

        {/* Subtitle * GIFT DESSERT * */}
        <path
          d="M78 60 L79.1 62.9 L82 64 L79.1 65.1 L78 68 L76.9 65.1 L74 64 L76.9 62.9 Z"
          fill="#C5A059"
        />
        <text
          x="140"
          y="67"
          textAnchor="middle"
          fill={subColor}
          style={{
            fontFamily: "var(--font-manrope), sans-serif",
            fontSize: "7.5px",
            fontWeight: 500,
            letterSpacing: "3.2px",
          }}
        >
          GIFT DESSERT
        </text>
        <path
          d="M202 60 L203.1 62.9 L206 64 L203.1 65.1 L202 68 L200.9 65.1 L198 64 L200.9 62.9 Z"
          fill="#C5A059"
        />
      </svg>
    </div>
  );
}

/**
 * Celestial orbit motif faithfully modeled after SPLENDØRO's real matte-cream tin lid:
 * fine orbital arc crowned with a thick brushed-gold ring, open micro-rings,
 * bullseye planet orb, 8-pointed starburst, and central Ø monogram.
 */
export function CelestialSeal({
  className = "w-24 h-24",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const strokeInk = light ? "#F6F1E6" : "#1C1917";
  const gold = "#C5A059";
  const bgCutout = light ? "#161210" : "#F6F1E6";

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer hairline rim */}
      <circle
        cx="80"
        cy="80"
        r="73"
        stroke={gold}
        strokeWidth="0.7"
        strokeOpacity="0.45"
      />
      {/* Main charcoal celestial orbit path (authentic lid arc) */}
      <circle
        cx="80"
        cy="80"
        r="58"
        stroke={strokeInk}
        strokeWidth="0.85"
        strokeOpacity="0.42"
      />
      {/* Delicate tilted ellipse */}
      <ellipse
        cx="80"
        cy="80"
        rx="66"
        ry="26"
        transform="rotate(-22 80 80)"
        stroke={gold}
        strokeWidth="0.7"
        strokeOpacity="0.5"
      />

      {/* Top-center thick gold orbital ring */}
      <circle
        cx="80"
        cy="22"
        r="7.5"
        fill={bgCutout}
        stroke={gold}
        strokeWidth="3.2"
      />

      {/* Left open ring */}
      <circle
        cx="29"
        cy="51"
        r="4.2"
        fill={bgCutout}
        stroke={strokeInk}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <circle
        cx="29"
        cy="51"
        r="2.4"
        stroke={gold}
        strokeWidth="0.65"
        strokeOpacity="0.8"
      />

      {/* Bullseye planet orb */}
      <circle
        cx="132"
        cy="55"
        r="5.2"
        fill={bgCutout}
        stroke={strokeInk}
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />
      <circle cx="132" cy="55" r="2.1" fill={strokeInk} fillOpacity="0.85" />

      {/* signature 8-pointed brushed-gold starburst */}
      <path
        d="M126 105 L128.4 111.5 L135 110 L130.5 115.5 L136 120 L129.5 120.5 L128 127 L125.5 121 L119 124 L122.5 118 L116 114 L122.8 112.5 Z"
        fill={gold}
      />

      {/* 4-point sparkles */}
      <path
        d="M42 29 L43.3 33.7 L48 35 L43.3 36.3 L42 41 L40.7 36.3 L36 35 L40.7 33.7 Z"
        fill={gold}
      />
      <path
        d="M37 118 L38.1 121.9 L42 123 L38.1 124.1 L37 128 L35.9 124.1 L32 123 L35.9 121.9 Z"
        fill={strokeInk}
        fillOpacity="0.6"
      />
      <circle cx="116" cy="31" r="1.7" fill={gold} />
      <circle cx="48" cy="134" r="1.4" fill={gold} />

      {/* Central Slashed Ø Monogram */}
      <circle
        cx="80"
        cy="80"
        r="19"
        stroke={strokeInk}
        strokeWidth="1.5"
        strokeOpacity="0.88"
      />
      <line
        x1="67"
        y1="96.5"
        x2="93"
        y2="63.5"
        stroke={gold}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HairlineDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A059]/35" />
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M7 0L8.2 5.8L14 7L8.2 8.2L7 14L5.8 8.2L0 7L5.8 5.8L7 0Z"
          fill="#C5A059"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A059]/35" />
    </div>
  );
}
