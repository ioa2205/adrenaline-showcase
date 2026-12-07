"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

type CursorVariant = "default" | "view" | "interactive";

export function BoutiqueCursor() {
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 340, damping: 28, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 340, damping: 28, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const el = e.target as HTMLElement | null;
      if (
        el?.tagName === "INPUT" ||
        el?.tagName === "TEXTAREA" ||
        el?.tagName === "SELECT"
      ) {
        setVisible(false);
        return;
      }

      setVisible(true);
      const tagged = el?.closest("[data-cursor]") as HTMLElement | null;
      const mode = tagged?.dataset.cursor;
      if (mode === "view") {
        setVariant("view");
      } else if (
        mode === "interactive" ||
        el?.closest("a, button, [role='button']")
      ) {
        setVariant("interactive");
      } else {
        setVariant("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 select-none"
    >
      {variant === "view" ? (
        <motion.div
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
          className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#120E0C]/88 text-center shadow-[0_14px_34px_rgba(0,0,0,0.35)] ring-1 ring-[#D6B572]/65 backdrop-blur-md"
        >
          <span className="px-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#D6B572]">
            {t.ui.cursorView}
          </span>
        </motion.div>
      ) : variant === "interactive" ? (
        <motion.div
          animate={{ scale: 1.12 }}
          transition={{ duration: 0.2 }}
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#D6B572]/85 bg-[#D6B572]/10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D6B572]" />
        </motion.div>
      ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A059]/45">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D6B572]/90 shadow-[0_0_8px_rgba(214,181,114,0.45)]" />
        </div>
      )}
    </motion.div>
  );
}
