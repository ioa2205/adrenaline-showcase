import type { Language } from "@/context/LanguageContext";
import type { CartItem } from "@/context/CartContext";
import { buildEditionLineId } from "@/context/CartContext";
import type { EditionItem, EditionSizeOption, SizeKey } from "@/data/catalog";

export function getSize(item: EditionItem, key?: SizeKey): EditionSizeOption {
  return item.sizes.find((s) => s.key === (key ?? item.defaultSize)) ?? item.sizes[0];
}

export function getStems(size: EditionSizeOption, lang: Language): string {
  return lang === "ru" ? size.stemsRu : lang === "uz" ? size.stemsUz : size.stemsEn;
}

export function getMinPrice(item: EditionItem): number {
  return Math.min(...item.sizes.map((s) => s.price));
}

export function buildCartPayload(
  item: EditionItem,
  sizeKey: SizeKey,
  lang: Language,
  giftNote?: string
): Omit<CartItem, "quantity"> {
  const size = getSize(item, sizeKey);
  return {
    lineId: buildEditionLineId(item.id, size.key),
    kind: "edition",
    sourceId: item.id,
    sizeKey: size.key,
    name: item[lang].name,
    subtitle: item[lang].subtitle,
    image: item.image,
    unitPrice: size.price,
    sizeLabel: `${size.key} · ${getStems(size, lang)}`,
    giftNote: giftNote?.trim() || undefined,
  };
}

/** Short price as used on the cover: 1 375 000 → "1 375 000". */
export function groupDigits(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
