"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { tie } from "@/lib/format";
import { reveal } from "@/lib/motion";
import { seamSources } from "@/lib/seam";
import { useLang } from "@/state/lang";

/** Four verified numbers under the cover, set like a magazine's masthead strip. */
export function Level() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => seamSources.add({ el: ref.current!, get: () => "classic" }), []);

  return (
    <section ref={ref} data-theme="classic" className="surface pb-16 pt-12 md:pb-24 md:pt-16" aria-label={t.hero.label}>
      <ul className="k-grid gap-y-8">
        {t.level.map((s, i) => (
          <motion.li
            key={i}
            {...reveal}
            transition={{ ...reveal.transition, delay: i * 0.06 }}
            className="hair-t col-span-2 pt-4 md:col-span-4 lg:col-span-3"
          >
            <p className="f-serif tnum t-h2 text-[var(--accent-ink)]">{s.v}</p>
            <p className="t-small mt-3 max-w-[22ch] text-[var(--fg-2)]">{tie(s.l)}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
