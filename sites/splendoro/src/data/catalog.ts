export type Language = "ru" | "uz" | "en";
export type DessertCategory = "signature" | "gelato" | "atelier";
export type TinSize = "grand" | "petite";
export type TemperatureTier = "chilled" | "frozen";
export type BadgeKey = "flagship" | "bestseller" | "favorite" | "cold" | "limited";

export interface LocalizedFlavorCopy {
  name: string;
  subtitle: string;
  description: string;
  layers: string[];
  pairingNote: string;
}

export interface DessertItem {
  id: string;
  slug: string;
  category: DessertCategory;
  image: string;
  moodBg: string;
  featured?: boolean;
  badgeKey?: BadgeKey;
  temperature: TemperatureTier;
  availableSizes: TinSize[];
  confirmAvailability?: boolean;
  prices: {
    grand: number;
    petite?: number;
  };
  profile: {
    intensity: number; // 1-5
    sweetness: number; // 1-5
    richness: number; // 1-5
  };
  copy: Record<Language, LocalizedFlavorCopy>;
}

export const CATALOG: DessertItem[] = [
  {
    id: "paris-dark",
    slug: "paris-dark",
    category: "signature",
    image: "/images/paris-dark.jpg",
    moodBg: "#261712",
    featured: true,
    badgeKey: "flagship",
    temperature: "chilled",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 5, sweetness: 3, richness: 5 },
    copy: {
      ru: {
        name: "Paris Dark",
        subtitle: "Бестселлер №1 · Шоколадный брауни и карамельный пекан",
        description:
          "Глубокий многослойный десерт для истинных ценителей тёмного шоколада — бархатный ганаш, влажный брауни, хрустящий карамелизованный пекан и тончайшая стружка бельгийского какао.",
        layers: [
          "Мусс из тёмного бельгийского шоколада",
          "Насыщенный влажный брауни",
          "Карамелизованный орех пекан",
          "Глянцевая шоколадная стружка",
        ],
        pairingNote: "Идеально раскрывается с чёрным эспрессо или выдержанным чаем.",
      },
      uz: {
        name: "Paris Dark",
        subtitle: "№1 Bestseller · Shokoladli brauni va karamelli pekan",
        description:
          "Haqiqiy qora shokolad ixlosmandlari uchun chuqur ko'p qatlamli desert — baxmal ganash, nam brauni, qarsildoq pekan yong'og'i va Belgiya shokoladi qirindisi.",
        layers: [
          "Belgiya qora shokoladli muss",
          "Nam shokoladli brauni qatlami",
          "Karamellangan pekan yong'og'i",
          "Yaltiroq shokolad qirindisi",
        ],
        pairingNote: "Achchiq espresso yoki klassik qora choy bilan mukammal uyg'unlashadi.",
      },
      en: {
        name: "Paris Dark",
        subtitle: "#1 Bestseller · Belgian Dark Chocolate, Brownie & Pecan",
        description:
          "Our undisputed signature creation for dark chocolate purists — velvety Belgian ganache layered over fudgy brownie, roasted caramelized pecans, and delicate chocolate curls.",
        layers: [
          "Belgian dark chocolate ganache",
          "Rich fudgy chocolate brownie",
          "Caramelized whole pecans",
          "Hand-shaved dark chocolate curls",
        ],
        pairingNote: "Best savored alongside double espresso or single-origin black tea.",
      },
    },
  },
  {
    id: "dubai-sunrise",
    slug: "dubai-sunrise",
    category: "signature",
    image: "/images/dubai-sunrise.jpg",
    moodBg: "#263120",
    featured: true,
    badgeKey: "bestseller",
    temperature: "chilled",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 4, sweetness: 3, richness: 4 },
    copy: {
      ru: {
        name: "Dubai Sunrise",
        subtitle: "Хит коллекции · Сицилийская фисташка и малиновый кули",
        description:
          "Контраст нежнейшего крема из жареной фисташки и яркого ягодного конфи из свежей малины. Сбалансированная кислинка ягоды подчёркивает благородную ореховую глубину.",
        layers: [
          "Шёлковый фисташковый крем",
          "Рубиновый малиновый кули с кислинкой",
          "Нежный ореховый бисквит",
          "Крупная дроблёная фисташка и сублимированная малина",
        ],
        pairingNote: "Освежающий баланс для праздничного стола и изысканных встреч.",
      },
      uz: {
        name: "Dubai Sunrise",
        subtitle: "Kolleksiya xiti · Sitsiliya pistasi va malinali kuli",
        description:
          "Mayin qovurilgan pista kremi hamda yorqin yangi malina konfitining mukammal muvozanati. Meva nordonligi yong'oqning nafis ta'mini yanada ochadi.",
        layers: [
          "Ipakdek pista kremi",
          "Yoqut rangli malinali kuli",
          "Mayin yong'oqli biskvit",
          "Maydalangan pista va quritilgan malina",
        ],
        pairingNote: "Bayram dasturxoni va iliq uchrashuvlar uchun nafis tanlov.",
      },
      en: {
        name: "Dubai Sunrise",
        subtitle: "Collection Hit · Sicilian Pistachio Cream & Raspberry Coulis",
        description:
          "A vibrant dialogue between velvety roasted Sicilian pistachio cream and jewel-toned raspberry coulis, crowned with crushed pistachios and freeze-dried berries.",
        layers: [
          "Velvety Sicilian pistachio cream",
          "Ruby raspberry confit swirl",
          "Tender nut sponge base",
          "Crushed pistachios & freeze-dried raspberries",
        ],
        pairingNote: "Crisp berry acidity balances the rich roasted nut profile.",
      },
    },
  },
  {
    id: "cafe-lyon",
    slug: "cafe-lyon",
    category: "signature",
    image: "/images/cafe-lyon.jpg",
    moodBg: "#2E1E14",
    badgeKey: "favorite",
    temperature: "chilled",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 4, sweetness: 2, richness: 4 },
    copy: {
      ru: {
        name: "Café Lyon",
        subtitle: "Выбор постоянных гостей · Кофейный крем и какао",
        description:
          "Утончённый парижский десерт, который стабильно опережает ожидания по повторным заказам: невесомый кофейный крем на маскарпоне, пропитка эспрессо и дымка тёмного какао.",
        layers: [
          "Воздушный кофейный крем на маскарпоне",
          "Бисквит с пропиткой свежесваренного эспрессо",
          "Деликатное напыление какао и сусальное золото",
        ],
        pairingNote: "Сдержанная сладость и благородная горчинка свежего кофе.",
      },
      uz: {
        name: "Café Lyon",
        subtitle: "Doimiy mijozlar tanlovi · Qahvali krem va kakao",
        description:
          "Takroriy buyurtmalarda yetakchilik qiluvchi fransuzcha desert: maskarpone asosidagi yengil qahva kremi, yangi espresso shimdirilgan biskvit va nozik kakao.",
        layers: [
          "Maskarpone asosidagi havorang qahva kremi",
          "Espresso shimdirilgan mayin biskvit",
          "To'q kakao qatlami va iste'mol oltini",
        ],
        pairingNote: "Me'yoridagi shirinlik va qahvaning nozik achchiqligi.",
      },
      en: {
        name: "Café Lyon",
        subtitle: "Patron Favorite · Velvety Espresso Mascarpone Cream",
        description:
          "An understated Parisian classic beloved by returning patrons — airy espresso mascarpone ribbons layered with coffee-soaked sponge, fine dark cocoa, and gold leaf.",
        layers: [
          "Whipped espresso mascarpone cream",
          "Fresh espresso-infused sponge",
          "Fine cocoa dusting & edible gold leaf",
        ],
        pairingNote: "Refined sweetness crafted for coffee connoisseurs.",
      },
    },
  },
  {
    id: "lemoran",
    slug: "lemoran",
    category: "signature",
    image: "/images/lemoran.jpg",
    moodBg: "#362C17",
    temperature: "chilled",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 3, sweetness: 3, richness: 3 },
    copy: {
      ru: {
        name: "Lemoran",
        subtitle: "Авторский цитрус · Лимонный бисквит и белый шоколад",
        description:
          "Тот самый вкус, который довёл рецептуру до совершенства в дебатах основателей: нежный лимонный бисквит, шёлковый ганаш на белом шоколаде и солнечный лимонный курд.",
        layers: [
          "Шёлковый крем из белого шоколада",
          "Ароматный лимонный бисквит",
          "Глянцевый цитрусовый курд и тонкая цедра",
        ],
        pairingNote: "Светлый, освежающий вкус для тех, кто предпочитает лёгкость.",
      },
      uz: {
        name: "Lemoran",
        subtitle: "Mualliflik sitrusi · Limonli biskvit va oq shokolad",
        description:
          "Asoschilar bahsida mukammallikka yetkazilgan desert: mayin limonli biskvit, oq shokoladli ipakdek ganash hamda quyoshli limon kurdi.",
        layers: [
          "Oq shokoladli ipak krem",
          "Xushbo'y limonli biskvit",
          "Yaltiroq limon kurdi va nozik po'stloq",
        ],
        pairingNote: "Yengil va tetiklantiruvchi ta'mlarni yoqtiruvchilar uchun.",
      },
      en: {
        name: "Lemoran",
        subtitle: "Citrus Signature · Lemon Biscuit & Silky White Chocolate",
        description:
          "Perfected through passionate tasting debates by our founders: tender lemon sponge harmonized with silky white chocolate ganache, bright lemon curd, and candied zest.",
        layers: [
          "Velvety white chocolate cream",
          "Fragrant lemon sponge",
          "Luminous lemon curd & candied citrus zest",
        ],
        pairingNote: "Bright, sun-lit balance for palates favoring delicacy over weight.",
      },
    },
  },
  {
    id: "rose",
    slug: "rose",
    category: "signature",
    image: "/images/rose.jpg",
    moodBg: "#361C22",
    temperature: "chilled",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 2, sweetness: 3, richness: 3 },
    copy: {
      ru: {
        name: "Rose",
        subtitle: "Нежная классика · Клубничное компоте и сливочный крем",
        description:
          "Созданный как весеннее признание и оставшийся в постоянной коллекции: бархатный сливочный крем, ягодное компоте из спелой клубники и невесомые лепестки.",
        layers: [
          "Нежный сливочно-ванильный крем",
          "Ароматное компоте из спелой клубники",
          "Ягодная прослойка и деликатный цветочный акцент",
        ],
        pairingNote: "Романтичный подарок для особых дат, свиданий и семейных праздников.",
      },
      uz: {
        name: "Rose",
        subtitle: "Nafis klassika · Qulupnayli kompote va qaymoqli krem",
        description:
          "Bahorgi maxsus nashr sifatida yaratilib, doimiy kolleksiyadan o'rin olgan desert: mayin vanil kremi va pishgan qulupnay kompotining uyg'unligi.",
        layers: [
          "Mayin qaymoq-vanil kremi",
          "Pishgan qulupnaydan tayyorlangan kompote",
          "Yangi meva qatlami va nozik gul bezagi",
        ],
        pairingNote: "Alohida sanalar va samimiy sovg'alar uchun romantik tanlov.",
      },
      en: {
        name: "Rose",
        subtitle: "Delicate Classic · Strawberry Compote & Velvet Cream",
        description:
          "Born as a spring limited edition and elevated into our permanent repertoire: cloud-light vanilla cream layered with ruby strawberry compote and delicate floral poise.",
        layers: [
          "Airy mascarpone & vanilla cream",
          "Slow-simmered ruby strawberry compote",
          "Fresh berry finish & subtle rose accent",
        ],
        pairingNote: "An effortless romantic gesture for celebrations and intimate dinners.",
      },
    },
  },
  {
    id: "dubai-gold",
    slug: "dubai-gold",
    category: "gelato",
    image: "/images/lartisan-gelato.jpg",
    moodBg: "#202A1D",
    badgeKey: "cold",
    temperature: "frozen",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 4, sweetness: 3, richness: 5 },
    copy: {
      ru: {
        name: "Dubai Gold",
        subtitle: "Коллаборация L'Artisan × Splendoro · Холодное джелато",
        description:
          "Совместный проект с мастерской авторского мороженого L'Artisan: плотное ремесленное джелато с золотой фисташкой, хрустящими акцентами и благородным послевкусием.",
        layers: [
          "Авторское фисташковое джелато L'Artisan",
          "Золотистая орехово-хрустящая прослойка",
          "Хранится в морозильной камере (-18°C)",
        ],
        pairingNote: "Перед подачей оставьте баночку на 5–7 минут для идеальной текстуры.",
      },
      uz: {
        name: "Dubai Gold",
        subtitle: "L'Artisan × Splendoro hamkorligi · Muzqaymoq-jelato",
        description:
          "L'Artisan mualliflik muzqaymoq ustaxonasi bilan hamkorlikda yaratilgan mahsulot: boy pista ta'mli hunarmand jelatosi va qarsildoq oltin qatlamlar.",
        layers: [
          "L'Artisan mualliflik pista jelatosi",
          "Qarsildoq yong'oqli oltin qatlam",
          "Muzlatgichda (-18°C) saqlanadi",
        ],
        pairingNote: "Tortishdan 5–7 daqiqa oldin xona haroratida qoldiring.",
      },
      en: {
        name: "Dubai Gold",
        subtitle: "L'Artisan × Splendoro · Artisanal Cold Gelato Edition",
        description:
          "Crafted alongside Laziz Gulyamov's L'Artisan gelato studio: dense pistachio artisanal gelato ribboned with crisp gilded nut textures, delivered in insulated cold chain.",
        layers: [
          "L'Artisan signature roasted pistachio gelato",
          "Crisp golden praline crunch ribbons",
          "Kept frozen at -18°C",
        ],
        pairingNote: "Allow 5–7 minutes at room temperature before spooning.",
      },
    },
  },
  {
    id: "toffee-nuts",
    slug: "toffee-nuts",
    category: "gelato",
    image: "/images/toffee-nuts.jpg",
    moodBg: "#312015",
    badgeKey: "cold",
    temperature: "frozen",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 4, sweetness: 4, richness: 5 },
    copy: {
      ru: {
        name: "Toffee Nuts",
        subtitle: "Коллаборация L'Artisan × Splendoro · Тоффи и жареный орех",
        description:
          "Сливочное авторское джелато с карамельным тоффи, тягучей солёной карамелью и благородной россыпью обжаренных орехов.",
        layers: [
          "Сливочное джелато с карамельным тоффи",
          "Обжаренные орехи в янтарной глазури",
          "Хранится в морозильной камере (-18°C)",
        ],
        pairingNote: "Роскошная текстура согревающей карамели в ледяном исполнении.",
      },
      uz: {
        name: "Toffee Nuts",
        subtitle: "L'Artisan × Splendoro hamkorligi · Toffi va qovurilgan yong'oq",
        description:
          "Karamelli toffi, sho'r karamel lentasi hamda qovurilgan yong'oqlar bilan boyitilgan mayin hunarmand jelatosi.",
        layers: [
          "Karamelli toffi jelatosi",
          "Qahrabo glazuridagi qovurilgan yong'oqlar",
          "Muzlatgichda (-18°C) saqlanadi",
        ],
        pairingNote: "Issiq karamel ta'mi va muzdek ipak tuzilmaning uyg'unligi.",
      },
      en: {
        name: "Toffee Nuts",
        subtitle: "L'Artisan × Splendoro · Salted Toffee & Roasted Nut Gelato",
        description:
          "Rich caramelized toffee gelato intertwined with amber salted caramel and generous clusters of toasted gourmet nuts.",
        layers: [
          "L'Artisan caramelized toffee gelato",
          "Amber-glazed toasted nut clusters",
          "Kept frozen at -18°C",
        ],
        pairingNote: "Warm buttery caramel depth served ice-cold.",
      },
    },
  },
  {
    id: "four-noir",
    slug: "four-noir",
    category: "gelato",
    image: "/images/four-noir.jpg",
    moodBg: "#1B1514",
    badgeKey: "cold",
    temperature: "frozen",
    availableSizes: ["grand", "petite"],
    prices: { grand: 1_000_000, petite: 500_000 },
    profile: { intensity: 5, sweetness: 2, richness: 5 },
    copy: {
      ru: {
        name: "Four Noir",
        subtitle: "Коллаборация L'Artisan × Splendoro · Четыре грани какао",
        description:
          "Абсолютный шоколад в ледяном формате: четыре оттенка отборного какао в шелковистом джелато L'Artisan для глубоких вечерних дегустаций.",
        layers: [
          "Купаж из четырёх сортов тёмного шоколада",
          "Какао-нибс и шоколадная крошка",
          "Хранится в морозильной камере (-18°C)",
        ],
        pairingNote: "Выбор тех, кто ищет максимальную концентрацию какао.",
      },
      uz: {
        name: "Four Noir",
        subtitle: "L'Artisan × Splendoro hamkorligi · To'rt xil qora shokolad",
        description:
          "Muzdek formatdagi mutlaq shokolad: to'rt xil sara kakao navlaridan tayyorlangan L'Artisan jelatosi.",
        layers: [
          "To'rt navli qora shokolad kupaji",
          "Kakao bo'lakchalari va shokolad qirindisi",
          "Muzlatgichda (-18°C) saqlanadi",
        ],
        pairingNote: "Eng yuqori kakao to'yinganligini qadrlaydiganlar uchun.",
      },
      en: {
        name: "Four Noir",
        subtitle: "L'Artisan × Splendoro · Four-Origin Dark Chocolate Gelato",
        description:
          "An uncompromising dark chocolate experience crafted from a quartet of cocoa origins in L'Artisan's signature silky gelato base.",
        layers: [
          "Four-origin dark chocolate gelato blend",
          "Roasted cacao nibs & dark chocolate shards",
          "Kept frozen at -18°C",
        ],
        pairingNote: "Crafted for connoisseurs of pure, deep cacao intensity.",
      },
    },
  },
  {
    id: "croissanette",
    slug: "croissanette",
    category: "atelier",
    image: "/images/atelier-croissanette.jpg",
    moodBg: "#283021",
    badgeKey: "limited",
    temperature: "chilled",
    availableSizes: ["grand"],
    confirmAvailability: true,
    prices: { grand: 1_000_000 },
    profile: { intensity: 4, sweetness: 4, richness: 5 },
    copy: {
      ru: {
        name: "Croissanette",
        subtitle: "Лимитированная коллекция · Круассан и фисташка Ivoire",
        description:
          "Воздушные мини-круассаны в фисташковой пасте и креме Ivoire на нежном англез с белым шоколадом, хрустящей вафлей, фисташками и миндальным франжипаном.",
        layers: [
          "Мини-круассаны с фисташковой пастой",
          "Крем Ivoire на базе заварного англез",
          "Хрустящая вафельная крошка и белый шоколад",
          "Дроблёная фисташка и миндальный франжипан",
        ],
        pairingNote: "Выпускается ограниченными партиями — наличие подтверждается консьержем.",
      },
      uz: {
        name: "Croissanette",
        subtitle: "Cheklangan to'plam · Kruassan va Ivoire pista kremi",
        description:
          "Pista pastasi hamda Ivoire pista kremi bilan to'ldirilgan mini-kruassanlar, angliycha qaymoq asosida oq shokolad, qarsildoq vafli va bodom franjipani.",
        layers: [
          "Pista pastali mini-kruassanlar",
          "Ivoire kremi va angliycha qaymoq asosi",
          "Oq shokolad va qarsildoq vafli uvoqlari",
          "Pista va bodomli franjipan",
        ],
        pairingNote: "Cheklangan partiyada chiqariladi — mavjudligini konsyerj tasdiqlaydi.",
      },
      en: {
        name: "Croissanette",
        subtitle: "Limited Atelier Edition · Mini Croissants & Ivoire Pistachio",
        description:
          "Buttery miniature croissants enveloped in pistachio paste and Ivoire pistachio crème over velvety crème anglaise, white chocolate, crisp wafer, and almond frangipane.",
        layers: [
          "Flaky mini croissants & pistachio paste",
          "Ivoire pistachio cream over crème anglaise",
          "White chocolate & crispy wafer crunch",
          "Roasted pistachios & almond frangipane",
        ],
        pairingNote: "Produced in limited atelier batches — Grand 1M tin only.",
      },
    },
  },
  {
    id: "cinnabonie",
    slug: "cinnabonie",
    category: "atelier",
    image: "/images/cinnabonie.jpg",
    moodBg: "#342016",
    badgeKey: "limited",
    temperature: "chilled",
    availableSizes: ["grand"],
    confirmAvailability: true,
    prices: { grand: 1_000_000 },
    profile: { intensity: 4, sweetness: 4, richness: 4 },
    copy: {
      ru: {
        name: "Cinnabonie",
        subtitle: "Лимитированная коллекция · Синнабон, карамель и яблоко с корицей",
        description:
          "Мягкие мини-синнабоны из сдобного теста с корицей, бархатным крем-чизом, янтарной карамелью и ароматным яблочно-коричным конфитюром с кусочками яблока.",
        layers: [
          "Воздушные мини-синнабоны с корицей",
          "Бархатный крем-чиз",
          "Тёплый карамельный соус",
          "Яблочный конфитюр с корицей и кусочками яблока",
        ],
        pairingNote: "Уютный пряный вкус для зимних вечеров и тёплого круга близких.",
      },
      uz: {
        name: "Cinnabonie",
        subtitle: "Cheklangan to'plam · Sinnabon, karamel va dolchinli olma",
        description:
          "Dolchinli mayin xamirdan tayyorlangan mini-sinnabonlar, baxmal krem-chiz, karamel sousi va olma bo'lakchalari qo'shilgan xushbo'y konfityur.",
        layers: [
          "Dolchinli mayin mini-sinnabonlar",
          "Baxmal krem-chiz qatlami",
          "Karamel sousi va sirop",
          "Olma bo'lakchali dolchinli konfityur",
        ],
        pairingNote: "Qishki iliq oqshomlar va yaqinlar davrasi uchun shinam desert.",
      },
      en: {
        name: "Cinnabonie",
        subtitle: "Limited Atelier Edition · Mini Cinnabons, Caramel & Spiced Apple",
        description:
          "Pillowy cinnamon mini-rolls bathed in velvety cream-cheese frosting, rich caramel sauce, and warm apple-cinnamon confiture with tender fruit pieces.",
        layers: [
          "Soft spiced cinnamon mini-rolls",
          "Velvety cream-cheese frosting",
          "Golden caramel sauce & syrup",
          "Apple-cinnamon confiture with apple pieces",
        ],
        pairingNote: "Limited atelier edition — Grand 1M tin only.",
      },
    },
  },
  {
    id: "madeleinette",
    slug: "madeleinette",
    category: "atelier",
    image: "/images/madeleinette.jpg",
    moodBg: "#2E261B",
    badgeKey: "limited",
    temperature: "chilled",
    availableSizes: ["grand"],
    confirmAvailability: true,
    prices: { grand: 1_000_000 },
    profile: { intensity: 3, sweetness: 4, richness: 4 },
    copy: {
      ru: {
        name: "Madeleinette",
        subtitle: "Лимитированная коллекция · Мадлен, груша и солёная карамель",
        description:
          "Французское печенье Мадлен и нежный бисквит «Молочная девочка», пропитанные грушевым сиропом, под облаком маскарпоне, конфитюром из груши и солёной карамелью.",
        layers: [
          "Бисквит «Молочная девочка» и печенье Мадлен",
          "Деликатная пропитка грушевым сиропом",
          "Крем маскарпоне и конфитюр с кусочками груши",
          "Акцент из сливочной солёной карамели",
        ],
        pairingNote: "Нежная медовая фруктовость и утончённая солёная нота.",
      },
      uz: {
        name: "Madeleinette",
        subtitle: "Cheklangan to'plam · Madlen, nok va sho'r karamel",
        description:
          "Nok siropiga shimdirilgan fransuz Madlen pechenyesi va «Molochnaya Devochka» biskviti, maskarpone kremi, nok bo'lakchali konfityur va sho'r karamel.",
        layers: [
          "Madlen pechenyesi va mayin sutli biskvit",
          "Xushbo'y nok siropi shimdirmasi",
          "Maskarpone kremi va nok konfityuri",
          "Sho'r qaymoqli karamel aksenti",
        ],
        pairingNote: "Cheklangan partiyada tayyorlanadi — faqat Grand 1M formatida.",
      },
      en: {
        name: "Madeleinette",
        subtitle: "Limited Atelier Edition · Madeleine, Pear & Salted Caramel",
        description:
          "Classic French Madeleines and delicate milk-sponge soaked in pear syrup, layered with airy mascarpone cream, pear confiture, and salted caramel.",
        layers: [
          "French Madeleines & delicate milk sponge",
          "Pear syrup infusion",
          "Mascarpone cream & pear-piece confiture",
          "Salted butter caramel finish",
        ],
        pairingNote: "Limited atelier edition — Grand 1M tin only.",
      },
    },
  },
];

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} UZS`;
}
