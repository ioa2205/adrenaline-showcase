// Tashkent is UTC+5 all year (no DST). Never trust the visitor's timezone.
const OFFSET_MS = 5 * 60 * 60 * 1000;

export type TashkentClock = {
  y: number;
  m: number; // 0-11
  d: number;
  wd: number; // 0 = Sunday
  h: number;
  min: number;
};

export function tashkentNow(now: number = Date.now()): TashkentClock {
  const t = new Date(now + OFFSET_MS);
  return {
    y: t.getUTCFullYear(),
    m: t.getUTCMonth(),
    d: t.getUTCDate(),
    wd: t.getUTCDay(),
    h: t.getUTCHours(),
    min: t.getUTCMinutes(),
  };
}

/** The Tashkent calendar day `offset` days from today. */
export function tashkentDay(offset: number, now: number = Date.now()) {
  const base = tashkentNow(now);
  const t = new Date(Date.UTC(base.y, base.m, base.d + offset));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), wd: t.getUTCDay(), key: t.toISOString().slice(0, 10) };
}

export type OpenState = { kind: "open" } | { kind: "opens-today" } | { kind: "opens-tomorrow" };

export function openState(open: number, close: number, now: number = Date.now()): OpenState {
  const { h, min } = tashkentNow(now);
  const minutes = h * 60 + min;
  if (minutes >= open * 60 && minutes < close * 60) return { kind: "open" };
  if (minutes < open * 60) return { kind: "opens-today" };
  return { kind: "opens-tomorrow" };
}

export const hh = (h: number) => `${String(h).padStart(2, "0")}:00`;

export function clockLabel(now: number = Date.now()): string {
  const { h, min } = tashkentNow(now);
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}
