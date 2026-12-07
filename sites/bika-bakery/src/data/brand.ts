export interface BranchLocation {
  id: string;
  hours: string;
  weekendHours?: string;
  openMinutes: number;
  closeMinutes: number;
  weekendCloseMinutes?: number;
  hasVerifiedMap: boolean;
  mapUrl?: string;
  ru: {
    name: string;
    kind: string;
    address: string;
  };
  uz: {
    name: string;
    kind: string;
    address: string;
  };
  en: {
    name: string;
    kind: string;
    address: string;
  };
}

export interface TimeSlotDef {
  id: string;
  label: string;
  startMin: number;
  endMin: number;
  pickupOnly?: boolean;
}

export interface TashkentNowParts {
  todayIso: string;
  tomorrowIso: string;
  minutesNow: number;
  dayOfWeek: number; // 0 = Sun, 5 = Fri, 6 = Sat
}

export const BRAND = {
  code: "BB",
  name: "BIKA BAKERY",
  displayName: "Bika Bakery",
  atelierTitle: "Кондитерское ателье BIKA BAKERY",
  tagline: "Authentic old school recipes",
  founderName: "Диора Усманова",
  founderNameEn: "Diora Usmanova",
  founderLocalized: {
    ru: "Диора Усманова",
    uz: "Diora Usmonova",
    en: "Diora Usmanova",
  },
  founderHandle: "@diora_u",
  founderUrl: "https://www.instagram.com/diora_u/",
  cookbookTitle: "«Домашняя Выпечка»",
  cookbookPublisher: "ЭКСМО",
  city: "Ташкент",
  cityEn: "Tashkent",
  citiesTag: "Tashkent / Dubai",
  phoneRaw: "+998910016111",
  phoneDisplay: "+998 91 001 61 11",
  instagramHandle: "@bika_bakery",
  instagramUrl: "https://www.instagram.com/bika_bakery/",
  instagramFollowers: "34.9K",
  uaeHandle: "@bikabakery.ae",
  uaeUrl: "https://www.instagram.com/bikabakery.ae/",
  telegramOrderHandle: "bika_bakery",
  telegramOrderDisplay: "@bika_bakery",
  telegramUrl: "https://t.me/bika_bakery",
  taplinkUrl: "https://taplink.cc/bika_bakery",
  deliveryHours: "11:30 – 22:30",
} as const;

export const ORDER_SLOTS: TimeSlotDef[] = [
  {
    id: "morning-pickup",
    label: "09:30 – 11:30",
    startMin: 9 * 60 + 30,
    endMin: 11 * 60 + 30,
    pickupOnly: true,
  },
  {
    id: "midday",
    label: "11:30 – 14:00",
    startMin: 11 * 60 + 30,
    endMin: 14 * 60,
  },
  {
    id: "afternoon",
    label: "14:00 – 17:00",
    startMin: 14 * 60,
    endMin: 17 * 60,
  },
  {
    id: "evening",
    label: "17:00 – 20:00",
    startMin: 17 * 60,
    endMin: 20 * 60,
  },
  {
    id: "late",
    label: "20:00 – 22:30",
    startMin: 20 * 60,
    endMin: 22 * 60 + 30,
  },
];

