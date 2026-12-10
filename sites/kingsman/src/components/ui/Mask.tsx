"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

const VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;

/**
 * A masked line that rises into place. The mask itself watches the viewport: the line starts
 * fully outside its clip, where an observer on the line would never see it.
 */
export function Mask({ children, className = "", inner = "block", i = 0, delay = 0 }: { children: ReactNode; className?: string; inner?: string; i?: number; delay?: number }) {
  return (
    <motion.span className={`mask ${className}`} initial="hidden" whileInView="show" viewport={VIEW}>
      <motion.span
        className={inner}
        variants={{ hidden: { y: "108%" }, show: { y: "0%", transition: { duration: DUR.reveal, ease: EASE.out, delay: delay + i * 0.07 } } }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
