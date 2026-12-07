export type BouquetCategory = "roses" | "hydrangea" | "boxes" | "bridal";
export type SizeKey = "S" | "M" | "L";
export type PriceTier = "under800" | "mid" | "grand";

export interface BouquetSize {
  key: SizeKey;
  price: number;
  stemsRu: string;
  stemsUz: string;
  stemsEn: string;
}

export interface BouquetCopy {
  name: string;
  subtitle: string;
  composition: string;
  floristNote: string;
  careTip: string;
}

export interface BouquetItem {
  id: string;
  plateNumber: string;
  category: BouquetCategory;
  priceTier: PriceTier;
  runwayFeatured: boolean;
  image: string;
  latinName: string;
  stemHeightCm: number;
  vaseLifeDays: number;
  scentLevel: 1 | 2 | 3 | 4 | 5;
  paletteHex: [string, string, string];
  badge?: "bestseller" | "signature" | "seasonal";
  sizes: BouquetSize[];
  ru: BouquetCopy;
  uz: BouquetCopy;
  en: BouquetCopy;
}

export interface CoolerSpecimen {
  id: string;
  bouquetId: string;
  code: string;
  image: string;
  fromPrice: number;
  ru: string;
  uz: string;
  en: string;
}

export const COOLER_SPECIMENS: CoolerSpecimen[] = [
  {
    id: "hero-velvet-roses",
    bouquetId: "velvet-crimson-roses",
    code: "01",
    image: "/images/samo-hero-roses.jpg",
    fromPrice: 450000,
    ru: "Бархатный Алый",
    uz: "Baxmal Qirmizi",
    en: "Velvet Crimson",
  },
  {
    id: "hero-blush-hydrangea",
    bouquetId: "blush-white-hydrangea",
    code: "02",
    image: "/images/samo-hydrangea-duo.jpg",
    fromPrice: 600000,
    ru: "Гортензия Дуо",
    uz: "Oq Gortenziya",
    en: "Blush Hydrangea",
  },
  {
    id: "hero-bridal-peonies",
    bouquetId: "bridal-white-peonies",
    code: "03",
    image: "/images/samo-bridal-peonies.jpg",
    fromPrice: 1100000,
    ru: "Пионы Невесты",
    uz: "Kelin Pionlari",
    en: "Bridal Peonies",
  },
];

