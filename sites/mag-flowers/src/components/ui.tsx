"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const EASE_PAGE = [0.7, 0, 0.2, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Fade-and-rise reveal. Framer Motion (safe below pinned sections). */
export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Photo that enters like a turned page: a right-to-left clip wipe,
 * then the print "develops" from overexposed to full tone.
 */
export function PageTurnImage({
  src,
  alt,
  sizes,
  className = "",
  imgClassName = "object-cover",
  priority = false,
  delay = 0,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  delay?: number;
}) {
  // The in-view trigger lives on the unclipped wrapper: an observer on a fully
  // clipped element may never report it as visible.
  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
      className={`relative ${className}`}
    >
      <motion.div
        variants={{
          hidden: { clipPath: "inset(0% 0% 0% 100%)" },
          shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, delay, ease: EASE_PAGE } },
        }}
        className="absolute inset-0 overflow-hidden bg-paper-deep"
      >
        <motion.div
          variants={{
            hidden: { scale: 1.12, filter: "brightness(1.22) saturate(0.55)" },
            shown: {
              scale: 1,
              filter: "brightness(1) saturate(1)",
              transition: { duration: 1.6, delay: delay + 0.15, ease: EASE_OUT },
            },
          }}
          className="absolute inset-0"
        >
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={imgClassName} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Section opener used on every magazine page: folio, kicker, headline, dek. */
export function SectionHeader({
  folio,
  kicker,
  title,
  dek,
  tone = "light",
  className = "",
}: {
  folio: string;
  kicker: string;
  title: string;
  dek?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const soft = tone === "dark" ? "text-paper/70" : "text-ink-soft";
  const rule = tone === "dark" ? "bg-paper/15" : "bg-ink/12";
  return (
    <Reveal className={className}>
      <div className={`flex items-center justify-between gap-4 ${soft}`}>
        <span className="label">{kicker}</span>
        <span className="folio">{folio}</span>
      </div>
      <div className={`mt-3 h-px w-full ${rule}`} />
      <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 className="font-display text-[40px] leading-[1] font-normal tracking-[-0.02em] sm:text-[56px] lg:col-span-8 lg:text-[76px]">
          {title}
        </h2>
        {dek && (
          <p className={`max-w-md text-[17px] leading-[1.5] lg:col-span-4 lg:justify-self-end ${soft}`}>
            {dek}
          </p>
        )}
      </div>
    </Reveal>
  );
}

export function PrimaryButton({
  children,
  onClick,
  href,
  tone = "ink",
  className = "",
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  tone?: "ink" | "paper" | "satin";
  className?: string;
  ariaLabel?: string;
}) {
  const tones = {
    ink: "bg-midnight text-paper hover:bg-peony",
    paper: "bg-paper text-midnight hover:bg-satin",
    satin: "bg-satin text-midnight hover:bg-paper",
  } as const;
  const cls = `inline-flex h-12 items-center justify-center gap-2.5 px-6 label whitespace-nowrap transition-colors duration-300 ${tones[tone]} ${className}`;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

/** Underlined text link/button. */
export function TextLink({
  children,
  onClick,
  href,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}) {
  const cls = `label inline-flex items-center gap-2 underline decoration-1 underline-offset-[6px] transition-colors hover:text-peony ${className}`;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
