"use client";

import { useMemo } from "react";
import { BRAND } from "@/data/brand";
import { BY_ID, type Product } from "@/data/catalog";
import { createStore } from "@/lib/store";

export type BagLine = { id: number; size: string; qty: number };
type BagState = { lines: BagLine[] };
type Undo = { line: BagLine; index: number; until: number } | null;

const stockOf = (id: number, size: string) => BY_ID.get(id)?.sizes.find((s) => s.size === size)?.stock ?? 0;

export const bagStore = createStore<BagState>(
  { lines: [] },
  {
    key: "kingsman-bag",
    validate: (v) => {
      const lines = (v as BagState)?.lines;
      if (!Array.isArray(lines)) return null;
      return {
        lines: lines
          .filter((l) => BY_ID.get(l?.id)?.price != null && stockOf(l.id, l.size) > 0)
          .map((l) => ({ id: l.id, size: String(l.size), qty: Math.max(1, Math.min(Number(l.qty) || 1, stockOf(l.id, l.size))) })),
      };
    },
  },
);

export const undoStore = createStore<Undo>(null);
let undoTimer: ReturnType<typeof setTimeout> | undefined;
export const UNDO_MS = 5000;

export const bag = {
  /** Returns the quantity actually added (0 when the size is exhausted). */
  add(id: number, size: string, qty = 1): number {
    const stock = stockOf(id, size);
    let added = 0;
    bagStore.set((s) => {
      const lines = [...s.lines];
      const i = lines.findIndex((l) => l.id === id && l.size === size);
      const have = i >= 0 ? lines[i].qty : 0;
      const next = Math.min(stock, have + qty);
      added = next - have;
      if (added <= 0) return s;
      if (i >= 0) lines[i] = { ...lines[i], qty: next };
      else lines.push({ id, size, qty: next });
      return { lines };
    });
    return added;
  },
  setQty(id: number, size: string, qty: number) {
    if (qty <= 0) return bag.remove(id, size);
    const q = Math.min(qty, stockOf(id, size));
    bagStore.set((s) => ({ lines: s.lines.map((l) => (l.id === id && l.size === size ? { ...l, qty: q } : l)) }));
  },
  remove(id: number, size: string) {
    const s = bagStore.get();
    const index = s.lines.findIndex((l) => l.id === id && l.size === size);
    if (index < 0) return;
    const line = s.lines[index];
    bagStore.set({ lines: s.lines.filter((_, i) => i !== index) });
    undoStore.set({ line, index, until: Date.now() + UNDO_MS });
    clearTimeout(undoTimer);
    undoTimer = setTimeout(() => undoStore.set(null), UNDO_MS);
  },
  undo() {
    const u = undoStore.get();
    if (!u) return;
    clearTimeout(undoTimer);
    undoStore.set(null);
    bagStore.set((s) => {
      if (s.lines.some((l) => l.id === u.line.id && l.size === u.line.size)) return s;
      const lines = [...s.lines];
      lines.splice(Math.min(u.index, lines.length), 0, u.line);
      return { lines };
    });
  },
  clear() {
    bagStore.set({ lines: [] });
    undoStore.set(null);
  },
};

export type BagItem = BagLine & { product: Product; stock: number; lineTotal: number };

export function totals(subtotal: number) {
  const free = subtotal >= BRAND.delivery.freeFrom;
  const fee = subtotal === 0 || free ? 0 : BRAND.delivery.fee;
  return { free, fee, total: subtotal + fee, toFree: Math.max(0, BRAND.delivery.freeFrom - subtotal), progress: Math.min(1, subtotal / BRAND.delivery.freeFrom) };
}

export function useBag() {
  const { lines } = bagStore.use();
  return useMemo(() => {
    const items: BagItem[] = lines.flatMap((l) => {
      const product = BY_ID.get(l.id);
      if (!product || product.price == null) return [];
      return [{ ...l, product, stock: stockOf(l.id, l.size), lineTotal: product.price * l.qty }];
    });
    const subtotal = items.reduce((a, i) => a + i.lineTotal, 0);
    const count = items.reduce((a, i) => a + i.qty, 0);
    const lines_ = new Set(items.map((i) => i.product.line));
    return { items, subtotal, count, lines: lines_, ...totals(subtotal) };
  }, [lines]);
}
