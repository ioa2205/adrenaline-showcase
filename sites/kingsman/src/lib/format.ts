import type { Lang } from "@/data/brand";

const NNBSP = " "; // narrow no-break space: thousands
const NBSP = " ";

/**
 * Ties the last two words with a no-break space so a block never ends on a lone word.
 * `maxLast` limits it to short last words, for narrow columns where a long pair could not fit.
 */
export function tie(s: string, maxLast = Infinity): string {
  const i = s.lastIndexOf(" ");
  if (i <= 0 || s.indexOf(" ") === i || s.length - i - 1 > maxLast) return s;
  return s.slice(0, i) + NBSP + s.slice(i + 1);
}

export function groupDigits(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
}

const CURRENCY: Record<Lang, string> = { ru: "сум", uz: "so‘m", en: "UZS" };

export function money(n: number, lang: Lang): string {
  return `${groupDigits(n)}${NBSP}${CURRENCY[lang]}`;
}

/** Keep only the 9 national digits after +998. */
export function phoneDigits(input: string): string {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("998")) d = d.slice(3);
  return d.slice(0, 9);
}

/** "+998 90 123 45 67" from any partial input. */
export function formatPhone(input: string): string {
  const d = phoneDigits(input);
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return ["+998", ...parts].join(" ");
}

// Uzbekistan mobile and Tashkent landline prefixes.
const PREFIXES = new Set(["20", "33", "50", "55", "61", "62", "65", "66", "67", "69", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "88", "90", "91", "93", "94", "95", "97", "98", "99"]);

export function isValidPhone(input: string): boolean {
  const d = phoneDigits(input);
  return d.length === 9 && PREFIXES.has(d.slice(0, 2));
}
