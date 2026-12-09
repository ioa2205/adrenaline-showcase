// Verified business facts only (see RESEARCH.md, 2026-12-09). Unknowns are TODO and never rendered.

export type Lang = "ru" | "uz" | "en";
export type L10n = Record<Lang, string>;
export type Line = "classic" | "sport";

export const BRAND = {
  name: "KINGSMAN",
  legal: "«BOUTIQUE» LLC",
  since: 2016,
  year: 2026,
  site: "https://kingsman.vercel.app",
  phones: {
    main: { tel: "+998712055055", display: "+998 71 205 50 55" },
    sport: { tel: "+998981171002", display: "+998 98 117 10 02" },
    complaints: { tel: "+998933710800", display: "+998 93 371 08 00" },
  },
  email: "support@kingsman.com.uz",
  telegram: {
    manager: "KingsManManager",
    channel: "https://t.me/kingsmanuzb1",
  },
  instagram: { url: "https://www.instagram.com/kingsmanuzbekistan/", handle: "@kingsmanuzbekistan" },
  facebook: "https://www.facebook.com/Kingsmanuzbekistan1",
  youtube: "https://www.youtube.com/@kingsmanuzbekistan",
  apps: {
    ios: "https://apps.apple.com/app/kingsman/id6744092648",
    android: "https://play.google.com/store/apps/details?id=app.kingsman",
  },
  careers: "https://careers.kingsman.boutique",
  hours: { open: 10, close: 22 }, // every store, daily
  office: { open: 10, close: 20 },
  delivery: { fee: 50_000, freeFrom: 3_000_000 },
  totals: { all: 605, classic: 429, sport: 176 },
  // TODO: Click / Payme merchant IDs. Shown as "ready to connect" only.
  // TODO: size chart and returns policy (not published).
} as const;

export type Store = {
  id: string;
  line: Line;
  region: "tashkent" | "regions";
  name: L10n;
  area?: L10n; // TODO: street addresses are not published; only district / landmark when known
  lat: number;
  lon: number;
  phone?: { tel?: string; display: string };
  /** Locations where both Classic and Sport have a store (for mixed-bag pickup). */
  pair?: string;
};

const CLASSIC_PHONE = BRAND.phones.main;
const SPORT_PHONE = BRAND.phones.sport;

