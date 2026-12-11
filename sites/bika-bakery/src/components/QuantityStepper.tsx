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
        className={`flex w-full items-center justify-center gap-2 text-[15px] font-medium whitespace-nowrap transition-colors duration-300 active:scale-[0.99] ${
          compact ? "h-10 px-4" : "h-12 px-5"
        } ${
          isDark
            ? "bg-pink text-claret hover:bg-porcelain"
            : "bg-claret text-porcelain hover:bg-cocoa"
        }`}
      >
        <span>{addLabel}</span>
      </button>
    );
  }

  return (
    <div
      className={`flex w-full items-center justify-between gap-2 ${
        compact ? "h-10" : "h-12"
      } ${
        isDark
          ? "bg-porcelain/[0.12] text-porcelain"
          : "bg-claret text-porcelain"
      }`}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={removeAriaLabel}
        className={`flex shrink-0 items-center justify-center transition-colors ${
          compact ? "h-10 w-10" : "h-12 w-12"
        } ${
          isDark
            ? "text-porcelain hover:bg-porcelain/[0.14]"
            : "text-porcelain hover:bg-cocoa"
        }`}
      >
        {qty === 1 ? (
          <Trash2
            className={`h-3.5 w-3.5 ${isDark ? "text-rose" : "text-pink"}`}
          />
        ) : (
          <Minus className="h-3.5 w-3.5" />
        )}
      </button>

      <span className="truncate text-[15px] whitespace-nowrap tabular" aria-live="polite">
        {inBagLabel ? `${inBagLabel}: ${qty}` : qty}
      </span>

      <button
        type="button"
        onClick={onAdd}
        aria-label={addAriaLabel}
        className={`flex shrink-0 items-center justify-center transition-colors ${
          compact ? "h-10 w-10" : "h-12 w-12"
        } ${
          isDark
            ? "text-porcelain hover:bg-porcelain/[0.14]"
            : "text-porcelain hover:bg-cocoa"
        }`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
