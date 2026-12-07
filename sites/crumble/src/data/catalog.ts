/**
 * Crumble catalogue. Every price is a published one (date in the comment).
 * `null` price = not published → shown as "on request" and confirmed in Telegram.
 */
import type { OccasionId } from "@/data/brand";

export type Lang = "ru" | "uz" | "en";
export type L10n<T = string> = Record<Lang, T>;

/* ------------------------------------------------------------------ */
/* Cookies — the flavour index                                        */
/* ------------------------------------------------------------------ */

export interface CookieFlavour {
  id: string;
  no: string;
  /** The brand writes flavour names in English in every language. */
  name: string;
  /** Swatch colour sampled from the brand's own flavour card. */
  swatch: string;
  /** Text colour that reads on the swatch. */
  ink: string;
  image: string;
  bed: string;
  top3?: boolean;
  /** Visible / published components. */
  notes: L10n;
  /** Optional verified nutrition (per 100 g). */
  nutrition?: { protein: number; fat: number; carbs: number; kcal: number };
}

export const COOKIES: CookieFlavour[] = [
  {
    id: "red-velvet",
    no: "01",
    name: "Red Velvet Strawberry",
    swatch: "#8A0813",
    ink: "#FBEFE8",
    image: "/images/cookies/red-velvet.webp",
    bed: "/images/cookies/red-velvet-bed.webp",
    top3: true,
    notes: {
      ru: "Красный бархатный кукис и свежая клубника сверху. Теперь в меню навсегда.",
      uz: "Qizil baxmal kukis, ustida yangi qulupnay. Endi menyuda doimiy.",
      en: "Red velvet cookie topped with fresh strawberries. Now on the menu for good.",
    },
  },
  {
    id: "pistachio-raspberry",
    no: "02",
    name: "Pistachio & Raspberry",
    swatch: "#C9C30D",
    ink: "#262405",
    image: "/images/cookies/pistachio-raspberry.webp",
    bed: "/images/cookies/pistachio-raspberry-bed.webp",
    top3: true,
    notes: {
      ru: "Фисташковое тесто, фисташковый крем, малина и дроблёная фисташка.",
      uz: "Pistali xamir, pistali krem, malina va maydalangan pista.",
      en: "Pistachio dough, pistachio cream, raspberries and crushed pistachio.",
    },
  },
  {
    id: "brownie-nuts",
    no: "03",
    name: "Brownie & Nuts",
    swatch: "#36120B",
    ink: "#F6E7DA",
    image: "/images/cookies/brownie-nuts.webp",
    bed: "/images/cookies/brownie-nuts-bed.webp",
    top3: true,
    notes: {
      ru: "Шоколадное тесто брауни, трюфели, карамель и фундук.",
      uz: "Shokoladli brauni xamiri, tryufellar, karamel va o‘rmon yong‘og‘i.",
      en: "Chocolate brownie dough, truffles, caramel and hazelnuts.",
    },
  },
  {
    id: "dubai",
    no: "04",
    name: "Dubai Cookie",
    swatch: "#576D1A",
    ink: "#F3F1DC",
    image: "/images/cookies/dubai.webp",
    bed: "/images/cookies/dubai-bed.webp",
    notes: {
      ru: "Фисташковый крем, дроблёная фисташка и шоколад — тот самый дубайский вкус.",
      uz: "Pistali krem, maydalangan pista va shokolad — o‘sha Dubay ta’mi.",
      en: "Pistachio cream, crushed pistachio and chocolate — that Dubai flavour.",
    },
  },
  {
    id: "lotus",
    no: "05",
    name: "Lotus Cookie",
    swatch: "#B87333",
    ink: "#FFF4E8",
    image: "/images/cookies/lotus.webp",
    bed: "/images/cookies/lotus-bed.webp",
    notes: {
      ru: "Пряное тесто с корицей и кусочками печенья, ганаш из лотус-пасты и бельгийского шоколада, сверху — половинка Lotus.",
      uz: "Dolchinli va pechenye bo‘lakchali ziravorli xamir, lotus pastasi va Belgiya shokoladidan ganash, ustida — Lotus yarmi.",
      en: "Spiced cinnamon dough with biscuit pieces, Lotus-paste and Belgian chocolate ganache, half a Lotus biscuit on top.",
    },
    nutrition: { protein: 9.5, fat: 21, carbs: 46, kcal: 429 },
  },
  {
    id: "double-mango",
    no: "06",
    name: "Double Mango",
    swatch: "#EFAA11",
    ink: "#2B1A02",
    image: "/images/cookies/double-mango.webp",
    bed: "/images/cookies/double-mango-bed.webp",
    notes: {
      ru: "Манговый крем и кокосовые чипсы — летний вкус в любое время года.",
      uz: "Mango kremi va kokos chipslari — yilning istalgan faslida yozgi ta’m.",
      en: "Mango cream and coconut chips — summer in any season.",
    },
  },
  {
    id: "peanut-crumble",
    no: "07",
    name: "Peanut Crumble",
    swatch: "#9C4D08",
    ink: "#FFF1E0",
    image: "/images/cookies/peanut-crumble.webp",
    bed: "/images/cookies/peanut-crumble-bed.webp",
    notes: {
      ru: "Арахис, арахисовый крем, карамель и шоколад.",
      uz: "Yeryong‘oq, yeryong‘oq kremi, karamel va shokolad.",
      en: "Peanuts, peanut cream, caramel and chocolate.",
    },
  },
  {
    id: "caramel-popcorn",
    no: "08",
    name: "Caramel Popcorn",
    swatch: "#AB5C17",
    ink: "#FFF3E3",
    image: "/images/cookies/caramel-popcorn.webp",
    bed: "/images/cookies/caramel-popcorn-bed.webp",
    notes: {
      ru: "Хрустящий карамельный попкорн поверх шоколада.",
      uz: "Shokolad ustida qarsildoq karamelli popkorn.",
      en: "Crunchy caramel popcorn over chocolate.",
    },
  },
  {
    id: "marshmallow-dream",
    no: "09",
    name: "Marshmallow Dream",
    swatch: "#E9E6EC",
    ink: "#2A1712",
    image: "/images/cookies/marshmallow-dream.webp",
    bed: "/images/cookies/marshmallow-dream-bed.webp",
    notes: {
      ru: "Обожжённый маршмеллоу поверх шоколада.",
      uz: "Shokolad ustida kuydirilgan marshmellou.",
      en: "Toasted marshmallow over chocolate.",
    },
  },
  {
    id: "oreo-xxl",
    no: "10",
    name: "Oreo XXL",
    swatch: "#212723",
    ink: "#F2F0EA",
    image: "/images/cookies/oreo-xxl.webp",
    bed: "/images/cookies/oreo-xxl-bed.webp",
    notes: {
      ru: "Целые Oreo и шоколадная паутинка сверху.",
      uz: "Butun Oreo va ustida shokoladli to‘r.",
      en: "Whole Oreos with a chocolate drizzle.",
    },
  },
];

