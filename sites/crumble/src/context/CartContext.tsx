"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  BOXES,
  COOKIES,
  TIRAMISU_SIZES,
  findArt,
  findCookie,
  findProduct,
  findTiramisu,
  type BoxSize,
  type Lang,
  type TiramisuSize,
} from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";

/* ------------------------------------------------------------------ */
/* Line model: only references are stored, display is resolved per lang */
/* ------------------------------------------------------------------ */

export type CartLine =
  | { kind: "box"; size: BoxSize; flavours: (string | null)[] } // null = pastry chef's choice
  | { kind: "tiramisu"; id: string; size: TiramisuSize }
  | { kind: "product"; id: string; variant: string }
  | { kind: "art"; id: string };

export interface CartItem {
  lineId: string;
  line: CartLine;
  quantity: number;
}

export interface ResolvedLine {
  title: string;
  detail: string;
  image: string | null;
  swatch: string;
  unitPrice: number | null;
}

export function lineIdOf(line: CartLine): string {
  switch (line.kind) {
    case "box":
      return `box:${line.size}:${line.flavours.map((f) => f ?? "_").sort().join(",")}`;
    case "tiramisu":
      return `tiramisu:${line.id}:${line.size}`;
    case "product":
      return `product:${line.id}:${line.variant}`;
    case "art":
      return `art:${line.id}`;
  }
}

/** Groups a box composition: [["red-velvet", 2], ["dubai", 1]] + chef count. */
export function boxComposition(flavours: (string | null)[]) {
  const counts = new Map<string, number>();
  let chef = 0;
  for (const f of flavours) {
    if (f === null) chef += 1;
    else counts.set(f, (counts.get(f) ?? 0) + 1);
  }
  const order = COOKIES.map((c) => c.id);
  const list = [...counts.entries()].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
  return { list, chef };
}

export function resolveLine(line: CartLine, lang: Lang): ResolvedLine | null {
  const t = TRANSLATIONS[lang];
  switch (line.kind) {
    case "box": {
      const box = BOXES[line.size];
      if (!box || line.flavours.length !== box.slots) return null;
      if (line.flavours.some((f) => f !== null && !findCookie(f))) return null;
      const { list, chef } = boxComposition(line.flavours);
      const parts = list.map(([id, n]) => `${findCookie(id)!.name}${n > 1 ? ` ×${n}` : ""}`);
      if (chef > 0) parts.push(`${t.box.chefChoice}${chef > 1 ? ` ×${chef}` : ""}`);
      const first = list[0] ? findCookie(list[0][0]) : undefined;
      return {
        title: `${line.size === "mini" ? t.box.mini : t.box.big} · ${box.slots} ${t.box.pieces}`,
        detail: parts.join(", "),
        image: first?.image ?? "/images/boxes/box-six.webp",
        swatch: first?.swatch ?? "#8E1421",
        unitPrice: box.price,
      };
    }
    case "tiramisu": {
      const tira = findTiramisu(line.id);
      const size = TIRAMISU_SIZES[line.size];
      if (!tira || !size) return null;
      return {
        title: `${t.tiramisu.eyebrow} · ${tira.name[lang]}`,
        detail: `${line.size.toUpperCase()} · ${size.persons} ${t.tiramisu.persons}`,
        image: tira.cut,
        swatch: tira.swatch,
        unitPrice: size.price,
      };
    }
    case "product": {
      const product = findProduct(line.id);
      const variant = product?.variants.find((v) => v.key === line.variant);
      if (!product || !variant) return null;
      return {
        title: product.name[lang],
        detail: product.variants.length > 1 || variant.key !== "one" ? variant.label[lang] : "",
        image: product.image,
        swatch: product.swatch,
        unitPrice: variant.price,
      };
    }
    case "art": {
      const art = findArt(line.id);
      if (!art) return null;
      return {
        title: `${t.hero.fruitLabel} · ${art.name[lang]}`,
        detail: art.inside[lang],
        image: art.art,
        swatch: art.swatch,
        unitPrice: null,
      };
    }
  }
}

function isValidLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as CartLine;
  if (line.kind === "box" && !Array.isArray(line.flavours)) return false;
  if (!["box", "tiramisu", "product", "art"].includes(line.kind)) return false;
  return resolveLine(line, "ru") !== null;
}

/* ------------------------------------------------------------------ */

export interface LastAdded {
  lineId: string;
  quantity: number;
  stamp: number;
}

interface CartContextValue {
  items: CartItem[];
  addLine: (line: CartLine, quantity?: number) => void;
  updateQuantity: (lineId: string, delta: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  getQuantity: (lineId: string) => number;
  lastAdded: LastAdded | null;
  undoLastAdd: () => void;
  dismissLastAdded: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  totalCount: number;
  subtotal: number;
  hasUnpriced: boolean;
}

const STORAGE_KEY = "crumble_cart_v1";
const TOAST_MS = 5200;

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<LastAdded | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            const clean: CartItem[] = [];
            for (const entry of parsed) {
              const line = (entry as CartItem | null)?.line;
              const qty = Number((entry as CartItem | null)?.quantity);
              if (!isValidLine(line) || !Number.isInteger(qty) || qty < 1) continue;
              clean.push({ lineId: lineIdOf(line), line, quantity: Math.min(qty, 99) });
            }
            setItems(clean);
          }
        }
      } catch {
        // corrupted storage — start empty
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(() => setLastAdded(null), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  const addLine = useCallback((line: CartLine, quantity = 1) => {
    const qty = Math.max(1, Math.floor(quantity));
    const lineId = lineIdOf(line);
    setItems((prev) => {
      const existing = prev.find((it) => it.lineId === lineId);
      if (existing) {
        return prev.map((it) =>
          it.lineId === lineId ? { ...it, quantity: Math.min(99, it.quantity + qty) } : it,
        );
      }
      return [...prev, { lineId, line, quantity: qty }];
    });
    setLastAdded({ lineId, quantity: qty, stamp: Date.now() });
  }, []);

  const updateQuantity = useCallback((lineId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((it) => (it.lineId === lineId ? { ...it, quantity: Math.min(99, it.quantity + delta) } : it))
        .filter((it) => it.quantity > 0),
    );
    if (delta < 0) setLastAdded((cur) => (cur?.lineId === lineId ? null : cur));
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((it) => it.lineId !== lineId));
    setLastAdded((cur) => (cur?.lineId === lineId ? null : cur));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setLastAdded(null);
  }, []);

  const undoLastAdd = useCallback(() => {
    if (!lastAdded) return;
    const { lineId, quantity } = lastAdded;
    setItems((prev) =>
      prev
        .map((it) => (it.lineId === lineId ? { ...it, quantity: it.quantity - quantity } : it))
        .filter((it) => it.quantity > 0),
    );
    setLastAdded(null);
  }, [lastAdded]);

  const getQuantity = useCallback(
    (lineId: string) => items.find((it) => it.lineId === lineId)?.quantity ?? 0,
    [items],
  );

  const dismissLastAdded = useCallback(() => setLastAdded(null), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const { totalCount, subtotal, hasUnpriced } = useMemo(() => {
    let count = 0;
    let sum = 0;
    let unpriced = false;
    for (const it of items) {
      count += it.quantity;
      const price = resolveLine(it.line, "ru")?.unitPrice ?? null;
      if (price === null) unpriced = true;
      else sum += price * it.quantity;
    }
    return { totalCount: count, subtotal: sum, hasUnpriced: unpriced };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      addLine,
      updateQuantity,
      removeItem,
      clearCart,
      getQuantity,
      lastAdded,
      undoLastAdd,
      dismissLastAdded,
      isOpen,
      openCart,
      closeCart,
      totalCount,
      subtotal,
      hasUnpriced,
    }),
    [
      items,
      addLine,
      updateQuantity,
      removeItem,
      clearCart,
      getQuantity,
      lastAdded,
      undoLastAdd,
      dismissLastAdded,
      isOpen,
      openCart,
      closeCart,
      totalCount,
      subtotal,
      hasUnpriced,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
