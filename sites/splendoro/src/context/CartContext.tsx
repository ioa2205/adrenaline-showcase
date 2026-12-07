"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CATALOG,
  type DessertItem,
  type Language,
  type TinSize,
} from "@/data/catalog";

export interface CartItem {
  lineId: string;
  kind: "single" | "set";
  dessertId?: string;
  size: TinSize;
  quantity: number;
  unitPrice: number;
  setTitle?: {
    ru: string;
    uz: string;
    en: string;
  };
  setFlavorIds?: string[];
  giftNote?: string;
}

export interface LastAddedToast {
  lineId: string;
  label: Record<Language, string>;
  size: TinSize;
  ts: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addSingleItem: (dessert: DessertItem, size: TinSize) => string;
  addCuratedSet: (params: {
    size: TinSize;
    flavorIds: string[];
    title: { ru: string; uz: string; en: string };
    unitPrice: number;
    giftNote?: string;
  }) => string;
  updateQuantity: (lineId: string, delta: number) => void;
  switchItemSize: (lineId: string, nextSize: TinSize) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  getLineQuantity: (lineId: string) => number;
  lastAdded: LastAddedToast | null;
  undoLastAdd: () => void;
  dismissLastAdded: () => void;
  totalCount: number;
  subtotal: number;
  hasFrozenItem: boolean;
  hasGrandTin: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);
const CART_STORAGE_KEY = "splendoro_bag_v1";

export function buildSingleLineId(dessertId: string, size: TinSize): string {
  return `single:${dessertId}:${size}`;
}

export function buildSetLineId(
  size: TinSize,
  flavorIds: string[],
  giftNote?: string
): string {
  return `set:${size}:${flavorIds.join(",")}:${(giftNote || "").trim()}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [lastAdded, setLastAdded] = useState<LastAddedToast | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage error
    }
  }, [items, hydrated]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((toast: LastAddedToast) => {
    setLastAdded(toast);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setLastAdded(null);
    }, 4500);
  }, []);

  const dismissLastAdded = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setLastAdded(null);
  }, []);

  const addSingleItem = useCallback(
    (dessert: DessertItem, size: TinSize) => {
      const resolvedSize: TinSize = dessert.availableSizes.includes(size)
        ? size
        : dessert.availableSizes[0];
      const unitPrice =
        resolvedSize === "petite" && dessert.prices.petite
          ? dessert.prices.petite
          : dessert.prices.grand;
      const lineId = buildSingleLineId(dessert.id, resolvedSize);

      setItems((prev) => {
        const existing = prev.find((i) => i.lineId === lineId);
        if (existing) {
          return prev.map((i) =>
            i.lineId === lineId ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [
          ...prev,
          {
            lineId,
            kind: "single",
            dessertId: dessert.id,
            size: resolvedSize,
            quantity: 1,
            unitPrice,
          },
        ];
      });

      showToast({
        lineId,
        label: {
          ru: dessert.copy.ru.name,
          uz: dessert.copy.uz.name,
          en: dessert.copy.en.name,
        },
        size: resolvedSize,
        ts: Date.now(),
      });

      return lineId;
    },
    [showToast]
  );

  const addCuratedSet = useCallback(
    ({
      size,
      flavorIds,
      title,
      unitPrice,
      giftNote,
    }: {
      size: TinSize;
      flavorIds: string[];
      title: { ru: string; uz: string; en: string };
      unitPrice: number;
      giftNote?: string;
    }) => {
      const lineId = buildSetLineId(size, flavorIds, giftNote);

      setItems((prev) => {
        const existing = prev.find((i) => i.lineId === lineId);
        if (existing) {
          return prev.map((i) =>
            i.lineId === lineId ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [
          ...prev,
          {
            lineId,
            kind: "set",
            size,
            quantity: 1,
            unitPrice,
            setTitle: title,
            setFlavorIds: flavorIds,
            giftNote: giftNote?.trim() || undefined,
          },
        ];
      });

      showToast({
        lineId,
        label: title,
        size,
        ts: Date.now(),
      });

      return lineId;
    },
    [showToast]
  );

  const updateQuantity = useCallback((lineId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.lineId === lineId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const switchItemSize = useCallback((lineId: string, nextSize: TinSize) => {
    setItems((prev) => {
      const target = prev.find((i) => i.lineId === lineId);
      if (!target || target.kind !== "single" || !target.dessertId) return prev;
      const dessert = CATALOG.find((d) => d.id === target.dessertId);
      if (!dessert || !dessert.availableSizes.includes(nextSize)) return prev;

      const nextPrice =
        nextSize === "petite" && dessert.prices.petite
          ? dessert.prices.petite
          : dessert.prices.grand;
      const newLineId = buildSingleLineId(dessert.id, nextSize);
      const existingSibling = prev.find((i) => i.lineId === newLineId);

      if (existingSibling && newLineId !== lineId) {
        return prev
          .filter((i) => i.lineId !== lineId)
          .map((i) =>
            i.lineId === newLineId
              ? { ...i, quantity: i.quantity + target.quantity }
              : i
          );
      }

      return prev.map((i) =>
        i.lineId === lineId
          ? { ...i, lineId: newLineId, size: nextSize, unitPrice: nextPrice }
          : i
      );
    });
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((i) => i.lineId !== lineId));
    setLastAdded((curr) => (curr?.lineId === lineId ? null : curr));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    dismissLastAdded();
  }, [dismissLastAdded]);

  const undoLastAdd = useCallback(() => {
    setLastAdded((curr) => {
      if (!curr) return null;
      setItems((prev) =>
        prev
          .map((item) =>
            item.lineId === curr.lineId
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
      return null;
    });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  const getLineQuantity = useCallback(
    (lineId: string) => {
      const found = items.find((i) => i.lineId === lineId);
      return found ? found.quantity : 0;
    },
    [items]
  );

  const summary = useMemo(() => {
    let totalCount = 0;
    let subtotal = 0;
    let hasFrozenItem = false;
    let hasGrandTin = false;

    for (const item of items) {
      totalCount += item.quantity;
      subtotal += item.unitPrice * item.quantity;
      if (item.size === "grand") {
        hasGrandTin = true;
      }
      if (item.kind === "single" && item.dessertId) {
        const found = CATALOG.find((d) => d.id === item.dessertId);
        if (found?.temperature === "frozen") hasFrozenItem = true;
      } else if (item.kind === "set" && item.setFlavorIds) {
        for (const fid of item.setFlavorIds) {
          const found = CATALOG.find((d) => d.id === fid);
          if (found?.temperature === "frozen") hasFrozenItem = true;
        }
      }
    }

    return { totalCount, subtotal, hasFrozenItem, hasGrandTin };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openBag: () => setIsOpen(true),
        closeBag: () => setIsOpen(false),
        addSingleItem,
        addCuratedSet,
        updateQuantity,
        switchItemSize,
        removeItem,
        clearCart,
        getLineQuantity,
        lastAdded,
        undoLastAdd,
        dismissLastAdded,
        ...summary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
