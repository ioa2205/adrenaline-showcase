"use client";

import { useEffect, useState } from "react";

const TASHKENT_OFFSET_MS = 5 * 60 * 60 * 1000; // UTC+5, no DST

function tashkentNow(): Date {
  return new Date(Date.now() + TASHKENT_OFFSET_MS);
}

export function getTashkentTodayIso(): string {
  const d = tashkentNow();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Salon hours are 09:00–00:00 daily (verified). */
export function isSalonOpenNow(): boolean {
  const hour = tashkentNow().getUTCHours();
  return hour >= 9;
}

/** null until mounted (avoids hydration mismatch), then refreshed every minute. */
export function useSalonOpen(): boolean | null {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const update = () => setOpen(isSalonOpenNow());
    const first = window.setTimeout(update, 0);
    const id = window.setInterval(update, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  return open;
}

/** Minutes since midnight in Tashkent. */
export function getTashkentMinutes(): number {
  const d = tashkentNow();
  return d.getUTCHours() * 60 + d.getUTCMinutes();
}

/**
 * Delivery slots, in the order of `t.cart.slots`:
 * 0 = "within 90 min" (today only, while the salon is open), then four windows.
 * `end` is when the window closes, in minutes after midnight.
 */
export const SLOT_WINDOWS = [
  { express: true, end: 24 * 60 },
  { express: false, end: 13 * 60 },
  { express: false, end: 17 * 60 },
  { express: false, end: 21 * 60 },
  { express: false, end: 24 * 60 },
] as const;

const LEAD_MINUTES = 60; // a window must still have an hour left to be bookable today

/** Which slots can be booked for today (true) or a later day (false). */
export function getAvailableSlots(isToday: boolean, nowMinutes: number): boolean[] {
  return SLOT_WINDOWS.map((slot) => {
    if (!isToday) return !slot.express;
    if (slot.express) return nowMinutes >= 9 * 60 && nowMinutes <= 22 * 60 + 30;
    return nowMinutes + LEAD_MINUTES <= slot.end;
  });
}
