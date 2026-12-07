"use client";

import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

interface QuantityStepperProps {
  qty: number;
  onIncrement: () => void;
  onDecrement: () => void;
  incrementLabel: string;
  decrementLabel: string;
  max?: number;
}

export function QuantityStepper({
  qty,
  onIncrement,
  onDecrement,
  incrementLabel,
  decrementLabel,
  max = 99,
}: QuantityStepperProps) {
  return (
    <div className="flex h-10 items-center gap-1 rounded-full bg-espresso/[0.06] p-1">
      <button
        type="button"
        onClick={onDecrement}
        aria-label={decrementLabel}
        className="grid h-8 w-8 place-items-center rounded-full bg-paper text-espresso transition-colors hover:bg-crimson hover:text-cream"
      >
        {qty <= 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
      </button>
      <span className="min-w-6 text-center text-sm font-semibold text-espresso tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={onIncrement}
        disabled={qty >= max}
        aria-label={incrementLabel}
        className="grid h-8 w-8 place-items-center rounded-full bg-crimson text-cream transition-colors hover:bg-crimson-deep disabled:opacity-40"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
