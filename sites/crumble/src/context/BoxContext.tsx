"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BOXES, COOKIES, TOP3_IDS, findCookie, type BoxSize } from "@/data/catalog";

/**
 * Box being built — shared by the flavour index ("add to box") and the box builder.
 * Slots hold cookie ids; null = empty (becomes "pastry chef's choice" on checkout).
 */
interface BoxContextValue {
  size: BoxSize;
  slots: (string | null)[];
  filled: number;
  isFull: boolean;
  setSize: (size: BoxSize) => void;
  /** Puts a flavour into the first empty slot. Returns false when the box is full. */
  addFlavour: (id: string) => boolean;
  removeAt: (index: number) => void;
  /** Removes one piece of a flavour (last occurrence). */
  removeFlavour: (id: string) => void;
  countOf: (id: string) => number;
  presetTop3: () => void;
  presetSurprise: () => void;
  clear: () => void;
  /** Puts a whole box back (undo of "add box to cart"). */
  restore: (size: BoxSize, slots: (string | null)[]) => void;
  /** Increments whenever something lands in the box (drives the crumb burst). */
  pulse: number;
}

const STORAGE_KEY = "crumble_box_v1";

const BoxContext = createContext<BoxContextValue | null>(null);

function emptySlots(size: BoxSize) {
  return Array.from({ length: BOXES[size].slots }, () => null as string | null);
}

export function BoxProvider({ children }: { children: React.ReactNode }) {
  const [size, setSizeState] = useState<BoxSize>("big");
  const [slots, setSlots] = useState<(string | null)[]>(() => emptySlots("big"));
  const [hydrated, setHydrated] = useState(false);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { size?: unknown; slots?: unknown };
          if ((parsed.size === "mini" || parsed.size === "big") && Array.isArray(parsed.slots)) {
            const n = BOXES[parsed.size].slots;
            const clean = emptySlots(parsed.size);
            parsed.slots.slice(0, n).forEach((v, i) => {
              if (typeof v === "string" && findCookie(v)) clean[i] = v;
            });
            setSizeState(parsed.size);
            setSlots(clean);
          }
        }
      } catch {
        // ignore
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ size, slots }));
    } catch {
      // ignore
    }
  }, [size, slots, hydrated]);

  const setSize = useCallback((next: BoxSize) => {
    setSizeState(next);
    setSlots((prev) => {
      const out = emptySlots(next);
      prev.filter(Boolean).slice(0, out.length).forEach((v, i) => (out[i] = v));
      return out;
    });
  }, []);

  const addFlavour = useCallback(
    (id: string) => {
      const index = slots.indexOf(null);
      if (index === -1) return false;
      setSlots((prev) => {
        const i = prev.indexOf(null);
        if (i === -1) return prev;
        const next = [...prev];
        next[i] = id;
        return next;
      });
      setPulse((p) => p + 1);
      return true;
    },
    [slots],
  );

  const removeAt = useCallback((index: number) => {
    setSlots((prev) => {
      // compact so filled slots stay together
      const next = prev.filter((_, i) => i !== index);
      next.push(null);
      return [...next.filter(Boolean), ...next.filter((v) => v === null)];
    });
  }, []);

  const removeFlavour = useCallback((id: string) => {
    setSlots((prev) => {
      const i = prev.lastIndexOf(id);
      if (i === -1) return prev;
      const next = prev.filter((_, j) => j !== i);
      next.push(null);
      return [...next.filter(Boolean), ...next.filter((v) => v === null)];
    });
  }, []);

  const countOf = useCallback((id: string) => slots.filter((s) => s === id).length, [slots]);

  const presetTop3 = useCallback(() => {
    setSlots((prev) => prev.map((_, i) => TOP3_IDS[i % TOP3_IDS.length]));
    setPulse((p) => p + 1);
  }, []);

  const presetSurprise = useCallback(() => {
    setSlots((prev) => {
      const pool = [...COOKIES.map((c) => c.id)];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return prev.map((_, i) => pool[i % pool.length]);
    });
    setPulse((p) => p + 1);
  }, []);

  const clear = useCallback(() => setSlots((prev) => prev.map(() => null)), []);

  const restore = useCallback((nextSize: BoxSize, nextSlots: (string | null)[]) => {
    const out = emptySlots(nextSize);
    nextSlots.slice(0, out.length).forEach((v, i) => (out[i] = v && findCookie(v) ? v : null));
    setSizeState(nextSize);
    setSlots(out);
  }, []);

  const filled = slots.filter(Boolean).length;

  const value = useMemo(
    () => ({
      size,
      slots,
      filled,
      isFull: filled === slots.length,
      setSize,
      addFlavour,
      removeAt,
      removeFlavour,
      countOf,
      presetTop3,
      presetSurprise,
      clear,
      restore,
      pulse,
    }),
    [size, slots, filled, setSize, addFlavour, removeAt, removeFlavour, countOf, presetTop3, presetSurprise, clear, restore, pulse],
  );

  return <BoxContext.Provider value={value}>{children}</BoxContext.Provider>;
}

export function useBox() {
  const ctx = useContext(BoxContext);
  if (!ctx) throw new Error("useBox must be used within BoxProvider");
  return ctx;
}