export const CATALOG: BouquetItem[] = [
  {
    id: "velvet-crimson-roses",
    plateNumber: "01",
    category: "roses",
    priceTier: "under800",
    runwayFeatured: true,
    image: "/images/samo-hero-roses.jpg",
    latinName: "Rosa Freedom · Red Naomi",
    stemHeightCm: 60,
    vaseLifeDays: 8,
    scentLevel: 4,
    paletteHex: ["#7E1924", "#181214", "#FAF6F1"],
    badge: "bestseller",
    sizes: [
      { key: "S", price: 450000, stemsRu: "15 бархатных роз", stemsUz: "15 baxmal atirgul", stemsEn: "15 velvet roses" },
      { key: "M", price: 800000, stemsRu: "29 роз + лента", stemsUz: "29 atirgul + lenta", stemsEn: "29 roses + ribbon" },
      { key: "L", price: 1350000, stemsRu: "51 роза · Гранд", stemsUz: "51 atirgul · Grand", stemsEn: "51 roses · Grand" },
    ],
    ru: {
      name: "Бархатный Алый",
      subtitle: "Классический букет из бархатных красных роз в матовой упаковке",
      composition: "Плотные бархатные красные розы с крупным бокалом, сочная тёмная листва и матовая дизайнерская упаковка с атласной лентой.",
      floristNote: "Визитная карточка Samo Flowers для признаний и вечерних сюрпризов — благородный контраст алого и графита.",
      careTip: "Обновляйте срез стеблей на 1 см каждые два дня и держите в прохладной воде.",
    },
    uz: {
      name: "Baxmal Qirmizi",
      subtitle: "Mat qadoqdagi klassik baxmal qizil atirgullar guldastasi",
      composition: "Yirik g‘unchali baxmal qizil atirgullar, yam-yashil barglar va atlas lentali mat qadoq.",
      floristNote: "Samo Flowers’ning sevgi izhori va kechki syurprizlar uchun mashhur klassikasi.",
      careTip: "Har ikki kunda poya uchini 1 sm qiyalab kesib, salqin suvda saqlang.",
    },
    en: {
      name: "Velvet Crimson",
      subtitle: "Classic hand-tied bouquet of velvety crimson roses in matte wrap",
      composition: "Lush crimson Ecuador roses framed with deep foliage, wrapped in charcoal and ivory matte paper with satin ribbon.",
      floristNote: "A signature Samo Flowers romantic classic tailored for evening gestures and declarations.",
      careTip: "Trim stems cleanly by 1 cm every 48 hours and refresh cool water.",
    },
  },
  {
    id: "blush-white-hydrangea",
    plateNumber: "02",
    category: "hydrangea",
    priceTier: "under800",
    runwayFeatured: false,
    image: "/images/samo-hydrangea-duo.jpg",
    latinName: "Hydrangea Macrophylla · Blush",
    stemHeightCm: 50,
    vaseLifeDays: 8,
    scentLevel: 3,
    paletteHex: ["#FAF6F1", "#E8C3C8", "#B8835A"],
    badge: "signature",
    sizes: [
      { key: "S", price: 600000, stemsRu: "7 гортензий (40×50 см)", stemsUz: "7 gortenziya (40×50 sm)", stemsEn: "7 hydrangeas (40×50 cm)" },
      { key: "M", price: 900000, stemsRu: "11 гортензий микс", stemsUz: "11 gortenziya miks", stemsEn: "11 hydrangeas mix" },
      { key: "L", price: 1450000, stemsRu: "17 гортензий · Гранд", stemsUz: "17 gortenziya · Grand", stemsEn: "17 hydrangeas · Grand" },
    ],
    ru: {
      name: "Бело-розовая Гортензия",
      subtitle: "Пышное облако голландских белых и пудровых гортензий",
      composition: "Отборные объёмные соцветия белой и нежно-розовой гортензии в многослойной матовой кремовой упаковке.",
      floristNote: "Воздушный объём, который мгновенно наполняет комнату нежностью. Формат 40×50 см в размере S — реальный хит витрины.",
      careTip: "Опрыскивайте соцветия прохладной водой раз в день и ставьте в широкую вазу.",
    },
    uz: {
      name: "Oq va Pushti Gortenziya",
      subtitle: "Gollandiyaning oq va mayin pushti gortenziyalaridan bulut",
      composition: "Yirik oq va pudra-pushti gortenziya gullari ko‘p qavatli mat qaymoqrang qadoqda.",
      floristNote: "Xonani mayinlikka to‘ldiruvchi hajmli kompozitsiya. S o‘lchamda 7 ta sara gortenziya (40×50 sm).",
      careTip: "Kuniga bir marta gullarga salqin suv purkab turing.",
    },
    en: {
      name: "Blush & Ivory Hydrangea",
      subtitle: "Voluminous cloud of white and soft blush Dutch hydrangeas",
      composition: "Lush cloud-like white and pastel pink hydrangeas styled in layered matte cream-blush wrap and silk ribbon.",
      floristNote: "Signature full-bodied silhouette; our 7-stem 40×50 cm S edition is a Tashkent favorite.",
      careTip: "Lightly mist the petals daily and keep stems deeply hydrated.",
    },
  },
  {
    id: "sky-hydrangea-roses",
    plateNumber: "03",
    category: "hydrangea",
    priceTier: "under800",
    runwayFeatured: true,
    image: "/images/samo-sky-hydrangea.jpg",
    latinName: "Hydrangea Azure · Rosa Scarlet",
    stemHeightCm: 54,
    vaseLifeDays: 8,
    scentLevel: 4,
    paletteHex: ["#8CB4D8", "#9E2430", "#EAE0D6"],
    badge: "signature",
    sizes: [
      { key: "S", price: 750000, stemsRu: "Гортензия + 15 роз", stemsUz: "Gortenziya + 15 atirgul", stemsEn: "Hydrangeas + 15 roses" },
      { key: "M", price: 950000, stemsRu: "Объёмный микс M", stemsUz: "Hajmli miks M", stemsEn: "Full Contrast M" },
      { key: "L", price: 1650000, stemsRu: "Премиум сборка L", stemsUz: "Premium to‘plam L", stemsEn: "Grand Contrast L" },
    ],
    ru: {
      name: "Алые Розы и Голубая Гортензия",
      subtitle: "Контрастный дуэт небесной гортензии, роз и эвкалипта",
      composition: "Пышные шапки небесно-голубой гортензии, бархатные алые розы, эвкалипт и матовая жемчужная бумага.",
      floristNote: "Выразительный цветовой акцент бутика — сочетание прохладного неба и страстного алого цвета.",
      careTip: "Наливайте больше прохладной воды — гортензия пьёт активнее роз.",
    },
    uz: {
      name: "Qirmizi Atirgul va Moviy Gortenziya",
      subtitle: "Osmonrang gortenziya, alvon atirgullar va evkalipt dueti",
      composition: "Moviy gortenziyalar, baxmal qizil atirgullar va kumush evkalipt shoxlari.",
      floristNote: "Butikning yorqin kontrast guldastasi — salqin moviy rang va alvon atirgullar uyg‘unligi.",
      careTip: "Vazaga ko‘proq salqin suv quying, gortenziya suvni ko‘p ichadi.",
    },
    en: {
      name: "Scarlet Roses & Sky Hydrangea",
      subtitle: "Striking boutique contrast of azure hydrangeas, crimson roses & eucalyptus",
      composition: "Sky-blue Dutch hydrangeas woven with deep crimson roses, silver eucalyptus, and pearl matte paper.",
      floristNote: "Rich jewel-toned drama that turns heads immediately upon delivery.",
      careTip: "Keep vase water generous; hydrangeas draw moisture continuously.",
    },
  },
  {
    id: "tender-memories",
    plateNumber: "04",
    category: "roses",
    priceTier: "mid",
    runwayFeatured: true,
    image: "/images/samo-tender-memories.jpg",
    latinName: "Rosa Cream · Ranunculus · Dianthus",
    stemHeightCm: 52,
    vaseLifeDays: 9,
    scentLevel: 5,
    paletteHex: ["#F2D1D1", "#FAF6F1", "#8FA189"],
    badge: "bestseller",
    sizes: [
      { key: "S", price: 790000, stemsRu: "21 стебель · Нежность", stemsUz: "21 poya · Mayin", stemsEn: "21 stems · Petite" },
      { key: "M", price: 1200000, stemsRu: "35 стеблей · Классик", stemsUz: "35 poya · Klassik", stemsEn: "35 stems · Signature" },
      { key: "L", price: 2400000, stemsRu: "65 стеблей · Делюкс", stemsUz: "65 poya · Delyuks", stemsEn: "65 stems · Deluxe" },
    ],
    ru: {
      name: "Нежные Воспоминания",
      subtitle: "Кремово-розовые розы, гортензии, ранункулюсы, гвоздика и эвкалипт",
      composition: "Садовые и спрей розы в пудрово-кремовой гамме, гортензия, воздушный ранункулюс, нежная гвоздика и эвкалипт.",
      floristNote: "Культовая серия Samo Flowers — романтичная многослойная фактура в пудровой матовой упаковке.",
      careTip: "Берегите от прямого солнца и батарей, обновляйте воду ежедневно.",
    },
    uz: {
      name: "Mayin Xotiralar",
      subtitle: "Qaymoq-pushti atirgullar, gortenziya, ranunkulyus va evkalipt",
      composition: "Pudra tusli bog‘ va sprey atirgullari, gortenziya, ranunkulyus, chinnigul va evkalipt.",
      floristNote: "Samo Flowers’ning mashhur romantik turkumi — nozik qatlamli faktura va shoyi lenta.",
      careTip: "To‘g‘ridan-to‘g‘ri quyosh nuri va issiqdan asrang, suvni har kuni yangilang.",
    },
    en: {
      name: "Tender Memories",
      subtitle: "Cream-blush garden & spray roses, hydrangea, ranunculus & eucalyptus",
      composition: "Layered blush garden roses, fluffy white hydrangea, peach ranunculus, soft carnations, and silvery eucalyptus.",
      floristNote: "Named after our beloved boutique series — poetic pastel romance crafted for heartfelt occasions.",
      careTip: "Display away from direct sunlight and refresh cool water daily.",
    },
  },
  {
    id: "peony-cloud-50",
    plateNumber: "05",
    category: "hydrangea",
    priceTier: "grand",
    runwayFeatured: false,
    image: "/images/samo-peonies-50.jpg",
    latinName: "Paeonia Sarah Bernhardt · Coral",
    stemHeightCm: 48,
    vaseLifeDays: 7,
    scentLevel: 5,
    paletteHex: ["#E59CA6", "#FADDE1", "#3B5949"],
    badge: "seasonal",
    sizes: [
      { key: "S", price: 1000000, stemsRu: "25–35 пионов", stemsUz: "25–35 pion", stemsEn: "25–35 peonies" },
      { key: "M", price: 2050000, stemsRu: "50 отборных пионов", stemsUz: "50 sara pion", stemsEn: "50 curated peonies" },
      { key: "L", price: 3000000, stemsRu: "75+ пионов · Гранд", stemsUz: "75+ pion · Grand", stemsEn: "75+ peonies · Grand" },
    ],
    ru: {
      name: "Охапка Пионов",
      subtitle: "Изобилие ароматных розовых и коралловых пионов в шёлковой бумаге",
      composition: "Крупные сортовые пионы в нежно-розовых и коралловых оттенках, бережно собранные в кремовую тишью с атласным бантом.",
      floristNote: "Бутоны приходят плотными и эффектно раскрываются в пышные шары в течение первых двух дней.",
      careTip: "Снимите упаковку перед постановкой в широкую вазу с прохладной водой.",
    },
    uz: {
      name: "Pionlar Guldastasi",
      subtitle: "Shoyi qog‘ozdagi xushbo‘y pushti va marjonrang pionlar dastasi",
      composition: "Yirik navli pushti va marjonrang pionlar qaymoqrang tishyu va atlas lenta bilan.",
      floristNote: "G‘unchalar dastlab zich bo‘lib, ikki kun ichida hashamatli yirik gullarga ochiladi.",
      careTip: "Vazaga qo‘yishdan avval qadoqni yechib, salqin suvga soling.",
    },
    en: {
      name: "Abundant Peony Edit",
      subtitle: "Lavish armful of fragrant blush and coral peonies in ivory tissue",
      composition: "Dense seasonal Sarah Bernhardt and coral peonies finished in crisp ivory silk wrap with champagne satin bow.",
      floristNote: "Arrives in tight buds that unfurl dramatically over the first 48 hours.",
      careTip: "Unwrap before placing into a wide vase of cool clean water.",
    },
  },
  {
    id: "blush-rose-basket",
    plateNumber: "06",
    category: "boxes",
    priceTier: "under800",
    runwayFeatured: false,
    image: "/images/samo-rose-basket.jpg",
    latinName: "Rosa Mondial · Sweet Avalanche",
    stemHeightCm: 42,
    vaseLifeDays: 9,
    scentLevel: 4,
    paletteHex: ["#FAF6F1", "#EABCC2", "#CBB79B"],
    sizes: [
      { key: "S", price: 450000, stemsRu: "Нежная корзина S", stemsUz: "Mayin savat S", stemsEn: "Petite Basket S" },
      { key: "M", price: 950000, stemsRu: "Корзина M · 35 роз", stemsUz: "Savat M · 35 atirgul", stemsEn: "Signature Basket M" },
      { key: "L", price: 1800000, stemsRu: "Гранд-корзина L", stemsUz: "Grand savat L", stemsEn: "Grand Basket L" },
    ],
    ru: {
      name: "Корзина Белых и Розовых Роз",
      subtitle: "Плетёная корзина с кустовыми и садовыми розами — без необходимости вазы",
      composition: "Кремово-белые и нежно-розовые розы, свежая зелень эвкалипта в натуральной плетёной корзине на флористической губке.",
      floristNote: "Идеальный формат для выписок, дней рождения, семейных праздников и офисных поздравлений.",
      careTip: "Подливайте немного прохладной воды прямо в губку в центре каждые 2 дня.",
    },
    uz: {
      name: "Oq va Pushti Atirgullar Savati",
      subtitle: "Vaza talab qilmaydigan to‘qilgan savatdagi nafis kompozitsiya",
      composition: "Qaymoq-oq va mayin pushti atirgullar, evkalipt ko‘kati bilan tabiiy savatda.",
      floristNote: "Tug‘ilgan kunlar, bayramlar va tantanali tabriklar uchun qulay tayyor shakl.",
      careTip: "Har ikki kunda savat markazidagi gubkaga ozroq salqin suv quying.",
    },
    en: {
      name: "White & Blush Rose Basket",
      subtitle: "Hand-woven basket overflowing with cream and pink roses",
      composition: "Creamy white and soft blush roses nestled with eucalyptus inside a woven rattan basket hydrated in floral foam.",
      floristNote: "Zero-vase celebratory arrangement ready to display on arrival.",
      careTip: "Pour half a glass of cool water gently into the center foam every 2 days.",
    },
  },
  {
    id: "samo-grand-surprise",
    plateNumber: "07",
    category: "boxes",
    priceTier: "grand",
    runwayFeatured: true,
    image: "/images/samo-grand-giftbox.jpg",
    latinName: "Rosa Pink O’Hara · Gift Coffret",
    stemHeightCm: 44,
    vaseLifeDays: 8,
    scentLevel: 4,
    paletteHex: ["#D9A7A7", "#B8835A", "#181214"],
    badge: "bestseller",
    sizes: [
      { key: "S", price: 1650000, stemsRu: "Коробка с розами S", stemsUz: "Gulli quti S", stemsEn: "Signature Box S" },
      { key: "M", price: 2300000, stemsRu: "Коробка + сладости M", stemsUz: "Gul + shirinlik qutisi M", stemsEn: "Flowers & Sweets Box M" },
      { key: "L", price: 3000000, stemsRu: "Гранд-сюрприз L", stemsUz: "Grand syurpriz quti L", stemsEn: "Grand Surprise Coffret L" },
    ],
    ru: {
      name: "Коробка «Сладкий Сюрприз»",
      subtitle: "Роскошная подарочная коробка с розами, сладостями и отделением под украшение",
      composition: "Пышные розовые розы во флористической основе, набор отборных шоколадных сладостей и бархатное место под футляр для украшения.",
      floristNote: "Хит декабрьских сюрпризов Samo Flowers. Серебряное кольцо или цепочку от @raysilver1 можно добавить отдельно по согласованию с администратором.",
      careTip: "Держите сладости в прохладе, а флористическую часть слегка поливайте раз в два дня.",
    },
    uz: {
      name: "«Shirin Syurpriz» Qutisi",
      subtitle: "Atirgullar, shirinliklar va taqinchoq qutisi uchun joyli hashamatli to‘plam",
      composition: "Pushti atirgullar, sara shokolad shirinliklari va zargarlik qutichasi uchun maxsus bo‘lim.",
      floristNote: "Samo Flowers’ning mashhur bayram syurprizi. @raysilver1 kumush taqinchoqlarini admin orqali alohida qo‘shishingiz mumkin.",
      careTip: "Shirinliklarni salqin joyda saqlang, gullar qismiga esa har ikki kunda ozroq suv quying.",
    },
    en: {
      name: "Grand Surprise Coffret",
      subtitle: "Couture blush gift box with garden roses, truffles & jewelry presentation slot",
      composition: "Plush pink roses arranged alongside artisanal chocolate confections and a velvet presentation recess for jewelry.",
      floristNote: "Our signature luxury gift format. Silver jewelry pairings by @raysilver1 can be arranged separately via Telegram.",
      careTip: "Store away from heat and mist or water only the floral foam compartment.",
    },
  },
  {
    id: "bridal-white-peonies",
    plateNumber: "08",
    category: "bridal",
    priceTier: "mid",
    runwayFeatured: true,
    image: "/images/samo-bridal-peonies.jpg",
    latinName: "Paeonia Duchesse de Nemours",
    stemHeightCm: 36,
    vaseLifeDays: 6,
    scentLevel: 5,
    paletteHex: ["#FAF6F1", "#EAE0D6", "#B8835A"],
    badge: "signature",
    sizes: [
      { key: "S", price: 1100000, stemsRu: "Классический силуэт", stemsUz: "Klassik siluet", stemsEn: "Classic Bridal" },
      { key: "M", price: 1800000, stemsRu: "Невеста + бутоньерка", stemsUz: "Kelin + butonierka", stemsEn: "Signature + Boutonnière" },
      { key: "L", price: 2300000, stemsRu: "Пышный гранд-пионы", stemsUz: "Hashamatli grand-pion", stemsEn: "Grand White Peonies" },
    ],
    ru: {
      name: "Букет Невесты из Белых Пионов",
      subtitle: "Невесомый свадебный букет с длинными лентами из сырого шёлка",
      composition: "Отборные белоснежные пионы утренней поставки, аккуратная ножка в шёлковой ленте цвета айвори.",
      floristNote: "Собирается индивидуально к утру церемонии. Доставка к ЗАГСу или отелю в аквапаке.",
      careTip: "Ставьте букет в прохладную воду между фотосессией и банкетом.",
    },
    uz: {
      name: "Oq Pionli Kelin Guldastasi",
      subtitle: "Tabiiy shoyi lentalar bilan bezatilgan nafis to‘y guldastasi",
      composition: "Eng sara oppoq pionlar va qaymoqrang shoyi lenta.",
      floristNote: "Marosim tongida yangi gullardan yig‘iladi va maxsus suv idishida yetkaziladi.",
      careTip: "Fotosessiya va ziyofat oralig‘ida salqin suvda saqlang.",
    },
    en: {
      name: "Bridal White Peonies",
      subtitle: "Luminous wedding bouquet of pure snow-white peonies & raw silk",
      composition: "Selected morning-arrival white peonies bound cleanly with flowing raw ivory silk ribbons.",
      floristNote: "Handcrafted the morning of your wedding and delivered hydrated in a protective box.",
      careTip: "Rest stems in cool water between portraits and ceremony.",
    },
  },
  {
    id: "bridal-calla-silk",
    plateNumber: "09",
    category: "bridal",
    priceTier: "mid",
    runwayFeatured: false,
    image: "/images/samo-bridal-callas.jpg",
    latinName: "Zantedeschia Aethiopica",
    stemHeightCm: 40,
    vaseLifeDays: 8,
    scentLevel: 2,
    paletteHex: ["#FFFFFF", "#EAE0D6", "#3B5949"],
    sizes: [
      { key: "S", price: 850000, stemsRu: "Минимализм · 11 калл", stemsUz: "Minimalizm · 11 kalla", stemsEn: "Petite · 11 callas" },
      { key: "M", price: 1350000, stemsRu: "Невеста · 19 калл", stemsUz: "Kelin · 19 kalla", stemsEn: "Signature · 19 callas" },
      { key: "L", price: 1950000, stemsRu: "Каскад + дублёр", stemsUz: "Kaskad + dublyor", stemsEn: "Cascade + Toss" },
    ],
    ru: {
      name: "Белые Каллы Невесты",
      subtitle: "Скульптурный минимализм для современного свадебного образа",
      composition: "Безупречные белые каллы с гладкими стеблями, перевязанные лентой оттенка шампань.",
      floristNote: "Чистая архитектура линий, не перегружающая платье. Поставляется со спокойным запасом стойкости на весь день.",
      careTip: "Каллам достаточно 5–7 см прохладной воды на дне вазы.",
    },
    uz: {
      name: "Kelin Uchun Oq Kallalar",
      subtitle: "Zamonaviy kelin obrazi uchun haykaltarosh minimalizm",
      composition: "Silliq poyali oppoq kallalar va shampan rangli shoyi lenta.",
      floristNote: "Libosni to‘smaydigan nafis siluet, kun davomida yangiligini yo‘qotmaydi.",
      careTip: "Kallalar uchun vazaning tubiga 5–7 sm salqin suv yetarli.",
    },
    en: {
      name: "Sculptural Bridal Callas",
      subtitle: "Modern architectural silhouette of pure white calla lilies",
      composition: "Lustrous white calla lilies sculpted cleanly and bound in champagne silk ribbon.",
      floristNote: "Minimalist couture balance designed to hold crisp form from morning prep to evening reception.",
      careTip: "Place in 5–7 cm of cool water when resting between moments.",
    },
  },
];

