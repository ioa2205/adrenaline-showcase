"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Undo2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { resolveLine, useCart } from "@/context/CartContext";
import { useBox } from "@/context/BoxContext";

export function Toast() {
  const { t, lang } = useLanguage();
  const { lastAdded, items, undoLastAdd, openCart, dismissLastAdded, isOpen } = useCart();
  const item = lastAdded ? items.find((it) => it.lineId === lastAdded.lineId) : undefined;
  const r = item ? resolveLine(item.line, lang) : null;
  const show = Boolean(lastAdded && r && !isOpen);
  const box = useBox();

  const undo = () => {
    // undoing a box puts its cookies back into the (now empty) builder
    if (item?.line.kind === "box" && box.filled === 0) box.restore(item.line.size, item.line.flavours);
    undoLastAdd();
  };

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-6"
    >
      <AnimatePresence>
        {show && r && lastAdded && (
          <motion.div
            key={lastAdded.stamp}
            role="status"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-[1.4rem] bg-cherry p-2 pr-2.5 text-cream shadow-[0_24px_60px_-20px_rgba(43,10,14,0.75)]"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl" style={{ background: r.swatch }}>
              {r.image && <Image src={r.image} alt="" fill sizes="48px" className="object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6B3BB]">
                {t.toast.added}
                {lastAdded.quantity > 1 ? ` ×${lastAdded.quantity}` : ""}
              </p>
              <p className="truncate text-[13.5px] font-medium">{r.title}</p>
            </div>
            <button
              type="button"
              onClick={undo}
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 text-[12.5px] font-medium hover:bg-white/15"
            >
              <Undo2 className="h-3.5 w-3.5" />
              {t.toast.undo}
            </button>
            <button
              type="button"
              onClick={() => {
                dismissLastAdded();
                openCart();
              }}
              className="h-10 shrink-0 rounded-full bg-cream px-3.5 text-[12.5px] font-semibold text-crimson"
            >
              {t.toast.open}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