export const STORES: Store[] = [
  {
    id: "c-mirobod",
    line: "classic",
    region: "tashkent",
    name: { ru: "Мирабад", uz: "Mirobod", en: "Mirobod" },
    area: { ru: "Мирабадский район", uz: "Mirobod tumani", en: "Mirobod district" },
    lat: 41.293931,
    lon: 69.266334,
    phone: CLASSIC_PHONE,
  },
  {
    id: "c-samarqand-darvoza",
    line: "classic",
    region: "tashkent",
    name: { ru: "Самарканд Дарвоза", uz: "Samarqand Darvoza", en: "Samarqand Darvoza" },
    lat: 41.315576,
    lon: 69.232591,
    phone: CLASSIC_PHONE,
    pair: "samarqand-darvoza",
  },
  {
    id: "c-novza",
    line: "classic",
    region: "tashkent",
    name: { ru: "Новза", uz: "Novza", en: "Novza" },
    lat: 41.289602,
    lon: 69.22802,
    phone: CLASSIC_PHONE,
  },
  {
    id: "c-afsona",
    line: "classic",
    region: "tashkent",
    name: { ru: "Афсона", uz: "Afsona", en: "Afsona" },
    lat: 41.335219,
    lon: 69.213108,
    phone: CLASSIC_PHONE,
  },
  {
    id: "c-malika",
    line: "classic",
    region: "tashkent",
    name: { ru: "Малика", uz: "Malika", en: "Malika" },
    lat: 41.338382,
    lon: 69.274548,
    phone: CLASSIC_PHONE,
    pair: "malika",
  },
  {
    id: "c-yunusobod",
    line: "classic",
    region: "tashkent",
    name: { ru: "Юнусабад", uz: "Yunusobod", en: "Yunusobod" },
    lat: 41.353192,
    lon: 69.316907,
    phone: CLASSIC_PHONE,
    pair: "yunusobod",
  },
  {
    id: "s-malika",
    line: "sport",
    region: "tashkent",
    name: { ru: "Малика", uz: "Malika", en: "Malika" },
    lat: 41.338204,
    lon: 69.27423,
    phone: SPORT_PHONE,
    pair: "malika",
  },
  {
    id: "s-samarqand-darvoza",
    line: "sport",
    region: "tashkent",
    name: { ru: "Самарканд Дарвоза", uz: "Samarqand Darvoza", en: "Samarqand Darvoza" },
    lat: 41.3157,
    lon: 69.232761,
    phone: SPORT_PHONE,
    pair: "samarqand-darvoza",
  },
  {
    id: "s-yunusobod",
    line: "sport",
    region: "tashkent",
    name: { ru: "Юнусабад", uz: "Yunusobod", en: "Yunusobod" },
    lat: 41.366897,
    lon: 69.289214,
    phone: SPORT_PHONE,
    pair: "yunusobod",
  },
  {
    id: "s-besh-panja",
    line: "sport",
    region: "tashkent",
    name: { ru: "Беш Панжа", uz: "Besh panja", en: "Besh Panja" },
    lat: 41.343776,
    lon: 69.211617,
    phone: SPORT_PHONE,
  },
  {
    id: "c-andijon",
    line: "classic",
    region: "regions",
    name: { ru: "Андижан", uz: "Andijon", en: "Andijan" },
    lat: 40.753438,
    lon: 72.355404,
    phone: { tel: "+998971671010", display: "+998 97 167 10 10" },
  },
  {
    id: "c-samarqand",
    line: "classic",
    region: "regions",
    name: { ru: "Самарканд", uz: "Samarqand", en: "Samarkand" },
    lat: 39.654304,
    lon: 66.958436,
    phone: { tel: "+998978777747", display: "+998 97 877 77 47" },
  },
  {
    id: "c-namangan",
    line: "classic",
    region: "regions",
    name: { ru: "Наманган", uz: "Namangan", en: "Namangan" },
    area: {
      ru: "Янги базар, напротив «Думбок жужа»",
      uz: "Yangi bozor, Do‘mboq jo‘jani ro‘parasi",
      en: "Yangi Bozor, opposite Do‘mboq Jo‘ja",
    },
    lat: 41.006236,
    lon: 71.643848,
    // TODO: the source lists "77 743 11 11" without a country code; shown as published, no tel: link until confirmed.
    phone: { display: "77 743 11 11" },
  },
  {
    id: "c-xorazm",
    line: "classic",
    region: "regions",
    name: { ru: "Хорезм", uz: "Xorazm", en: "Khorezm" },
    area: { ru: "Ургенч, улица Нурли Хаёт", uz: "Urganch, Nurli Hayot ko‘chasi", en: "Urgench, Nurli Hayot street" },
    lat: 41.563139,
    lon: 60.600444,
    phone: { tel: "+998933315000", display: "+998 93 331 50 00" },
  },
];

export const routeUrl = (s: Store) => `https://yandex.uz/maps/?rtext=~${s.lat},${s.lon}&rtt=auto`;

export const REGIONS: L10n[] = [
  { ru: "Ташкент", uz: "Toshkent shahri", en: "Tashkent city" },
  { ru: "Ташкентская область", uz: "Toshkent viloyati", en: "Tashkent region" },
  { ru: "Андижан", uz: "Andijon", en: "Andijan" },
  { ru: "Бухара", uz: "Buxoro", en: "Bukhara" },
  { ru: "Джизак", uz: "Jizzax", en: "Jizzakh" },
  { ru: "Кашкадарья", uz: "Qashqadaryo", en: "Kashkadarya" },
  { ru: "Навои", uz: "Navoiy", en: "Navoi" },
  { ru: "Наманган", uz: "Namangan", en: "Namangan" },
  { ru: "Самарканд", uz: "Samarqand", en: "Samarkand" },
  { ru: "Сурхандарья", uz: "Surxondaryo", en: "Surkhandarya" },
  { ru: "Сырдарья", uz: "Sirdaryo", en: "Syrdarya" },
  { ru: "Фергана", uz: "Farg‘ona", en: "Fergana" },
  { ru: "Хорезм", uz: "Xorazm", en: "Khorezm" },
  { ru: "Каракалпакстан", uz: "Qoraqalpog‘iston", en: "Karakalpakstan" },
];