export interface GiftAddon {
  id: string;
  price: number;
  icon: "card" | "camera" | "bag" | "gem";
  thumb: string;
  ru: { name: string; desc: string };
  uz: { name: string; desc: string };
  en: { name: string; desc: string };
}

export const GIFT_ADDONS: GiftAddon[] = [
  {
    id: "samo-card",
    price: 0,
    icon: "card",
    thumb: "/images/samo-boutique-craft.jpg",
    ru: {
      name: "Фирменная открытка Samo",
      desc: "Подпишем от руки ваши тёплые слова · бесплатно",
    },
    uz: {
      name: "Samo otkritkasi",
      desc: "Tabrik so‘zlaringizni chiroyli yozib beramiz · bepul",
    },
    en: {
      name: "Signature Samo Card",
      desc: "Handwritten message tucked inside your bouquet · Free",
    },
  },
  {
    id: "photo-preview",
    price: 0,
    icon: "camera",
    thumb: "/images/samo-tender-memories.jpg",
    ru: {
      name: "Фото букета перед отправкой",
      desc: "Пришлём реальное фото в Telegram до выезда курьера · бесплатно",
    },
    uz: {
      name: "Jo‘natishdan oldin surat",
      desc: "Kuryer chiqishidan avval Telegramga jonli rasm yuboramiz · bepul",
    },
    en: {
      name: "Pre-Dispatch Photo",
      desc: "Live boutique snapshot on Telegram before courier leaves · Free",
    },
  },
  {
    id: "samo-bag",
    price: 0,
    icon: "bag",
    thumb: "/images/samo-hydrangea-duo.jpg",
    ru: {
      name: "Фирменный пакет SAMO",
      desc: "Защитная транспортировка и презентабельное вручение · бесплатно",
    },
    uz: {
      name: "SAMO brend paketi",
      desc: "Chiroyli va ehtiyotkor topshirish uchun maxsus paket · bepul",
    },
    en: {
      name: "SAMO Boutique Carrier",
      desc: "Protective presentation bag for refined handoff · Free",
    },
  },
  {
    id: "raysilver-collab",
    price: 0,
    icon: "gem",
    thumb: "/images/samo-grand-giftbox.jpg",
    ru: {
      name: "Ювелирный сет с @raysilver1",
      desc: "Кольцо или цепочка в букет · изделие оплачивается отдельно",
    },
    uz: {
      name: "@raysilver1 bilan kumush sovg‘a",
      desc: "Guldasta ichiga uzuk yoki zanjir · taqinchoq alohida to‘lanadi",
    },
    en: {
      name: "@raysilver1 Jewelry Pairing",
      desc: "Curated silver ring or necklace tuck-in · jewelry billed separately",
    },
  },
];

