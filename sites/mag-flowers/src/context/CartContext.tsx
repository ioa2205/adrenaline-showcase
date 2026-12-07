"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CATALOG, SizeKey } from "@/data/catalog";
import { Language } from "@/context/LanguageContext";

export type CartItemKind = "edition";

export interface CartItem {
  lineId: string;
  kind: CartItemKind;
  name: string;
  subtitle: string;
  image: string;
  unitPrice: number;
  quantity: number;
  sizeLabel?: string;
  giftNote?: string;
  sourceId?: string;
  sizeKey?: SizeKey;
}

export interface LastAddedToast {
  lineId: string;
  name: string;
  sizeLabel?: string;
  addedQty: number;
  itemSnapshot: CartItem;
  timestamp: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  updateQuantity: (lineId: string, delta: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  getLineQuantity: (lineId: string) => number;
  lastAdded: LastAddedToast | null;
  undoLastAdd: () => void;
  dismissLastAdded: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  totalCount: number;
  subtotal: number;
}

const STORAGE_KEY = "magflowers_cart_v2";

export function buildEditionLineId(editionId: string, size: string) {
  return `edition__${editionId}__${size}`;
}

export function resolveCartItemDisplay(
  item: CartItem,
  lang: Language
): {
  name: string;
  subtitle: string;
  sizeLabel?: string;
} {
  if (item.kind === "edition") {
    const idFromLine = item.sourceId ?? item.lineId.split("__")[1];
    const sizeFromLine = (item.sizeKey ??
      item.lineId.split("__")[2]) as SizeKey | undefined;
    const found = CATALOG.find((b) => b.id === idFromLine);
    if (found) {
      const sz =
        found.sizes.find((s) => s.key === sizeFromLine) ?? found.sizes[0];
      const stems = sz
        ? lang === "ru"
          ? sz.stemsRu
          : lang === "uz"
            ? sz.stemsUz
            : sz.stemsEn
        : null;
      return {
        name: found[lang].name,
        subtitle: found[lang].subtitle,
        sizeLabel: sz && stems ? `${sz.key} · ${stems}` : item.sizeLabel,
      };
    }
  }


  return {
    name: item.name,
    subtitle: item.subtitle,
    sizeLabel: item.sizeLabel,
  };
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [lastAdded, setLastAdded] = useState<LastAddedToast | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            // Keep only well-formed lines for editions that still exist in the catalog.
            setItems(
              parsed.filter(
                (it: Partial<CartItem>) =>
                  it &&
                  it.kind === "edition" &&
                  typeof it.lineId === "string" &&
                  typeof it.unitPrice === "number" &&
                  typeof it.quantity === "number" &&
                  it.quantity > 0 &&
                  CATALOG.some((c) => c.id === it.sourceId)
              ) as CartItem[]
            );
          }
        }
      } catch {
        // Ignore storage read errors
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
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(() => {
      setLastAdded(null);
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  const addItem = useCallback(
    (incoming: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const qtyToAdd = Math.max(1, incoming.quantity ?? 1);
      setItems((prev) => {
        const existing = prev.find((it) => it.lineId === incoming.lineId);
        if (existing) {
          return prev.map((it) =>
            it.lineId === incoming.lineId
              ? { ...it, ...incoming, quantity: it.quantity + qtyToAdd }
              : it
          );
        }
        return [...prev, { ...incoming, quantity: qtyToAdd }];
      });
      setLastAdded({
        lineId: incoming.lineId,
        name: incoming.name,
        sizeLabel: incoming.sizeLabel,
        addedQty: qtyToAdd,
        itemSnapshot: { ...incoming, quantity: qtyToAdd },
        timestamp: Date.now(),
      });
    },
    []
  );

  const updateQuantity = useCallback((lineId: string, delta: number) => {
    let removedLine = false;
    setItems((prev) =>
      prev
        .map((it) => {
          if (it.lineId !== lineId) return it;
          const nextQty = it.quantity + delta;
          if (nextQty <= 0) removedLine = true;
          return { ...it, quantity: nextQty };
        })
        .filter((it) => it.quantity > 0)
    );
    if (removedLine) {
      setLastAdded((current) =>
        current && current.lineId === lineId ? null : current
      );
    }
  }, []);

  const removeItem = useCallback((lineId: string) => {
    setItems((prev) => prev.filter((it) => it.lineId !== lineId));
    setLastAdded((current) =>
      current && current.lineId === lineId ? null : current
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setLastAdded(null);
  }, []);

  const getLineQuantity = useCallback(
    (lineId: string) => {
      const match = items.find((it) => it.lineId === lineId);
      return match ? match.quantity : 0;
    },
    [items]
  );

  const undoLastAdd = useCallback(() => {
    setLastAdded((current) => {
      if (!current) return null;
      const targetId = current.lineId;
      const subQty = current.addedQty || 1;
      setItems((prev) =>
        prev
          .map((it) =>
            it.lineId === targetId
              ? { ...it, quantity: it.quantity - subQty }
              : it
          )
          .filter((it) => it.quantity > 0)
      );
      return null;
    });
  }, []);

  const dismissLastAdded = useCallback(() => setLastAdded(null), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getLineQuantity,
      lastAdded,
      undoLastAdd,
      dismissLastAdded,
      isOpen,
      openCart,
      closeCart,
      totalCount,
      subtotal,
    }),
    [
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getLineQuantity,
      lastAdded,
      undoLastAdd,
      dismissLastAdded,
      isOpen,
      openCart,
      closeCart,
      totalCount,
      subtotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
