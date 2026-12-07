"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ATELIER_FORMATS,
  ATELIER_RECIPES,
  ATELIER_TOUCHES,
  AtelierFormatId,
  CATALOG,
} from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { Language } from "@/context/LanguageContext";

export type CartItemKind = "menu" | "custom-cake";

export interface CartCustomCakeMeta {
  recipeId: string;
  formatId: AtelierFormatId;
  touchIds: string[];
  addonsTotal?: number;
}

export interface CartItem {
  lineId: string;
  kind: CartItemKind;
  name: string;
  subtitle: string;
  image: string;
  unitPrice: number | null;
  quantity: number;
  variantLabel?: string;
  inscription?: string;
  sourceId?: string;
  variantKey?: string;
  customMeta?: CartCustomCakeMeta;
}

export interface LastAddedToast {
  lineId: string;
  name: string;
  variantLabel?: string;
  addedQty: number;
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
  hasUnpricedItems: boolean;
}

const STORAGE_KEY = "bika_bakery_cart_v1";

export function buildMenuLineId(itemId: string, variantKey: string) {
  return `menu__${itemId}__${variantKey}`;
}

export function buildCustomCakeLineId(
  recipeId: string,
  formatId: AtelierFormatId,
  touchIds: string[],
  inscription?: string
) {
  const touchesKey = [...touchIds].sort().join(",");
  const cleanNote = (inscription || "").trim().slice(0, 48);
  return `custom-cake__${recipeId}__${formatId}__${touchesKey}__${cleanNote}`;
}

export function resolveCartItemDisplay(
  item: CartItem,
  lang: Language
): {
  name: string;
  subtitle: string;
  variantLabel?: string;
  touchesLabel?: string;
} {
  if (item.kind === "menu") {
    const idFromLine = item.sourceId ?? item.lineId.split("__")[1];
    const variantFromLine = item.variantKey ?? item.lineId.split("__")[2];
    const found = CATALOG.find((m) => m.id === idFromLine);
    if (found) {
      const variant = found.variants.find((v) => v.key === variantFromLine);
      const label = variant
        ? lang === "ru"
          ? variant.labelRu
          : lang === "uz"
            ? variant.labelUz
            : variant.labelEn
        : item.variantLabel;
      return {
        name: found[lang].name,
        subtitle: found[lang].subtitle,
        variantLabel: label,
      };
    }
  }

  if (item.kind === "custom-cake" && item.customMeta) {
    const recipe = ATELIER_RECIPES.find(
      (r) => r.id === item.customMeta?.recipeId
    );
    const format = ATELIER_FORMATS.find(
      (f) => f.id === item.customMeta?.formatId
    );
    const touchNames = item.customMeta.touchIds
      .map((id) => ATELIER_TOUCHES.find((t) => t.id === id)?.[lang].name)
      .filter(Boolean)
      .join(" · ");
    if (recipe && format) {
      return {
        name: `${TRANSLATIONS[lang].nav.atelierShort} · ${recipe[lang].name}`,
        subtitle: touchNames || recipe[lang].note,
        variantLabel: format[lang].label,
        touchesLabel: touchNames || undefined,
      };
    }
  }

  return {
    name: item.name,
    subtitle: item.subtitle,
    variantLabel: item.variantLabel,
    touchesLabel: item.kind === "custom-cake" ? item.subtitle : undefined,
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
            setItems(parsed);
          }
        }
      } catch {
        // Ignore storage errors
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
        variantLabel: incoming.variantLabel,
        addedQty: qtyToAdd,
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
    () =>
      items.reduce((sum, it) => {
        const effectiveUnit =
          it.unitPrice !== null
            ? it.unitPrice
            : it.customMeta?.addonsTotal ?? 0;
        return sum + effectiveUnit * it.quantity;
      }, 0),
    [items]
  );

  const hasUnpricedItems = useMemo(
    () => items.some((it) => it.unitPrice === null),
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
      hasUnpricedItems,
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
      hasUnpricedItems,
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