export interface LabMood {
  id: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  rimHex: string;
  ru: string;
  uz: string;
  en: string;
}

export const LAB_MOODS: LabMood[] = [
  {
    id: "velvet-crimson",
    primaryHex: "#8C1D2D",
    secondaryHex: "#C94C5E",
    accentHex: "#2F4538",
    rimHex: "#F2B8C0",
    ru: "Бархатный Алый",
    uz: "Baxmal Qirmizi",
    en: "Velvet Crimson",
  },
  {
    id: "sky-hydrangea",
    primaryHex: "#8AB6D9",
    secondaryHex: "#E8F1F8",
    accentHex: "#3B5949",
    rimHex: "#D2E8FA",
    ru: "Небесная Гортензия",
    uz: "Moviy Gortenziya",
    en: "Sky Hydrangea",
  },
  {
    id: "blush-peony",
    primaryHex: "#E2A3AE",
    secondaryHex: "#F9E2E6",
    accentHex: "#4C6B57",
    rimHex: "#FFE3EA",
    ru: "Нежный Пион",
    uz: "Mayin Pion",
    en: "Blush Peony",
  },
  {
    id: "bridal-ivory",
    primaryHex: "#FAF6F1",
    secondaryHex: "#EADFD3",
    accentHex: "#5C7563",
    rimHex: "#FFFFFF",
    ru: "Айвори Невесты",
    uz: "Kelin Ayvorisi",
    en: "Bridal Ivory",
  },
  {
    id: "lilac-dusk",
    primaryHex: "#9F7AA8",
    secondaryHex: "#E2D0E8",
    accentHex: "#344A3D",
    rimHex: "#F0DCF5",
    ru: "Лиловые Сумерки",
    uz: "Binafsha Shafaq",
    en: "Lilac Dusk",
  },
];

