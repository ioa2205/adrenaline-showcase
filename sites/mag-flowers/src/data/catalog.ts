export type SizeKey = "S" | "M" | "L";

export type EditionCategory =
  | "bestseller"
  | "deal"
  | "peonies"
  | "baskets"
  | "holiday"
  | "segment1500"
  | "limited";

export type EditionBadgeKey = "bestseller" | "deal" | "limited" | "seasonal";

export interface EditionSizeOption {
  key: SizeKey;
  price: number;
  originalPrice?: number;
  stemsRu: string;
  stemsUz: string;
  stemsEn: string;
}

export interface EditionCopy {
  name: string;
  subtitle: string;
  description: string;
  notes: string;
}

export interface EditionItem {
  id: string;
  categories: EditionCategory[];
  badge?: EditionBadgeKey;
  discountPct?: number;
  image: string;
  defaultSize: SizeKey;
  sizes: EditionSizeOption[];
  ru: EditionCopy;
  uz: EditionCopy;
  en: EditionCopy;
}

export interface ByRequestItem {
  id: string;
  ru: { name: string; caption: string };
  uz: { name: string; caption: string };
  en: { name: string; caption: string };
}

export const CATALOG: EditionItem[] = [
  {
    id: "winter-peonies",
    categories: ["bestseller", "peonies", "segment1500"],
    badge: "seasonal",
    image: "/images/mag-winter-peonies.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "S",
        price: 1375000,
        stemsRu: "15 зимних стеблей",
        stemsUz: "15 ta qishki gul",
        stemsEn: "15 winter stems",
      },
      {
        key: "M",
        price: 1485000,
        stemsRu: "21 пион и ранункулюс",
        stemsUz: "21 ta pion va ranunkulyus",
        stemsEn: "21 peonies & ranunculus",
      },
      {
        key: "L",
        price: 1855000,
        stemsRu: "29 коллекционных стеблей",
        stemsUz: "29 ta kolleksiya guli",
        stemsEn: "29 collector stems",
      },
    ],
    ru: {
      name: "Зимние пионы и ранункулюсы",
      subtitle: "Декабрьская серия · нежная пастель в органзе",
      description:
        "В M·A·G Flowers даже зима цветёт по-особенному: отборные импортные пионы, бархатные ранункулюсы и невесомая вуаль из белой органзы. Создано для самого красивого «да».",
      notes: "Пионы, ранункулюсы, вуаль из органзы, лента M·A·G",
    },
    uz: {
      name: "Qishki pionlar va ranunkulyuslar",
      subtitle: "Dekabr seriyasi · mayin pastel va organza",
      description:
        "M·A·G Flowers salonida qish ham o‘zgacha gullaydi: saralangan golland pionlari, ranunkulyuslar va yengil oq organza pardasi. Eng chiroyli «ha» javobi uchun.",
      notes: "Pionlar, ranunkulyus, oq organza, M·A·G lentasi",
    },
    en: {
      name: "Winter Peonies & Ranunculus",
      subtitle: "December series · airy pastel wrap in sheer organza",
      description:
        "Imported winter peonies paired with creamy multi-petal ranunculus in translucent white organza. Crafted for unforgettable proposals and wintry milestones.",
      notes: "Peonies, ranunculus, sheer organza, M·A·G satin ribbon",
    },
  },
  {
    id: "pink-dream",
    categories: ["bestseller"],
    badge: "bestseller",
    image: "/images/mag-pink-dream.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "M",
        price: 955000,
        stemsRu: "Фирменная сборка M·A·G",
        stemsUz: "Firma yig‘imi M·A·G",
        stemsEn: "Signature boutique stem count",
      },
    ],
    ru: {
      name: "«Розовая мечта»",
      subtitle: "Культовый пудровый букет · прозрачная цена",
      description:
        "Лёгкий и деликатный комплимент в палитре сахарной ваты: пионовидные розы, душастый горошек и фирменный бант M·A·G.",
      notes: "Пионовидные розы, эустома, вуаль и лента M·A·G",
    },
    uz: {
      name: "«Pushti orzu»",
      subtitle: "Mashhur mayin pudra guldasta · aniq narx",
      description:
        "Mayin pudra va krem tusdagi atirgullar hamda nozik shirin no‘xat gullaridan iborat M·A·G klassik kompozitsiyasi.",
      notes: "Pionli atirgul, eustoma, organza va M·A·G lentasi",
    },
    en: {
      name: "Pink Dream",
      subtitle: "Signature blush bouquet · transparent pricing",
      description:
        "A delicate pastel statement of blush garden roses and sweet peas finished in billowing white tulle and blush M·A·G satin ribbon.",
      notes: "Blush garden roses, sweet pea, organza wrap",
    },
  },
  {
    id: "dutch-hydrangea",
    categories: ["deal", "bestseller"],
    badge: "deal",
    discountPct: 50,
    image: "/images/mag-dutch-hydrangea.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "M",
        price: 500000,
        originalPrice: 1000000,
        stemsRu: "Голландский сезонный микс",
        stemsUz: "Gollandiya mavsumiy miksi",
        stemsEn: "Dutch seasonal bouquet mix",
      },
    ],
    ru: {
      name: "Голландская гортензия в миксе",
      subtitle: "Скидка дня −50% · объёмные облачные соцветия",
      description:
        "Воздушные соцветия небесной и белой голландской гортензии с кустовыми розами и эвкалиптом по специальной цене дня.",
      notes: "Голландская гортензия, кустовые розы, эвкалипт",
    },
    uz: {
      name: "Gollandiya gortenziyasi miksi",
      subtitle: "Kun chegirmasi −50% · havodor moviy guldasta",
      description:
        "Moviy va oq golland gortenziyalari, krem buta atirgullari va evkalipt uyg‘unligi maxsus kun chegirmasi bilan.",
      notes: "Golland gortenziyasi, buta atirguli, evkalipt",
    },
    en: {
      name: "Dutch Hydrangea Mix",
      subtitle: "Daily Deal −50% · cloud-like blue & ivory domes",
      description:
        "Voluminous delft-blue and snow-white Dutch hydrangeas arranged with spray roses and silver eucalyptus at our verified daily-drop tariff.",
      notes: "Dutch hydrangea, spray roses, silver eucalyptus",
    },
  },
  {
    id: "dutch-hatbox",
    categories: ["bestseller"],
    badge: "bestseller",
    image: "/images/mag-dutch-collection.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "M",
        price: 995000,
        stemsRu: "Белая шляпная коробка M·A·G",
        stemsUz: "Oq M·A·G shlyapa qutisi",
        stemsEn: "Porcelain M·A·G hatbox · Classic",
      },
      {
        key: "L",
        price: 1330000,
        stemsRu: "Увеличенный объём коробки M·A·G",
        stemsUz: "Kattalashtirilgan M·A·G qutisi",
        stemsEn: "Porcelain M·A·G hatbox · Grand",
      },
    ],
    ru: {
      name: "Коллекция голландских цветов",
      subtitle: "Фирменная шляпная коробка M·A·G · подарочный комплект",
      description:
        "Белоснежный цилиндр с логотипом M·A·G, отборные голландские сорта и включённый подарочный комплект с открыткой и порошком для ухода.",
      notes: "Садовые розы, ранункулюсы, коробка M·A·G, уходовый комплект",
    },
    uz: {
      name: "Gollandiya gullari kolleksiyasi",
      subtitle: "Firma M·A·G shlyapa qutisi · sovg‘a to‘plami ichida",
      description:
        "M·A·G nishonli oq shlyapa qutisi, sara golland navlari hamda ochilma tabriknoma va gul parvarishi kukuni bilan birga.",
      notes: "Bog‘ atirgullari, ranunkulyus, M·A·G qutisi",
    },
    en: {
      name: "Dutch Hatbox Collection",
      subtitle: "Porcelain M·A·G cylinder · full gift kit included",
      description:
        "Our emblematic porcelain-white cylindrical hatbox packed with fresh Dutch stems, satin ribbon, gift note, and floral care sachet.",
      notes: "Garden roses, ranunculus, bespoke hatbox & care kit",
    },
  },
  {
    id: "orchid-basket",
    categories: ["baskets", "deal", "limited"],
    badge: "deal",
    discountPct: 50,
    image: "/images/mag-orchid-basket.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "M",
        price: 1250000,
        originalPrice: 2500000,
        stemsRu: "Спеццена дня −50% · каскад орхидей",
        stemsUz: "Kun chegirmasi −50% · orxideya kaskadi",
        stemsEn: "Daily Deal −50% · cascade basket",
      },
      {
        key: "L",
        price: 2500000,
        stemsRu: "Полная коллекционная корзина",
        stemsUz: "To‘liq kolleksiya savati",
        stemsEn: "Full signature orchid basket",
      },
    ],
    ru: {
      name: "Нежная корзина с голландскими орхидеями",
      subtitle: "Серия «Корзина» · каскадные фаленопсисы",
      description:
        "Торжественная плетёная корзина с ниспадающими ветвями белых и пудровых голландских орхидей фаленопсис и кремовой гортензией.",
      notes: "Орхидеи фаленопсис, гортензия, эвкалипт, плетёная корзина",
    },
    uz: {
      name: "Gollandiya orxideyalari solingan savat",
      subtitle: "«Savat» seriyasi · nafis kaskadli falenopsislar",
      description:
        "Oq va mayin pushti golland orxideyalari hamda krem gortenziyalardan yig‘ilgan hashamatli to‘qima savat.",
      notes: "Falenopsis orxideyalari, gortenziya, to‘qima savat",
    },
    en: {
      name: "Dutch Orchid Woven Basket",
      subtitle: "Architectural basket · cascading phalaenopsis stems",
      description:
        "An heirloom-grade woven basket overflowing with cascading white and blush-flecked Dutch phalaenopsis orchids and hydrangeas.",
      notes: "Phalaenopsis orchids, ivory hydrangeas, woven basket",
    },
  },
  {
    id: "newyear-couture",
    categories: ["holiday", "segment1500", "limited"],
    badge: "limited",
    image: "/images/mag-newyear-edition.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "S",
        price: 1850000,
        stemsRu: "Размер S · нобилис и зимний декор",
        stemsUz: "S o‘lcham · Nobilis archa va qishki bezak",
        stemsEn: "Size S · Nobilis fir & winter accents",
      },
      {
        key: "M",
        price: 2450000,
        stemsRu: "Размер M · с белыми розами и илексом",
        stemsUz: "M o‘lcham · oq atirgul va ileks bilan",
        stemsEn: "Size M · white garden roses & ilex berries",
      },
      {
        key: "L",
        price: 2950000,
        stemsRu: "Размер L · торжественный гранд-объём",
        stemsUz: "L o‘lcham · tantanali katta hajm",
        stemsEn: "Size L · grand architectural centerpiece",
      },
    ],
    ru: {
      name: "Новогодняя композиция M·A·G",
      subtitle: "Фирменные размеры S / M / L · нобилис и зима",
      description:
        "Ароматный голубой нобилис, белоснежные садовые розы, шишки, зимние ягоды илекса и делфт-голубые акценты в белом цилиндре M·A·G.",
      notes: "Нобилис, белые розы, ягоды илекса, зимний декор",
    },
    uz: {
      name: "Yangi yil M·A·G kompozitsiyasi",
      subtitle: "Aniq o‘lchamlar S / M / L · Nobilis archasi",
      description:
        "Xushbo‘y golland Nobilis archasi, oq atirgullar, qishki ileks rezavorlari va moviy bezaklar oq M·A·G shlyapa qutisida.",
      notes: "Nobilis archasi, oq atirgul, ileks rezavorlari",
    },
    en: {
      name: "New Year Couture Box",
      subtitle: "Verified S / M / L editions · Nobilis fir & winter ilex",
      description:
        "Sculptural winter edition pairing fragrant Nobilis evergreens, snow-white roses, frosted pine cones, and ruby ilex berries in a porcelain cylinder.",
      notes: "Nobilis fir, snow roses, ilex berries, winter ribbons",
    },
  },
  {
    id: "first-sight",
    categories: ["deal", "segment1500", "bestseller"],
    badge: "deal",
    discountPct: 15,
    image: "/images/mag-first-sight.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "M",
        price: 1925000,
        originalPrice: 2265000,
        stemsRu: "Роскошная салонная сборка M·A·G",
        stemsUz: "Hashamatli M·A·G salon yig‘imi",
        stemsEn: "Signature romantic atelier edition",
      },
    ],
    ru: {
      name: "«Магия первого взгляда»",
      subtitle: "Скидка дня −15% · романтичная классика салона",
      description:
        "Пышные розы розового и кремового оттенков в многослойной воздушной органзе с атласной лентой. Эффект безоговорочного восхищения.",
      notes: "Премиальные розы, вуаль из органзы, открытка",
    },
    uz: {
      name: "«Ilk nigoh sehri»",
      subtitle: "Kun chegirmasi −15% · romantik klassika",
      description:
        "Ko‘p qatlamli havo organzasi va atlas lenta bilan bezatilgan pushti hamda krem atirgullardan iborat unutilmas guldasta.",
      notes: "Premium atirgullar, organza pardasi, tabriknoma",
    },
    en: {
      name: "Love at First Sight",
      subtitle: "Daily Deal −15% · layered garden roses",
      description:
        "Our named romantic statement of blush and cream English garden roses wrapped in billowing sheer organza tulle.",
      notes: "English garden roses, layered organza, gift note",
    },
  },
  {
    id: "ranunculus-salon",
    categories: ["peonies", "segment1500"],
    badge: "bestseller",
    image: "/images/mag-hero-peonies.jpg",
    defaultSize: "M",
    sizes: [
      {
        key: "S",
        price: 1790000,
        stemsRu: "Сегмент 1.5–2.0M · базовая",
        stemsUz: "1.5–2.0M toifasi · asosiy",
        stemsEn: "1.5–2.0M tier · Intimate",
      },
      {
        key: "M",
        price: 1900000,
        stemsRu: "Сегмент 1.5–2.0M · средняя",
        stemsUz: "1.5–2.0M toifasi · o‘rtacha",
        stemsEn: "1.5–2.0M tier · Signature",
      },
      {
        key: "L",
        price: 1975000,
        stemsRu: "Сегмент 1.5–2.0M · объёмная",
        stemsUz: "1.5–2.0M toifasi · katta",
        stemsEn: "1.5–2.0M tier · Grand",
      },
    ],
    ru: {
      name: "Салонный сет «Ранункулюсы & Пионы»",
      subtitle: "Из подборки Instagram «1.500–2.000» и «Ранункулюсы»",
      description:
        "Коллекционная подборка любимого ценового сегмента наших гостей: бело-кремовые ранункулюсы и пионы в фирменной коробке M·A·G.",
      notes: "Ранункулюсы, пионы, шляпная коробка M·A·G",
    },
    uz: {
      name: "«Ranunkulyus & Pion» to‘plami",
      subtitle: "Instagram «1.500–2.000» va «Ranunkulyuslar» turkumi",
      description:
        "Mehmonlarimizning sevimli 1.5–2.0M toifasidagi krem ranunkulyuslar va mayin pionlardan iborat firma qutisi.",
      notes: "Ranunkulyus, pionlar, M·A·G shlyapa qutisi",
    },
    en: {
      name: "Ranunculus & Peony Atelier",
      subtitle: "Matches our Instagram 1.500–2.000 highlight",
      description:
        "Our most-requested mid-couture format combining layered buttercream ranunculus with blush peonies inside the white M·A·G hatbox.",
      notes: "Ranunculus, blush peonies, M·A·G hatbox",
    },
  },
  {
    id: "scarlet-101",
    categories: ["bestseller", "limited"],
    badge: "bestseller",
    image: "/images/mag-101-scarlet.jpg",
    defaultSize: "L",
    sizes: [
      {
        key: "L",
        price: 2550000,
        stemsRu: "Ровно 101 отборная алая роза",
        stemsUz: "Aniq 101 dona sara qizil atirgul",
        stemsEn: "101 velvet scarlet roses",
      },
    ],
    ru: {
      name: "101 алая роза M·A·G",
      subtitle: "Абсолютный гранд-жест · бархатные бутоны",
      description:
        "Безупречный архитектурный купол из 101 алой розы на высоком стебле в чистой белой органзе. Классика признания с прозрачной стоимостью.",
      notes: "101 алая роза, белая органза, лента и уходовый комплект",
    },
    uz: {
      name: "101 dona qizil atirgul M·A·G",
      subtitle: "Mutlaq tantanali ishora · baxmal g‘unchalar",
      description:
        "Oq organza ichida mukammal gumbaz shaklida yig‘ilgan 101 ta uzun bandli sara qizil atirgul. Aniq narxdagi klassik sevgi izhori.",
      notes: "101 qizil atirgul, oq organza, parvarish to‘plami",
    },
    en: {
      name: "101 Scarlet Roses",
      subtitle: "Monumental dome · velvety long-stem blooms",
      description:
        "One hundred and one freshly cut crimson long-stem roses hand-built into a balanced architectural dome wrapped in sheer white organza.",
      notes: "101 crimson roses, crisp organza, M·A·G gift kit",
    },
  },
  {
    id: "dopamine-mag",
    categories: ["limited"],
    badge: "limited",
    image: "/images/mag-dopamine-couture.jpg",
    defaultSize: "L",
    sizes: [
      {
        key: "M",
        price: 3015000,
        stemsRu: "Эксклюзивная серия редких сортов",
        stemsUz: "Noyob navlar eksklyuziv turkumi",
        stemsEn: "Rare Dutch varieties · Couture",
      },
      {
        key: "L",
        price: 4895000,
        stemsRu: "Флагманский объем в стиле Mag",
        stemsUz: "Mag uslubidagi flagman katta hajm",
        stemsEn: "Flagship Mag runway volume",
      },
    ],
    ru: {
      name: "«Объёмный дофаминовый букет в стиле Mag»",
      subtitle: "Limited Edition · флагманская кутюрная композиция",
      description:
        "Незабываемые эмоции начинаются с M·A·G: редкие пионы цвета фуксии, королевский голубой дельфиниум, кремовые садовые розы и белые орхидеи в невесомой органзе.",
      notes: "Пионы, дельфиниум, орхидеи фаленопсис, садовые розы",
    },
    uz: {
      name: "«Mag uslubidagi hajmli dofamin guldasta»",
      subtitle: "Limited Edition · eng hashamatli kutyur kompozitsiya",
      description:
        "Unutilmas tuyg‘ular M·A·G bilan boshlanadi: fuksiya pionlar, moviy delfinium, krem atirgullar va oq orxideyalar yengil organza ichida.",
      notes: "Pionlar, moviy delfinium, oq orxideya, bog‘ atirgullari",
    },
    en: {
      name: "The Mag Dopamine Couture",
      subtitle: "Limited Edition · flagship high-fashion silhouette",
      description:
        "Our dramatic runway showstopper pairing hot-peony magenta and blush blooms with French blue delphinium, cream garden roses, and cascading orchids.",
      notes: "Magenta peonies, blue delphinium, orchids, garden roses",
    },
  },
];

