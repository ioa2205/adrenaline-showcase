"use client";

import { useSyncExternalStore } from "react";

/** Tiny external store: SSR renders `initial`, the client hydrates and then reads the persisted value. */
export function createStore<T>(initial: T, opts?: { key?: string; validate?: (v: unknown) => T | null }) {
  let state = initial;
  let loaded = !opts?.key;
  const subs = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(opts!.key!);
      if (raw != null) {
        const v = opts?.validate ? opts.validate(JSON.parse(raw)) : (JSON.parse(raw) as T);
        if (v != null) state = v;
      }
    } catch {
      /* private mode or corrupt value: keep defaults */
    }
  };

  const get = () => {
    load();
    return state;
  };

  const set = (next: T | ((prev: T) => T)) => {
    load();
    state = typeof next === "function" ? (next as (p: T) => T)(state) : next;
    if (opts?.key) {
      try {
        window.localStorage.setItem(opts.key, JSON.stringify(state));
      } catch {
        /* ignore quota */
      }
    }
    subs.forEach((f) => f());
  };

  const subscribe = (f: () => void) => {
    subs.add(f);
    return () => subs.delete(f);
  };

  const use = () => useSyncExternalStore(subscribe, get, () => initial);

  return { get, set, subscribe, use };
}