export const TOP3_IDS = COOKIES.filter((c) => c.top3).map((c) => c.id);

export type BoxSize = "mini" | "big";

export const BOXES: Record<BoxSize, { slots: number; price: number }> = {
  mini: { slots: 3, price: 180_000 }, // IG 2026-11-21
  big: { slots: 6, price: 350_000 }, // IG 2026-11-21
};

/* ------------------------------------------------------------------ */
/* Tiramisu                                                           */
/* ------------------------------------------------------------------ */

export interface TiramisuLayer {
  key: "top" | "cream" | "inner" | "base";
  tone: string;
  label: L10n;
}

export interface TiramisuFlavour {
  id: string;
  swatch: string;
  ink: string;
  image: string;
  cut: string;
  textures: [string, string];
  name: L10n;
  pair: L10n;
  description: L10n;
  layers: TiramisuLayer[];
}

const SAVOIARDI: TiramisuLayer = {
  key: "base",
  tone: "#D9A85F",
  label: { ru: "Савоярди", uz: "Savoyardi", en: "Savoiardi" },
};

export const TIRAMISU: TiramisuFlavour[] = [
  {
    id: "classic",
    swatch: "#6B3A22",
    ink: "#FBEFE3",
    image: "/images/tiramisu/classic.webp",
    cut: "/images/tiramisu/classic-cut.webp",
    textures: ["/images/tiramisu/classic-tex.webp", "/images/tiramisu/classic-tex2.webp"],
    name: { ru: "Классический", uz: "Klassik", en: "Classic" },
    pair: { ru: "Эспрессо · какао", uz: "Espresso · kakao", en: "Espresso · cocoa" },
    description: {
      ru: "Крем на маскарпоне, пропитанное кофе печенье савоярди и лёгкая горчинка какао сверху.",
      uz: "Maskarpone kremi, qahvaga botirilgan savoyardi pechenyesi va ustida kakaoning yengil achchiqligi.",
      en: "Mascarpone cream, coffee-soaked savoiardi and a light bitterness of cocoa on top.",
    },
    layers: [
      { key: "top", tone: "#4A2716", label: { ru: "Какао", uz: "Kakao", en: "Cocoa" } },
      { key: "cream", tone: "#F3E6CF", label: { ru: "Маскарпоне", uz: "Maskarpone", en: "Mascarpone" } },
      { key: "inner", tone: "#7A4A2A", label: { ru: "Эспрессо", uz: "Espresso", en: "Espresso" } },
      SAVOIARDI,
    ],
  },
  {
    id: "pistachio-raspberry",
    swatch: "#9AA13A",
    ink: "#1F2206",
    image: "/images/tiramisu/pistachio-raspberry.webp",
    cut: "/images/tiramisu/pistachio-raspberry-cut.webp",
    textures: [
      "/images/tiramisu/pistachio-raspberry-tex.webp",
      "/images/tiramisu/pistachio-raspberry-tex2.webp",
    ],
    name: { ru: "Фисташка-малина", uz: "Pista-malina", en: "Pistachio-Raspberry" },
    pair: { ru: "Фисташка · малина", uz: "Pista · malina", en: "Pistachio · raspberry" },
    description: {
      ru: "Нежный фисташковый крем, освежающая малиновая прослойка с лёгкой кислинкой и воздушное печенье савоярди.",
      uz: "Nozik pistali krem, yengil nordonlikka ega tetiklantiruvchi malina qatlami va havodor savoyardi.",
      en: "Tender pistachio cream, a fresh, slightly tart raspberry layer and airy savoiardi.",
    },
    layers: [
      { key: "top", tone: "#8C9A2E", label: { ru: "Дроблёная фисташка", uz: "Maydalangan pista", en: "Crushed pistachio" } },
      { key: "cream", tone: "#D5D49A", label: { ru: "Фисташковый крем", uz: "Pistali krem", en: "Pistachio cream" } },
      { key: "inner", tone: "#B3213A", label: { ru: "Малина", uz: "Malina", en: "Raspberry" } },
      SAVOIARDI,
    ],
  },
  {
    id: "dubai",
    swatch: "#7B7B2C",
    ink: "#F7F4DE",
    image: "/images/tiramisu/dubai.webp",
    cut: "/images/tiramisu/dubai-cut.webp",
    textures: ["/images/tiramisu/dubai-tex.webp", "/images/tiramisu/dubai-tex2.webp"],
    name: { ru: "Дубайский", uz: "Dubay", en: "Dubai" },
    pair: { ru: "Фисташка · шоколад", uz: "Pista · shokolad", en: "Pistachio · chocolate" },
    description: {
      ru: "Крем маскарпоне с хрустящим катаифи и фисташковой пастой внутри, шоколадная глазурь сверху и савоярди в основе.",
      uz: "Ichida qarsildoq kataifi va pista pastasi bo‘lgan maskarpone kremi, ustida shokolad glazuri, asosida savoyardi.",
      en: "Mascarpone cream with crunchy kataifi and pistachio paste inside, chocolate glaze on top, savoiardi below.",
    },
    layers: [
      { key: "top", tone: "#5B3A22", label: { ru: "Шоколадная глазурь", uz: "Shokolad glazuri", en: "Chocolate glaze" } },
      { key: "inner", tone: "#A3A04A", label: { ru: "Катаифи и фисташка", uz: "Kataifi va pista", en: "Kataifi & pistachio" } },
      { key: "cream", tone: "#F1E3C6", label: { ru: "Маскарпоне", uz: "Maskarpone", en: "Mascarpone" } },
      SAVOIARDI,
    ],
  },
  {
    id: "strawberry",
    swatch: "#C81D32",
    ink: "#FFF0EE",
    image: "/images/tiramisu/strawberry.webp",
    cut: "/images/tiramisu/strawberry-cut.webp",
    textures: ["/images/tiramisu/strawberry-tex.webp", "/images/tiramisu/strawberry-tex2.webp"],
    name: { ru: "Клубничный", uz: "Qulupnayli", en: "Strawberry" },
    pair: { ru: "Клубника · маскарпоне", uz: "Qulupnay · maskarpone", en: "Strawberry · mascarpone" },
    description: {
      ru: "Крем маскарпоне с насыщенной клубничной конфи внутри, савоярди и свежие дольки клубники сверху.",
      uz: "Ichida to‘yingan qulupnay konfisi bo‘lgan maskarpone kremi, savoyardi va ustida yangi qulupnay bo‘laklari.",
      en: "Mascarpone cream with a rich strawberry confit inside, savoiardi and fresh strawberry slices on top.",
    },
    layers: [
      { key: "top", tone: "#D3283C", label: { ru: "Свежая клубника", uz: "Yangi qulupnay", en: "Fresh strawberries" } },
      { key: "cream", tone: "#F6E2DC", label: { ru: "Маскарпоне", uz: "Maskarpone", en: "Mascarpone" } },
      { key: "inner", tone: "#A8152B", label: { ru: "Клубничная конфи", uz: "Qulupnay konfisi", en: "Strawberry confit" } },
      SAVOIARDI,
    ],
  },
  {
    id: "ferrero",
    swatch: "#4B2A1A",
    ink: "#F8EBDD",
    image: "/images/tiramisu/ferrero.webp",
    cut: "/images/tiramisu/ferrero-cut.webp",
    textures: ["/images/tiramisu/ferrero-tex.webp", "/images/tiramisu/ferrero-tex2.webp"],
    name: { ru: "Ferrero Rocher", uz: "Ferrero Rocher", en: "Ferrero Rocher" },
    pair: { ru: "Шоколад · фундук", uz: "Shokolad · o‘rmon yong‘og‘i", en: "Chocolate · hazelnut" },
    description: {
      ru: "Крем маскарпоне, шоколадно-фундучная начинка, половинка Ferrero Rocher сверху, шоколадная глазурь и хруст фундука.",
      uz: "Maskarpone kremi, shokolad-yong‘oq ichligi, ustida Ferrero Rocher yarmi, shokolad glazuri va qarsildoq yong‘oq.",
      en: "Mascarpone cream, chocolate-hazelnut filling, half a Ferrero Rocher on top, chocolate glaze and hazelnut crunch.",
    },
    layers: [
      { key: "top", tone: "#3E2214", label: { ru: "Глазурь и фундук", uz: "Glazur va yong‘oq", en: "Glaze & hazelnut" } },
      { key: "cream", tone: "#EEDCC3", label: { ru: "Маскарпоне", uz: "Maskarpone", en: "Mascarpone" } },
      { key: "inner", tone: "#6B4128", label: { ru: "Шоколад-фундук", uz: "Shokolad-yong‘oq", en: "Choc-hazelnut" } },
      SAVOIARDI,
    ],
  },
];

