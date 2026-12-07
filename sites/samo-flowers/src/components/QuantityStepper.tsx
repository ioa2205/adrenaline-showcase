"use client";

import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

interface QuantityStepperProps {
  qty: number;
  addLabel: string;
  inBagLabel?: string;
  removeAriaLabel: string;
  addAriaLabel: string;
  onAdd: () => void;
  onDecrement: () => void;
  variant?: "light" | "dark";
  compact?: boolean;
}

export function QuantityStepper({
  qty,
  addLabel,
  inBagLabel,
  removeAriaLabel,
  addAriaLabel,
  onAdd,
  onDecrement,
  variant = "light",
  compact = false,
}: QuantityStepperProps) {
  const isDark = variant === "dark";

  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className={`flex w-full items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 whitespace-nowrap active:scale-[0.99] ${
          compact ? "h-10 px-4" : "h-12 px-5"
        } ${
          isDark
            ? "bg-[#FAF7F2] font-medium text-[#171314] hover:bg-[#B58863] hover:text-[#171314]"
            : "bg-[#171314] text-[#FAF7F2] hover:bg-[#8C5E3E]"
        }`}
      >
        <span>{addLabel}</span>
      </button>
    );
  }

  return (
    <div
      className={`flex w-full items-center justify-between gap-2 px-1.5 ${
        compact ? "h-10" : "h-12"
      } ${
        isDark
          ? "bg-[#FAF7F2]/[0.1] text-[#FAF7F2]"
          : "bg-[#EAE2D8] text-[#171314]"
      }`}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={removeAriaLabel}
        className={`flex shrink-0 items-center justify-center transition-colors ${
          compact ? "h-7 w-7" : "h-9 w-9"
        } ${
          isDark
            ? "bg-[#FAF7F2]/[0.1] text-[#FAF7F2] hover:bg-[#B58863] hover:text-[#171314]"
            : "bg-[#FAF7F2] text-[#171314] hover:bg-[#8C5E3E] hover:text-[#FAF7F2]"
        }`}
      >
        {qty === 1 ? (
          <Trash2
            className={`h-3.5 w-3.5 ${isDark ? "text-[#D9B2B2]" : "text-[#8C5E3E]"}`}
          />
        ) : (
          <Minus className="h-3.5 w-3.5" />
        )}
      </button>

      <span className="truncate whitespace-nowrap font-mono text-[11px] font-medium tracking-wider tabular-nums">
        {inBagLabel ? `${inBagLabel}: ${qty}` : qty}
      </span>

      <button
        type="button"
        onClick={onAdd}
        aria-label={addAriaLabel}
        className={`flex shrink-0 items-center justify-center transition-colors ${
          compact ? "h-7 w-7" : "h-9 w-9"
        } ${
          isDark
            ? "bg-[#FAF7F2] text-[#171314] hover:bg-[#B58863]"
            : "bg-[#171314] text-[#FAF7F2] hover:bg-[#8C5E3E]"
        }`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
