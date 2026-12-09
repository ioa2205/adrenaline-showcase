"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

/**
 * A line of display type that rises out of its own mask when it enters the viewport.
 * The mask is what's observed: the moving text is clipped, so it can't report itself.
 */
export function Line({ children, className = "", delay = 0, as = "span" }: { children: ReactNode; className?: string; delay?: number; as?: "span" | "div" }) {
  const Mask = as === "div" ? motion.div : motion.span;
  return (
    <Mask className="mask" initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      <motion.span
        className={`block ${className}`}
        variants={{ hidden: { y: "104%" }, show: { y: "0%", transition: { duration: DUR.reveal * 1.2, ease: EASE.cloth, delay } } }}
      >
        {children}
      </motion.span>
    </Mask>
  );
}
