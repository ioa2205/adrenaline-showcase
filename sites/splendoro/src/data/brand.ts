export const BRAND = {
  name: "SPLENDØRO",
  taglineShort: "Luxury Gift Desserts · Tashkent",
  motto: "Every bite holds a universe of flavor",
  telegramHandle: "splendoro_uz",
  telegramUrl: "https://t.me/splendoro_uz",
  instagramHandle: "splendoro.uz",
  instagramUrl: "https://www.instagram.com/splendoro.uz/",
  phoneDisplay: "+998 77 117-67-67",
  phoneHref: "tel:+998771176767",
  hours: "10:00–22:00",
  launchDate: "18.12.2025",
  followers: "52.4K",
  paybackDays: 12,
  firstHolidaySales: "250+",
  partnerStore: "«Рыбное Местечко»",
  partnerInstagram: "@rmmart_uz",
  partnerInstagramUrl: "https://www.instagram.com/rmmart_uz/",
  upcomingMall: "Tashkent City Mall",
  founders: {
    visual: "Gulshoda Gulyamova",
    culinary: "Laziz Gulyamov",
    packagingAgency: "MotoMoto",
  },
  sisterBrands: [
    { label: "@orocakes_uz", url: "https://www.instagram.com/orocakes_uz/" },
    { label: "@orocafe_uz", url: "https://www.instagram.com/orocafe_uz/" },
    { label: "L'Artisan", url: "https://www.spot.uz/ru/2025/09/18/lartisan/" },
  ],
  pressUrl: "https://www.spot.uz/ru/2026/09/28/splendoro/",
  prices: {
    grand: 1_000_000,
    petite: 500_000,
  },
} as const;

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getOffsetIsoDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return toIsoDate(d);
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "—";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}
