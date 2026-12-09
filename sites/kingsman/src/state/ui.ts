"use client";

import { createStore } from "@/lib/store";

export type BagView = "bag" | "checkout" | "done";
type UI = {
  sheet: number | null;
  bag: boolean;
  bagView: BagView;
  menu: boolean;
};

export const uiStore = createStore<UI>({ sheet: null, bag: false, bagView: "bag", menu: false });
export const useUI = uiStore.use;

export const ui = {
  openSheet: (id: number) => uiStore.set((s) => ({ ...s, sheet: id, menu: false })),
  closeSheet: () => uiStore.set((s) => ({ ...s, sheet: null })),
  openBag: (view: BagView = "bag") => uiStore.set((s) => ({ ...s, bag: true, bagView: view, sheet: null, menu: false })),
  closeBag: () => uiStore.set((s) => ({ ...s, bag: false })),
  setBagView: (bagView: BagView) => uiStore.set((s) => ({ ...s, bagView })),
  setMenu: (menu: boolean) => uiStore.set((s) => ({ ...s, menu })),
};

// ───────── Events between distant components ─────────

type Fly = { src: string; from: DOMRect; tone?: string };
type GoTo = { id: string; theme: "classic" | "sport" };
type Listener<T> = (e: T) => void;

function bus<T>() {
  const ls = new Set<Listener<T>>();
  return {
    on: (f: Listener<T>) => {
      ls.add(f);
      return () => {
        ls.delete(f);
      };
    },
    emit: (e: T) => ls.forEach((f) => f(e)),
  };
}

/** Product image flies from `from` into the bag button. */
export const flyBus = bus<Fly>();
/** Seam wipe to a section id. */
export const goToBus = bus<GoTo>();
/** Screen-reader announcements. */
export const announceBus = bus<string>();

/** The bag button registers itself here so the fly animation knows where to land. */
export const bagTarget: { el: HTMLElement | null } = { el: null };

export const goTo = (id: string, theme: "classic" | "sport" = "classic") => goToBus.emit({ id, theme });