export const BY_REQUEST_EDITIONS: ByRequestItem[] = [
  {
    id: "banquets",
    ru: {
      name: "Банкетки и оформление столов",
      caption: "Индивидуальный просчёт под длину и стиль зала",
    },
    uz: {
      name: "Banket bezaklari va stol kompozitsiyalari",
      caption: "Zal uslubi va stol uzunligiga qarab hisoblanadi",
    },
    en: {
      name: "Banquet Table Floristry",
      caption: "Bespoke floral runners priced by table count & season",
    },
  },
  {
    id: "ilex-winter",
    ru: {
      name: "Композиции с зимним илексом",
      caption: "Свежая поставка ягод и хвои · уточнить цену дня в Telegram",
    },
    uz: {
      name: "Qishki ileksli kompozitsiyalar",
      caption: "Yangi mavsumiy yetkazma · kunlik narxni Telegramda bilib oling",
    },
    en: {
      name: "Winter Ilex Arrangements",
      caption: "Seasonal red berry stems · confirm daily quote via Telegram",
    },
  },
  {
    id: "white-tulips-101",
    ru: {
      name: "101 белый голландский тюльпан",
      caption: "Сезонный предзаказ · актуальная стоимость по запросу",
    },
    uz: {
      name: "101 dona oq Gollandiya lolasi",
      caption: "Mavsumiy oldindan buyurtma · dolzarb narx so‘rov bo‘yicha",
    },
    en: {
      name: "101 White Dutch Tulips",
      caption: "Seasonal flight arrival · request today’s salon quote",
    },
  },
];