export type TiramisuSize = "s" | "m";
// TG 2026-04-28 and 2026-08-01
export const TIRAMISU_SIZES: Record<TiramisuSize, { price: number; persons: string }> = {
  s: { price: 80_000, persons: "1–2" },
  m: { price: 135_000, persons: "2–3" },
};

/* ------------------------------------------------------------------ */
/* Simple products (occasion cakes, seasonal)                         */
/* ------------------------------------------------------------------ */

export interface ProductVariant {
  key: string;
  price: number | null;
  label: L10n;
}

export interface Product {
  id: string;
  /** null = no photo published yet → typographic swatch card. */
  image: string | null;
  swatch: string;
  name: L10n;
  description: L10n;
  variants: ProductVariant[];
  occasions: OccasionId[];
  /** Product takes an inscription (the brand writes custom text on these). */
  inscription?: boolean;
}

const ONE: L10n = { ru: "1 шт", uz: "1 dona", en: "1 pc" };

export const PRODUCTS: Product[] = [
  {
    id: "ny-tiramisu",
    image: "/images/tiramisu/new-year-set.webp",
    swatch: "#8E1421",
    name: { ru: "Новогодний тирамису", uz: "Yangi yil tiramisusi", en: "New Year tiramisu" },
    description: {
      ru: "Сверху — картинка на тонком слое шоколада, который хрустит, как наши арт-десерты.",
      uz: "Ustida — yupqa shokolad qatlamidagi rasm, u bizning art-desertlarimiz kabi qarsillaydi.",
      en: "A picture on a thin chocolate layer on top that cracks like our art desserts.",
    },
    variants: [
      // IG 2026-11-23
      { key: "one", price: 150_000, label: ONE },
      {
        key: "set3",
        price: 450_000,
        label: { ru: "Набор из 3 в красной коробке", uz: "Qizil qutida 3 tadan to‘plam", en: "Set of 3 in a red box" },
      },
    ],
    occasions: ["new-year"],
  },
  {
    id: "honey-tree",
    image: "/images/cakes/honey-tree.webp",
    swatch: "#B24A2A",
    name: { ru: "Медовик «Ёлочка»", uz: "«Archa» asal torti", en: "Honey cake “Christmas tree”" },
    description: {
      ru: "Медовые коржи, воздушный чиз-крем, сочные ягоды внутри. Не приторный и очень сбалансированный.",
      uz: "Asalli qatlamlar, havodor chiz-krem, ichida shirali rezavorlar. O‘ta shirin emas, juda muvozanatli.",
      en: "Honey layers, airy cheese cream, juicy berries inside. Balanced, never cloying.",
    },
    variants: [{ key: "one", price: 450_000, label: ONE }], // TG 2025-12-23
    occasions: ["new-year"],
  },
  {
    id: "mousse-cake",
    image: "/images/cakes/mousse-group.webp",
    swatch: "#C41E3A",
    name: { ru: "Муссовый торт", uz: "Mussli tort", en: "Mousse cake" },
    description: {
      ru: "Велюровое покрытие, лёгкий мусс без лишней сладости. Фисташка-малина, Три шоколада или Сникерс.",
      uz: "Velyur qoplama, ortiqcha shirinliksiz yengil muss. Pista-malina, Uch shokolad yoki Snickers.",
      en: "Velvet-sprayed finish, light mousse without excess sugar. Pistachio-raspberry, Three chocolates or Snickers.",
    },
    variants: [
      // TG 2025-11-11 (regular price) and 2026-02-12
      { key: "pistachio-raspberry", price: 250_000, label: { ru: "Фисташка-малина", uz: "Pista-malina", en: "Pistachio-raspberry" } },
      { key: "three-chocolates", price: 250_000, label: { ru: "Три шоколада", uz: "Uch shokolad", en: "Three chocolates" } },
      { key: "snickers", price: 250_000, label: { ru: "Сникерс", uz: "Snickers", en: "Snickers" } },
    ],
    occasions: ["defenders", "valentine", "march-8", "birthday"],
    inscription: true,
  },
  {
    id: "celebration-cake",
    image: "/images/cakes/celebration.webp",
    swatch: "#5B2A1E",
    name: { ru: "Праздничный торт", uz: "Bayram torti", en: "Celebration cake" },
    description: {
      ru: "Шоколад, хрустящие орешки и вишнёвое конфи. Рассчитан на 8–10 человек.",
      uz: "Shokolad, qarsildoq yong‘oqlar va olcha konfisi. 8–10 kishiga mo‘ljallangan.",
      en: "Chocolate, crunchy nuts and cherry confit. Serves 8–10.",
    },
    variants: [{ key: "8-10", price: 450_000, label: { ru: "8–10 персон", uz: "8–10 kishi", en: "Serves 8–10" } }], // TG 2026-08-11
    occasions: ["birthday", "new-year"],
    inscription: true,
  },
  {
    id: "bento",
    image: "/images/cakes/bento-teacher.webp",
    swatch: "#E8B730",
    name: { ru: "Бенто-тортик с надписью", uz: "Yozuvli bento-tort", en: "Bento cake with inscription" },
    description: {
      ru: "Маленький, красивый и очень душевный подарок с вашей персональной надписью.",
      uz: "Shaxsiy yozuvingiz bilan kichkina, chiroyli va samimiy sovg‘a.",
      en: "A small, pretty and heartfelt gift with your own inscription.",
    },
    variants: [{ key: "one", price: 150_000, label: ONE }], // TG 2025-09-29
    occasions: ["teacher", "birthday"],
    inscription: true,
  },
  {
    id: "cup-cake",
    image: "/images/cakes/cup-cake.webp",
    swatch: "#D9CFC2",
    name: { ru: "Тортик-чашечка", uz: "Piyola-tort", en: "Teacup cake" },
    description: {
      ru: "Тортик в форме чашечки с вашей надписью и красивой упаковкой — готовый подарок.",
      uz: "Yozuvingiz bilan piyola shaklidagi tort va chiroyli qadoq — tayyor sovg‘a.",
      en: "A cake shaped like a teacup with your inscription, gift-wrapped and ready.",
    },
    variants: [{ key: "one", price: null, label: ONE }], // TODO price (TG 2026-09-29)
    occasions: ["teacher"],
    inscription: true,
  },
  {
    id: "flowerpot-cake",
    image: "/images/cakes/flowerpot.webp",
    swatch: "#F2B7B5",
    name: { ru: "Тортик-кашпо", uz: "Gultuvak-tort", en: "Flowerpot cake" },
    description: {
      ru: "Нежный тортик с живыми цветами сверху — коллекция к 8 Марта.",
      uz: "Ustida tirik gullar bilan nozik tort — 8-mart kolleksiyasi.",
      en: "A tender cake crowned with fresh flowers — the 8 March collection.",
    },
    variants: [{ key: "one", price: null, label: ONE }], // TODO price (TG 2026-03-04)
    occasions: ["march-8"],
  },
  {
    id: "heart-mousse",
    image: "/images/cakes/valentine.webp",
    swatch: "#C8102E",
    name: { ru: "Муссовые сердца", uz: "Mussli yuraklar", en: "Mousse hearts" },
    description: {
      ru: "Лёгкие, нежные, тающие во рту — для самых тёплых моментов вместе.",
      uz: "Yengil, nozik, og‘izda eriydi — birga o‘tadigan eng iliq daqiqalar uchun.",
      en: "Light, tender and melting — for the warmest moments together.",
    },
    variants: [{ key: "one", price: 250_000, label: ONE }], // TG 2026-02-12
    occasions: ["valentine"],
    inscription: true,
  },
  {
    id: "dates",
    image: "/images/cakes/dates.webp",
    swatch: "#5A3420",
    name: { ru: "Финики в бельгийском шоколаде", uz: "Belgiya shokoladidagi xurmo", en: "Dates in Belgian chocolate" },
    description: {
      ru: "Королевские финики, бельгийский шоколад и нежные начинки внутри — к столу на ифтар.",
      uz: "Qirollik xurmolari, Belgiya shokoladi va ichida nozik ichliklar — iftor dasturxoniga.",
      en: "Royal dates, Belgian chocolate and tender fillings — for the iftar table.",
    },
    variants: [{ key: "box", price: null, label: { ru: "Коробка", uz: "Quti", en: "Box" } }], // TODO price (TG 2026-02-19)
    occasions: ["ramadan"],
  },
  {
    id: "macarons-ny",
    image: null, // TODO: no macaron photo in public posts
    swatch: "#2F5D3A",
    name: { ru: "Новогодние макаронс", uz: "Yangi yil makaronlari", en: "New Year macarons" },
    description: {
      ru: "Мягкие, нежные, с идеальной начинкой — их берут к столу, в подарок и «ещё коробочку про запас».",
      uz: "Yumshoq, nozik, mukammal ichlikli — dasturxonga, sovg‘aga va «yana bir quti zaxiraga».",
      en: "Soft, tender, perfectly filled — for the table, as a gift and “one more box, just in case”.",
    },
    variants: [{ key: "box", price: 400_000, label: { ru: "Коробка", uz: "Quti", en: "Box" } }], // TG 2025-12-23; box size TODO
    occasions: ["new-year"],
  },
];

