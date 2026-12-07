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
        className={`flex w-full items-center justify-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] whitespace-nowrap transition-all duration-200 active:scale-[0.98] ${
          compact ? "h-10 px-3.5" : "h-11 px-4"
        } ${
          isDark
            ? "bg-[#F6E5E8] font-semibold text-[#231412] hover:bg-[#E87EA1] hover:text-[#231412]"
            : "bg-[#6E182B] font-medium text-[#FBF7F4] hover:bg-[#541120]"
        }`}
      >
        <Plus className="h-3.5 w-3.5 shrink-0" />
        <span>{addLabel}</span>
      </button>
    );
  }

  return (
    <div
      className={`flex w-full items-center justify-between gap-2 px-1.5 ${
        compact ? "h-10" : "h-11"
      } ${
        isDark
          ? "bg-white/[0.12] text-[#FBF7F4]"
          : "bg-[#F6E5E8] text-[#211514]"
      }`}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={removeAriaLabel}
        className={`flex shrink-0 items-center justify-center transition-colors ${
          compact ? "h-7 w-7" : "h-8 w-8"
        } ${
          isDark
            ? "bg-white/[0.14] text-[#FBF7F4] hover:bg-[#E87EA1] hover:text-[#231412]"
            : "bg-[#FBF7F4] text-[#211514] hover:bg-[#6E182B] hover:text-[#FBF7F4]"
        }`}
      >
        {qty === 1 ? (
          <Trash2
            className={`h-3.5 w-3.5 ${isDark ? "text-[#E87EA1]" : "text-[#6E182B]"}`}
          />
        ) : (
          <Minus className="h-3.5 w-3.5" />
        )}
      </button>

      <span className="truncate whitespace-nowrap font-mono text-xs font-semibold tabular-nums">
        {inBagLabel ? `${inBagLabel}: ${qty}` : qty}
      </span>

      <button
        type="button"
        onClick={onAdd}
        aria-label={addAriaLabel}
        className={`flex shrink-0 items-center justify-center transition-colors ${
          compact ? "h-7 w-7" : "h-8 w-8"
        } ${
          isDark
            ? "bg-[#F6E5E8] text-[#231412] hover:bg-[#E87EA1]"
            : "bg-[#6E182B] text-[#FBF7F4] hover:bg-[#541120]"
        }`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