export type GuideRecipient = "love" | "mother" | "colleague" | "self";
export type GuideOccasion = "birthday" | "proposal" | "newyear" | "justbecause";

/** Curatorial pairing used by the Gift Guide (editorial suggestion, not a product fact). */
export const GUIDE_TAGS: Record<
  string,
  { recipients: GuideRecipient[]; occasions: GuideOccasion[] }
> = {
  "winter-peonies": { recipients: ["love", "mother"], occasions: ["proposal", "birthday"] },
  "pink-dream": { recipients: ["love", "mother", "self"], occasions: ["birthday", "justbecause"] },
  "dutch-hydrangea": { recipients: ["mother", "colleague", "self"], occasions: ["justbecause", "birthday"] },
  "dutch-hatbox": { recipients: ["mother", "colleague"], occasions: ["birthday", "justbecause"] },
  "orchid-basket": { recipients: ["mother", "colleague"], occasions: ["birthday", "newyear"] },
  "newyear-couture": { recipients: ["colleague", "mother", "self"], occasions: ["newyear"] },
  "first-sight": { recipients: ["love"], occasions: ["proposal", "birthday"] },
  "ranunculus-salon": { recipients: ["love", "mother", "self"], occasions: ["birthday", "justbecause"] },
  "scarlet-101": { recipients: ["love"], occasions: ["proposal", "birthday"] },
  "dopamine-mag": { recipients: ["love", "self"], occasions: ["proposal", "birthday", "newyear"] },
};

/** The four editions told as double-page "cover stories" in this issue. */
export const COVER_STORY_IDS = [
  "dopamine-mag",
  "newyear-couture",
  "orchid-basket",
  "scarlet-101",
] as const;

/** Cover edition of this issue. */
export const COVER_EDITION_ID = "winter-peonies";