/* ------------------------------------------------------------------ */
/* Art desserts                                                        */
/* ------------------------------------------------------------------ */

export interface ArtDessert {
  id: "raspberry" | "mango" | "blueberry";
  swatch: string;
  ink: string;
  real: string;
  art: string;
  open: string;
  name: L10n;
  inside: L10n;
}

export const ART_DESSERTS: ArtDessert[] = [
  {
    id: "raspberry",
    swatch: "#C81E3C",
    ink: "#FFF0F2",
    real: "/images/art/raspberry-real.webp",
    art: "/images/art/raspberry-art.webp",
    open: "/images/art/raspberry-open.webp",
    name: { ru: "Малина", uz: "Malina", en: "Raspberry" },
    inside: {
      ru: "Мусс, малиновое конфи, оболочка из бельгийского шоколада",
      uz: "Muss, malina konfisi, Belgiya shokoladidan qobiq",
      en: "Mousse, raspberry confit, Belgian chocolate shell",
    },
  },
  {
    id: "mango",
    swatch: "#F0A019",
    ink: "#2A1700",
    real: "/images/art/mango-real.webp",
    art: "/images/art/mango-art.webp",
    open: "/images/art/mango-open.webp",
    name: { ru: "Манго", uz: "Mango", en: "Mango" },
    inside: {
      ru: "Мусс с манговым пюре, кусочки свежего манго, конфи из манго",
      uz: "Mango pyuresi qo‘shilgan muss, yangi mango bo‘laklari, mango konfisi",
      en: "Mango-purée mousse, fresh mango pieces, mango confit",
    },
  },
  {
    id: "blueberry",
    swatch: "#2C3A63",
    ink: "#EEF1FA",
    real: "/images/art/blueberry-real.webp",
    art: "/images/art/blueberry-art.webp",
    open: "/images/art/blueberry-open.webp",
    name: { ru: "Голубика", uz: "Ko‘k mevali", en: "Blueberry" },
    inside: {
      ru: "Мусс, конфи из голубики, оболочка из бельгийского шоколада",
      uz: "Muss, ko‘k meva konfisi, Belgiya shokoladidan qobiq",
      en: "Mousse, blueberry confit, Belgian chocolate shell",
    },
  },
];

/** Flavours listed in the TG stock post of 2026-09-21. */
export const ART_MORE_FLAVOURS: L10n<string[]> = {
  ru: ["Манго", "Фисташка", "Арахис", "Кофе", "Малина", "Клубника", "Банан"],
  uz: ["Mango", "Pista", "Yeryong‘oq", "Qahva", "Malina", "Qulupnay", "Banan"],
  en: ["Mango", "Pistachio", "Peanut", "Coffee", "Raspberry", "Strawberry", "Banana"],
};

export function findCookie(id: string) {
  return COOKIES.find((c) => c.id === id);
}
export function findTiramisu(id: string) {
  return TIRAMISU.find((t) => t.id === id);
}
export function findProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}
export function findArt(id: string) {
  return ART_DESSERTS.find((a) => a.id === id);
}
