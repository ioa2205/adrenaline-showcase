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
  const height = compact ? "h-11" : "h-12";

  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        className={`label flex w-full items-center justify-center gap-2 px-5 whitespace-nowrap transition-colors duration-300 active:scale-[0.99] ${height} ${
          isDark ? "bg-paper text-midnight hover:bg-satin" : "bg-midnight text-paper hover:bg-peony"
        }`}
      >
        <Plus className="h-4 w-4 stroke-[1.5]" />
        <span>{addLabel}</span>
      </button>
    );
  }

  return (
    <div
      className={`flex w-full items-center justify-between gap-2 px-1 ${height} ${
        isDark ? "bg-midnight-soft text-paper" : "bg-paper-deep text-ink"
      }`}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={removeAriaLabel}
        className={`flex h-9 w-9 shrink-0 items-center justify-center transition-colors ${
          isDark ? "hover:bg-paper/10" : "hover:bg-ink/5"
        }`}
      >
        {qty === 1 ? <Trash2 className="h-4 w-4 stroke-[1.5] text-peony" /> : <Minus className="h-4 w-4" />}
      </button>

      <span className="label tabular truncate whitespace-nowrap">
        {inBagLabel ? `${inBagLabel}: ${qty}` : qty}
      </span>

      <button
        type="button"
        onClick={onAdd}
        aria-label={addAriaLabel}
        className={`flex h-9 w-9 shrink-0 items-center justify-center transition-colors ${
          isDark ? "bg-paper text-midnight hover:bg-satin" : "bg-midnight text-paper hover:bg-peony"
        }`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
