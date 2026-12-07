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
  CATALOG,
  CONCIERGE_TIERS,
  GIFT_ADDONS,
  GiftAddon,
  LAB_MOODS,
  LAB_WRAPS,
  SizeKey,
} from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import { Language } from "@/context/LanguageContext";

export type CartItemKind = "bouquet" | "custom" | "concierge" | "addon";

export interface CartLabMeta {
  moodId: string;
  wrapId: string;
  addonIds: string[];
  stems: number;
}

export interface CartItem {
  lineId: string;
  kind: CartItemKind;
  name: string;
  subtitle: string;
  image: string;
  unitPrice: number;
  quantity: number;
  sizeLabel?: string;
  meta?: string;
  giftNote?: string;
  sourceId?: string;
  sizeKey?: SizeKey;
  format?: "bouquet" | "box";
  addonIcon?: GiftAddon["icon"];
  labMeta?: CartLabMeta;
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

const STORAGE_KEY = "samoflowers_cart_v1";

export function buildBouquetLineId(bouquetId: string, size: string) {
  return `bouquet__${bouquetId}__${size}`;
}

export function buildCustomLineId(
  moodId: string,
  budget: number,
  wrapId: string,
  addonsKey: string,
  note?: string
) {
  const cleanNote = (note || "").trim().slice(0, 48);
  return `custom__${moodId}__${budget}__${wrapId}__${addonsKey}__${cleanNote}`;
}

export function buildConciergeLineId(
  tierId: string,
  format: "bouquet" | "box"
) {
  return `concierge__${tierId}__${format}`;
}

export function buildAddonLineId(addonId: string) {
  return `addon__${addonId}`;
}

export function resolveCartItemDisplay(item: CartItem, lang: Language): {
  name: string;
  subtitle: string;
  sizeLabel?: string;
} {
  const t = TRANSLATIONS[lang];

  if (item.kind === "bouquet") {
    const idFromLine = item.sourceId ?? item.lineId.split("__")[1];
    const sizeFromLine = (item.sizeKey ?? item.lineId.split("__")[2]) as SizeKey | undefined;
    const found = CATALOG.find((b) => b.id === idFromLine);
    if (found) {
      const sz = found.sizes.find((s) => s.key === sizeFromLine);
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

  if (item.kind === "addon") {
    const idFromLine = item.sourceId ?? item.lineId.split("__")[1];
    const addon = GIFT_ADDONS.find((a) => a.id === idFromLine);
    if (addon) {
      return {
        name: addon[lang].name,
        subtitle: addon[lang].desc,
        sizeLabel: t.archive.addonsEyebrow,
      };
    }
  }

  if (item.kind === "concierge") {
    const idFromLine = item.sourceId ?? item.lineId.split("__")[1];
    const format = (item.format ?? item.lineId.split("__")[2]) as
      | "bouquet"
      | "box"
      | undefined;
    const tier = CONCIERGE_TIERS.find((s) => s.id === idFromLine);
    if (tier) {
      return {
        name: tier[lang].name,
        subtitle: tier[lang].stems,
        sizeLabel:
          format === "box" ? t.protocol.boxBtn : t.protocol.bouquetBtn,
      };
    }
  }

  if (item.kind === "custom" && item.labMeta) {
    const mood = LAB_MOODS.find((m) => m.id === item.labMeta?.moodId);
    const wrap = LAB_WRAPS.find((w) => w.id === item.labMeta?.wrapId);
    const addonNames = item.labMeta.addonIds
      .map((id) => GIFT_ADDONS.find((a) => a.id === id)?.[lang].name)
      .filter(Boolean)
      .join(", ");
    if (mood && wrap) {
      return {
        name: `${t.nav.labShort} · ${mood[lang]}`,
        subtitle: `${wrap[lang]}${addonNames ? ` + ${addonNames}` : ""}`,
        sizeLabel: `~${item.labMeta.stems} ${t.lab.stemUnit}`,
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
            setItems(parsed);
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
