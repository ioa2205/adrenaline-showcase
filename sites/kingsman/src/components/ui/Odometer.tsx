"use client";

import { AnimatePresence, motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

/** A number that rolls like a counter when it changes (bag count, totals). Empty at zero. */
export function Odometer({ value, className = "", hideZero = true }: { value: number; className?: string; hideZero?: boolean }) {
  const text = hideZero && value === 0 ? "" : String(value);
  return (
    <span className={`relative inline-flex overflow-clip ${className}`} aria-hidden="true">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: DUR.ui, ease: EASE.ui }}
          className="inline-block"
        >
          {text || " "}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
