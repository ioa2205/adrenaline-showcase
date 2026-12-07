/**
 * Crumble — verified brand facts (see RESEARCH.md, compiled 2026-12-07).
 * Anything not published by the brand is `null` and marked TODO.
 */
export const BRAND = {
  name: "Crumble",
  fullName: "Crumble Pastry",
  siteUrl: "https://crumble-ecru.vercel.app",
  instagramHandle: "crumble_uz",
  instagramUrl: "https://www.instagram.com/crumble_uz/",
  telegramChannelHandle: "Crumble_pastry",
  telegramChannelUrl: "https://t.me/Crumble_pastry",
  /** Orders go to this Telegram account (IG bio: "Telegram для заказа"). */
  telegramOrderHandle: "crumble_admin",
  telegramOrderUrl: "https://t.me/crumble_admin",
  /** TODO: no public phone number. */
  phone: null as string | null,
  /** TODO: no public address — delivery across Tashkent. */
  address: null as string | null,
  /** TODO: working / delivery hours not published. */
  hours: null as string | null,
  timeZone: "Asia/Tashkent",
} as const;

/** Prefilled Telegram message to the order account. */
export function telegramOrderLink(text?: string): string {
  if (!text) return BRAND.telegramOrderUrl;
  return `${BRAND.telegramOrderUrl}?text=${encodeURIComponent(text)}`;
}

/* ------------------------------------------------------------------ */
/* Dates (always computed in Tashkent time)                            */
/* ------------------------------------------------------------------ */

export interface YMD {
  y: number;
  m: number; // 1-12
  d: number;
}

export function tashkentToday(now: Date = new Date()): YMD {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BRAND.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { y: get("year"), m: get("month"), d: get("day") };
}

/** UTC-noon Date for a calendar day — safe for day arithmetic and weekday lookup. */
export function ymdToDate({ y, m, d }: YMD): Date {
  return new Date(Date.UTC(y, m - 1, d, 12));
}

export function dateToYmd(date: Date): YMD {
  return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}

export function addDays(day: YMD, n: number): YMD {
  const dt = ymdToDate(day);
  dt.setUTCDate(dt.getUTCDate() + n);
  return dateToYmd(dt);
}

export function ymdToIso({ y, m, d }: YMD): string {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

export function isoToYmd(iso: string): YMD | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;
  const day = { y: Number(match[1]), m: Number(match[2]), d: Number(match[3]) };
  const back = dateToYmd(ymdToDate(day));
  if (back.y !== day.y || back.m !== day.m || back.d !== day.d) return null;
  return day;
}

export function compareYmd(a: YMD, b: YMD): number {
  return ymdToDate(a).getTime() - ymdToDate(b).getTime();
}

export function daysBetween(from: YMD, to: YMD): number {
  return Math.round(compareYmd(to, from) / 86_400_000);
}

export function formatDdMm(day: YMD): string {
  return `${String(day.d).padStart(2, "0")}.${String(day.m).padStart(2, "0")}`;
}

export function formatDdMmYyyy(day: YMD): string {
  return `${formatDdMm(day)}.${day.y}`;
}

/** Earliest delivery day offered on the site. TODO: confirm real lead time with the client. */
export const MIN_LEAD_DAYS = 1;
export const MAX_LEAD_DAYS = 60;

/* ------------------------------------------------------------------ */
/* Occasions the brand actually sells around (TG + IG, 2025–2026)      */
/* ------------------------------------------------------------------ */

export type OccasionId =
  | "new-year"
  | "defenders"
  | "valentine"
  | "ramadan"
  | "march-8"
  | "teacher"
  | "birthday";

interface FixedOccasion {
  id: Exclude<OccasionId, "ramadan" | "birthday">;
  month: number;
  day: number;
}

const FIXED_OCCASIONS: FixedOccasion[] = [
  { id: "new-year", month: 12, day: 31 },
  { id: "defenders", month: 1, day: 14 },
  { id: "valentine", month: 2, day: 14 },
  { id: "march-8", month: 3, day: 8 },
  { id: "teacher", month: 10, day: 1 },
];

/** First day of Ramadan (approximate, Umm al-Qura calendar) on or after `from`. */
function nextRamadanStart(from: YMD): YMD | null {
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      timeZone: "UTC",
      month: "numeric",
      day: "numeric",
    });
    if (!fmt.resolvedOptions().calendar.startsWith("islamic")) return null;
  } catch {
    return null;
  }
  const monthOf = (day: YMD) => {
    const parts = fmt.formatToParts(ymdToDate(day));
    return Number(parts.find((p) => p.type === "month")?.value);
  };
  // If Ramadan is already running, the occasion is "now".
  if (monthOf(from) === 9) {
    let cursor = from;
    for (let i = 0; i < 31 && monthOf(addDays(cursor, -1)) === 9; i++) {
      cursor = addDays(cursor, -1);
    }
    return cursor;
  }
  let cursor = from;
  for (let i = 0; i < 400; i++) {
    if (monthOf(cursor) === 9) return cursor;
    cursor = addDays(cursor, 1);
  }
  return null;
}

export interface OccasionDate {
  id: OccasionId;
  date: YMD | null; // null = any day (birthday)
  daysAway: number | null;
  approximate?: boolean;
  ongoing?: boolean;
}

/** All occasions with their next date, nearest first (birthday always last). */
export function upcomingOccasions(today: YMD): OccasionDate[] {
  const list: OccasionDate[] = FIXED_OCCASIONS.map((o) => {
    let date: YMD = { y: today.y, m: o.month, d: o.day };
    if (compareYmd(date, today) < 0) date = { ...date, y: today.y + 1 };
    return { id: o.id, date, daysAway: daysBetween(today, date) };
  });
  const ramadan = nextRamadanStart(today);
  if (ramadan) {
    const days = daysBetween(today, ramadan);
    list.push({
      id: "ramadan",
      date: ramadan,
      daysAway: Math.max(0, days),
      approximate: true,
      ongoing: days < 0,
    });
  }
  list.sort((a, b) => (a.daysAway ?? 0) - (b.daysAway ?? 0));
  list.push({ id: "birthday", date: null, daysAway: null });
  return list;
}
