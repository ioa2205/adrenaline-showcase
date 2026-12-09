import type { Lang } from "@/data/brand";

/** Page metadata per language (server metadata and the client title on language switch). */
export const META: Record<Lang, { title: string; description: string; ogTitle: string; ogDescription: string; locale: string }> = {
  ru: {
    title: "KINGSMAN — другой уровень. Мужская одежда в Ташкенте",
    description:
      "Костюмы, пиджаки, трикотаж, кожа и обувь KINGSMAN Classic и спортивная линия KINGSMAN Sport. 14 магазинов, каждый день с 10:00 до 22:00, заказ в Telegram.",
    ogTitle: "KINGSMAN — другой уровень",
    ogDescription: "Classic и Sport: два издания одного гардероба. 14 магазинов в Узбекистане.",
    locale: "ru_RU",
  },
  uz: {
    title: "KINGSMAN — boshqa daraja. Toshkentda erkaklar kiyimi",
    description:
      "KINGSMAN Classic kostyumlari, pidjaklari, trikotaji, charm va poyabzallari hamda KINGSMAN Sport sport liniyasi. 14 do‘kon, har kuni 10:00 dan 22:00 gacha, buyurtma Telegramda.",
    ogTitle: "KINGSMAN — boshqa daraja",
    ogDescription: "Classic va Sport: bitta garderobning ikki soni. O‘zbekistonda 14 do‘kon.",
    locale: "uz_UZ",
  },
  en: {
    title: "KINGSMAN — another level. Menswear in Tashkent",
    description:
      "Suits, blazers, knitwear, leather and shoes from KINGSMAN Classic, plus the KINGSMAN Sport line. 14 stores, open daily 10:00–22:00, orders via Telegram.",
    ogTitle: "KINGSMAN — another level",
    ogDescription: "Classic and Sport: two editions of one wardrobe. 14 stores across Uzbekistan.",
    locale: "en_US",
  },
};

export const langPath = (l: Lang) => (l === "ru" ? "/" : `/${l}`);
export const LANG_COOKIE = "kingsman-lang";