export const BRANCHES: BranchLocation[] = [
  {
    id: "coffeehouse",
    hours: "09:00 – 22:00",
    openMinutes: 9 * 60,
    closeMinutes: 22 * 60,
    hasVerifiedMap: true,
    mapUrl:
      "https://yandex.uz/maps/?text=Tashkent%205th%20Niyozbek%20Yuli%202%20Bika%20Bakery",
    ru: {
      name: "Кофейня Bika",
      kind: "Флагманская кофейня",
      address: "5-й проезд Ниёзбек Йули, 2 · м. Хамида Алимджана",
    },
    uz: {
      name: "Bika Qahvaxonasi",
      kind: "Flagman qahvaxona",
      address: "Niyozbek Yo‘li 5-tor ko‘chasi, 2 · Hamid Olimjon metro",
    },
    en: {
      name: "Bika Coffee House",
      kind: "Flagship Café",
      address: "5th Niyozbek Yuli Lane, 2 · Hamid Alimjan Metro",
    },
  },
  {
    id: "tcmall",
    hours: "10:00 – 23:00",
    weekendHours: "Пт–Вс · Fri–Sun: 10:00 – 00:00",
    openMinutes: 10 * 60,
    closeMinutes: 23 * 60,
    weekendCloseMinutes: 24 * 60,
    hasVerifiedMap: true,
    mapUrl:
      "https://yandex.uz/maps/?text=Tashkent%20City%20Mall%20Botir%20Zakirov%207",
    ru: {
      name: "Tashkent City Mall",
      kind: "Островок · 3 этаж",
      address: "ул. Ботира Закирова, 7 · 3 этаж",
    },
    uz: {
      name: "Tashkent City Mall",
      kind: "Orolcha · 3-qavat",
      address: "Botir Zokirov ko‘chasi, 7 · 3-qavat",
    },
    en: {
      name: "Tashkent City Mall",
      kind: "Island Kiosk · 3F",
      address: "Botir Zokirov St, 7 · 3rd Floor",
    },
  },
  {
    id: "foodmall",
    hours: "11:00 – 23:00",
    openMinutes: 11 * 60,
    closeMinutes: 23 * 60,
    hasVerifiedMap: true,
    mapUrl: "https://yandex.uz/maps/?text=FoodMall%20Tashkent%20Bika%20Bakery",
    ru: {
      name: "FoodMall",
      kind: "Корнер",
      address: "Пространство Tashkent FoodMall",
    },
    uz: {
      name: "FoodMall",
      kind: "Korner",
      address: "Tashkent FoodMall maydoni",
    },
    en: {
      name: "FoodMall",
      kind: "Pastry Corner",
      address: "Tashkent FoodMall Space",
    },
  },
  {
    id: "teplo",
    hours: "11:00 – 20:00",
    openMinutes: 11 * 60,
    closeMinutes: 20 * 60,
    hasVerifiedMap: true,
    mapUrl: "https://yandex.uz/maps/?text=Tashkent%20Nukus%2031%2F2%20Teplo%20Store",
    ru: {
      name: "Teplo Store",
      kind: "Корнер",
      address: "ул. Нукус, 31/2 · ЖК NRG Oybek",
    },
    uz: {
      name: "Teplo Store",
      kind: "Korner",
      address: "Nukus ko‘chasi, 31/2 · NRG Oybek",
    },
    en: {
      name: "Teplo Store",
      kind: "Concept Corner",
      address: "Nukus St, 31/2 · NRG Oybek",
    },
  },
  {
    id: "doyoga",
    hours: "09:00 – 21:00",
    openMinutes: 9 * 60,
    closeMinutes: 21 * 60,
    hasVerifiedMap: true,
    mapUrl: "https://yandex.uz/maps/?text=Tashkent%20Makhtumkuli%2045%20DoYoga",
    ru: {
      name: "DoYoga Coworking",
      kind: "Корнер в студии",
      address: "ул. Махтумкули, 45 · ориентир сквер Амира Темура",
    },
    uz: {
      name: "DoYoga Coworking",
      kind: "Studiya korneri",
      address: "Maxtumquli ko‘chasi, 45 · Amir Temur xiyoboni",
    },
    en: {
      name: "DoYoga Coworking",
      kind: "Studio Corner",
      address: "Makhtumkuli St, 45 · near Amir Temur Sq",
    },
  },
  {
    id: "pickup",
    hours: "11:00 – 22:00",
    openMinutes: 11 * 60,
    closeMinutes: 22 * 60,
    hasVerifiedMap: false,
    ru: {
      name: "Pick-Up корнер",
      kind: "Самовывоз тортов",
      address: "Ориентир выдачи уточняется при подтверждении заказа",
    },
    uz: {
      name: "Pick-Up korner",
      kind: "Tortlarni olib ketish",
      address: "Buyurtma tasdiqlanganda aniq nuqta yuboriladi",
    },
    en: {
      name: "Pick-Up Corner",
      kind: "Cake Pick-Up Point",
      address: "Exact street landmark sent upon order confirmation",
    },
  },
  {
    id: "uzbechka",
    hours: "11:00 – 00:00",
    openMinutes: 11 * 60,
    closeMinutes: 24 * 60,
    hasVerifiedMap: false,
    ru: {
      name: "Филиал «Узбечка»",
      kind: "Вечерний корнер",
      address: "Вход со стороны «Узбечка» · ориентир уточняется в чате",
    },
    uz: {
      name: "«Uzbechka» filiali",
      kind: "Kechki korner",
      address: "«Uzbechka» hududi · aniq kirish chatda tasdiqlanadi",
    },
    en: {
      name: "Uzbechka Branch",
      kind: "Late-Night Corner",
      address: "Uzbechka quarter · entrance pinned on confirmation",
    },
  },
  {
    id: "itpark",
    hours: "09:00 – 19:00",
    openMinutes: 9 * 60,
    closeMinutes: 19 * 60,
    hasVerifiedMap: false,
    ru: {
      name: "IT Park · Махтумкули",
      kind: "Кампусный корнер",
      address: "Кампус IT Park на ул. Махтумкули · пропуск по запросу",
    },
    uz: {
      name: "IT Park · Maxtumquli",
      kind: "Kampus korneri",
      address: "Maxtumquli ko‘chasidagi IT Park kampusi",
    },
    en: {
      name: "IT Park · Makhtumkuli",
      kind: "Campus Corner",
      address: "IT Park Campus on Makhtumkuli St",
    },
  },
];

function toUtcIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getTashkentNowParts(now: Date = new Date()): TashkentNowParts {
  const tashkentMs = now.getTime() + 5 * 60 * 60 * 1000;
  const d = new Date(tashkentMs);
  const tomorrow = new Date(tashkentMs + 24 * 60 * 60 * 1000);
  return {
    todayIso: toUtcIso(d),
    tomorrowIso: toUtcIso(tomorrow),
    minutesNow: d.getUTCHours() * 60 + d.getUTCMinutes(),
    dayOfWeek: d.getUTCDay(),
  };
}

export function getOffsetTashkentIso(
  offsetDays: number,
  now: Date = new Date()
): string {
  const tashkentMs =
    now.getTime() + 5 * 60 * 60 * 1000 + offsetDays * 24 * 60 * 60 * 1000;
  return toUtcIso(new Date(tashkentMs));
}

export function getUpcomingWeekendIso(now: Date = new Date()): string {
  const { dayOfWeek } = getTashkentNowParts(now);
  const daysToSat = (6 - dayOfWeek + 7) % 7 || 7;
  return getOffsetTashkentIso(daysToSat, now);
}

export function formatDdMmYyyy(isoDate: string): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function getBranchCloseMinutes(
  branch: BranchLocation,
  dayOfWeek: number
): number {
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;
  return isWeekend && branch.weekendCloseMinutes
    ? branch.weekendCloseMinutes
    : branch.closeMinutes;
}

export function isBranchOpenInTashkent(
  branch: BranchLocation,
  now: Date
): boolean {
  const { minutesNow, dayOfWeek } = getTashkentNowParts(now);
  const closeMinutes = getBranchCloseMinutes(branch, dayOfWeek);
  return minutesNow >= branch.openMinutes && minutesNow < closeMinutes;
}

export function isDeliveryOpenInTashkent(now: Date): boolean {
  const { minutesNow } = getTashkentNowParts(now);
  return minutesNow >= 11 * 60 + 30 && minutesNow < 22 * 60 + 30;
}

export function formatMinutesAsClock(totalMinutes: number): string {
  const clamped = Math.max(0, totalMinutes);
  const h = Math.floor(clamped / 60) % 24;
  const m = clamped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function getSlotAvailability(
  slot: TimeSlotDef,
  opts: {
    dateChoice: "today" | "tomorrow" | "custom";
    customDate?: string;
    fulfillment: "delivery" | "pickup";
    branch: BranchLocation;
    nowParts: TashkentNowParts;
  }
): {
  available: boolean;
  displayLabel: string;
  reason?: "past" | "closed" | "deliveryWindow";
} {
  if (opts.fulfillment === "delivery" && slot.pickupOnly) {
    return { available: false, displayLabel: slot.label, reason: "deliveryWindow" };
  }

  let effectiveEnd = slot.endMin;

  if (opts.fulfillment === "pickup") {
    let targetDay = opts.nowParts.dayOfWeek;
    if (opts.dateChoice === "tomorrow") {
      targetDay = (opts.nowParts.dayOfWeek + 1) % 7;
    } else if (opts.dateChoice === "custom" && opts.customDate) {
      const [y, m, d] = opts.customDate.split("-").map(Number);
      if (y && m && d) {
        targetDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
      }
    }

    const closeMin = getBranchCloseMinutes(opts.branch, targetDay);
    if (slot.startMin < opts.branch.openMinutes || slot.startMin > closeMin - 30) {
      return { available: false, displayLabel: slot.label, reason: "closed" };
    }
    effectiveEnd = Math.min(slot.endMin, closeMin);
  }

  const displayLabel =
    effectiveEnd < slot.endMin
      ? `${formatMinutesAsClock(slot.startMin)} – ${formatMinutesAsClock(effectiveEnd)}`
      : slot.label;

  if (opts.dateChoice === "today" && effectiveEnd - 45 <= opts.nowParts.minutesNow) {
    return { available: false, displayLabel, reason: "past" };
  }

  return { available: true, displayLabel };
}

export function hasAnyTodaySlot(opts: {
  fulfillment: "delivery" | "pickup";
  branch: BranchLocation;
  nowParts: TashkentNowParts;
}): boolean {
  return ORDER_SLOTS.some(
    (slot) =>
      getSlotAvailability(slot, {
        ...opts,
        dateChoice: "today",
      }).available
  );
}