export interface LabWrap {
  id: string;
  extraPrice: number;
  ru: string;
  uz: string;
  en: string;
}

export const LAB_WRAPS: LabWrap[] = [
  {
    id: "samo-matte",
    extraPrice: 0,
    ru: "Матовая упаковка с лентой",
    uz: "Mat qadoq va shoyi lenta",
    en: "Matte Boutique Wrap & Ribbon",
  },
  {
    id: "samo-box",
    extraPrice: 150000,
    ru: "Фирменная коробка SAMO",
    uz: "SAMO brend qutisi",
    en: "Signature SAMO Hatbox",
  },
  {
    id: "samo-basket",
    extraPrice: 180000,
    ru: "Плетёная корзина",
    uz: "To‘qilgan savat",
    en: "Hand-Woven Rattan Basket",
  },
];

export interface ConciergeTier {
  id: string;
  rangeLabel: string;
  bouquetPrice: number;
  boxPrice: number;
  ru: { name: string; desc: string; stems: string };
  uz: { name: string; desc: string; stems: string };
  en: { name: string; desc: string; stems: string };
}

export const CONCIERGE_TIERS: ConciergeTier[] = [
  {
    id: "tier-500-800",
    rangeLabel: "500 – 800k",
    bouquetPrice: 650000,
    boxPrice: 800000,
    ru: {
      name: "Комплимент",
      desc: "Свежие розы, гортензии и кустовые сорта в матовом оформлении бутика.",
      stems: "Линейка 500–800k · быстрая сборка",
    },
    uz: {
      name: "Nozik e’tibor",
      desc: "Yangi atirgul, gortenziya va sprey navlaridan florist tanlovi.",
      stems: "500–800k toifa · tezkor yig‘ish",
    },
    en: {
      name: "Petite Gesture",
      desc: "Florist’s selection of roses, hydrangeas, and spray blooms in matte wrap.",
      stems: "500–800k tier · rapid assembly",
    },
  },
  {
    id: "tier-800-1500",
    rangeLabel: "800k – 1.5M",
    bouquetPrice: 1050000,
    boxPrice: 1450000,
    ru: {
      name: "Классика бутика",
      desc: "Пышный авторский объём в духе «Нежные воспоминания» с гортензией и розами.",
      stems: "Линейка 800k–1.5M · хит бутика",
    },
    uz: {
      name: "Butik klassikasi",
      desc: "«Mayin xotiralar» uslubidagi gortenziya va pion atirgullaridan hajmli yig‘im.",
      stems: "800k–1.5M toifa · butik xiti",
    },
    en: {
      name: "House Classic",
      desc: "Abundant editorial volume pairing Dutch hydrangeas, garden roses, and eucalyptus.",
      stems: "800k–1.5M tier · house favorite",
    },
  },
  {
    id: "tier-1500-3000",
    rangeLabel: "1.5M – 3.0M",
    bouquetPrice: 1950000,
    boxPrice: 2800000,
    ru: {
      name: "Гранд-коллекция",
      desc: "Торжественная охапка из 50+ стеблей, эксклюзивных пионов или подарочный сет.",
      stems: "Линейка 1.5M–3.0M · VIP-подача",
    },
    uz: {
      name: "Grand kolleksiya",
      desc: "50+ dona sara pion va atirgullar dastasi yoki hashamatli sovg‘a qutisi.",
      stems: "1.5M–3.0M toifa · VIP ko‘rinish",
    },
    en: {
      name: "Grand Couture",
      desc: "Showstopping 50+ stem peony/rose armful or couture coffret presentation.",
      stems: "1.5M–3.0M tier · statement scale",
    },
  },
];
