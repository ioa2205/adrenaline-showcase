import { formatPrice } from "@/context/LanguageContext";
import { boxComposition, resolveLine, type CartItem } from "@/context/CartContext";
import { BOXES, findCookie, type Lang } from "@/data/catalog";
import { TRANSLATIONS } from "@/data/translations";
import {
  MAX_LEAD_DAYS,
  MIN_LEAD_DAYS,
  addDays,
  compareYmd,
  formatDdMmYyyy,
  isoToYmd,
  ymdToDate,
  type YMD,
} from "@/data/brand";

export interface OrderDetails {
  name: string;
  phoneDigits: string; // 9 digits after +998
  address: string;
  dateIso: string;
  window: number | null; // index into t.cart.windows
  note: string;
}

export type OrderErrors = Partial<Record<"name" | "phone" | "address" | "date", string>>;

/** Keeps the 9 national digits; accepts pasted "+998 90…", "998…" or "90…". */
export function normalisePhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("998") && digits.length > 9) digits = digits.slice(3);
  return digits.slice(0, 9);
}

export function formatPhone(digits: string): string {
  const d = digits.slice(0, 9);
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return parts.join(" ");
}

export function dateBounds(today: YMD) {
  return { min: addDays(today, MIN_LEAD_DAYS), max: addDays(today, MAX_LEAD_DAYS) };
}

export function validateOrder(d: OrderDetails, today: YMD, lang: Lang): OrderErrors {
  const t = TRANSLATIONS[lang].cart.errors;
  const errors: OrderErrors = {};
  if (d.name.trim().length < 2) errors.name = t.name;
  if (!/^\d{9}$/.test(d.phoneDigits)) errors.phone = t.phone;
  if (d.address.trim().length < 5) errors.address = t.address;
  const day = isoToYmd(d.dateIso);
  const { min, max } = dateBounds(today);
  if (!day || compareYmd(day, min) < 0 || compareYmd(day, max) > 0) errors.date = t.date;
  return errors;
}

export function weekdayLabel(day: YMD, lang: Lang): string {
  return TRANSLATIONS[lang].common.weekdays[ymdToDate(day).getUTCDay()];
}

export function buildOrderMessage(items: CartItem[], d: OrderDetails, lang: Lang): string {
  const t = TRANSLATIONS[lang];
  const m = t.cart.msg;
  const lines: string[] = [m.header, ""];
  let total = 0;
  let unpriced = false;

  items.forEach((item, i) => {
    const r = resolveLine(item.line, lang);
    if (!r) return;
    const lineTotal = r.unitPrice === null ? null : r.unitPrice * item.quantity;
    if (lineTotal === null) unpriced = true;
    else total += lineTotal;
    const detail = item.line.kind === "box" ? "" : r.detail && item.line.kind !== "art" ? ` — ${r.detail}` : "";
    lines.push(
      `${i + 1}) ${r.title}${detail} ×${item.quantity} — ${lineTotal === null ? t.cart.onRequest : formatPrice(lineTotal, lang)}`,
    );
    if (item.line.kind === "box") {
      const { list, chef } = boxComposition(item.line.flavours);
      const parts = list.map(([id, n]) => `${findCookie(id)?.name ?? id}${n > 1 ? ` ×${n}` : ""}`);
      if (chef > 0) parts.push(`${t.box.chefChoice}${chef > 1 ? ` ×${chef}` : ""}`);
      lines.push(`   ${m.flavours}: ${parts.join(", ")} (${BOXES[item.line.size].slots} ${t.box.pieces})`);
    }
  });

  lines.push("");
  lines.push(`${m.total}: ${formatPrice(total, lang)}${unpriced ? ` ${t.cart.includesOnRequest}` : ""}`);
  lines.push("");
  const day = isoToYmd(d.dateIso);
  if (day) lines.push(`${m.date}: ${weekdayLabel(day, lang)}, ${formatDdMmYyyy(day)}`);
  if (d.window !== null) lines.push(`${m.window}: ${t.cart.windows[d.window]}`);
  lines.push(`${m.address}: ${d.address.trim()}`);
  lines.push(`${m.name}: ${d.name.trim()}`);
  lines.push(`${m.phone}: +998 ${formatPhone(d.phoneDigits)}`);
  if (d.note.trim()) lines.push(`${m.note}: ${d.note.trim()}`);
  lines.push(m.payment);
  return lines.join("\n");
}
