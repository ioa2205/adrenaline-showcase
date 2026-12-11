export type MenuCategory = "cakes" | "pastries" | "bar" | "savory";

export type BadgeKind =
  | "signature"
  | "oldSchool"
  | "thursday"
  | "seasonal"
  | "protein";

export interface ProductVariant {
  key: string;
  price: number | null;
  labelRu: string;
  labelUz: string;
  labelEn: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategory;
  displayMode: "featured" | "ledger";
  image: string;
  vitrineFeatured?: boolean;
  badge?: BadgeKind;
  macros?: {
    ru: string;
    uz: string;
    en: string;
  };
  variants: ProductVariant[];
  ru: {
    name: string;
    subtitle: string;
    story: string;
    tastingNotes: string[];
  };
  uz: {
    name: string;
    subtitle: string;
    story: string;
    tastingNotes: string[];
  };
  en: {
    name: string;
    subtitle: string;
    story: string;
    tastingNotes: string[];
  };
}

export const CATALOG: MenuItem[] = [
  // CAKES — 6 unique featured images + 2 ledger entries
  {
    id: "d-cake",
    category: "cakes",
    displayMode: "featured",
    image: "/images/d-cake.webp",
    vitrineFeatured: true,
    badge: "signature",
    variants: [
      {
        key: "slice",
        price: 35000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 335000,
        labelRu: "Целый торт",
        labelUz: "Butun tort",
        labelEn: "Whole Cake",
      },
    ],
    ru: {
      name: "D-Cake",
      subtitle: "Культовый шоколадный торт с фирменным кремом D\u00a0Cream",
      story:
        "Главный хит кондитерского ателье по авторской рецептуре Диоры Усмановой: глубокий шоколадный бисквит и шёлковые прослойки густого крема D\u00a0Cream.",
      tastingNotes: [
        "Тёмный шоколадный бисквит",
        "Фирменный ганаш D\u00a0Cream",
        "Баланс сладости и какао",
      ],
    },
    uz: {
      name: "D-Cake",
      subtitle: "Maxsus D\u00a0Cream shokoladli kremi bilan afsonaviy tort",
      story:
        "Diora Usmonovaning mualliflik retsepti bo‘yicha asosiy hit: mayin shokoladli biskvit va ipakdek quyuq D\u00a0Cream qatlamlari.",
      tastingNotes: [
        "To‘q shokoladli biskvit",
        "Firmaviy D\u00a0Cream ganashi",
        "Shirinlik va kakao uyg‘unligi",
      ],
    },
    en: {
      name: "D-Cake",
      subtitle: "Iconic chocolate layer cake with signature D\u00a0Cream ganache",
      story:
        "Bika Bakery's cult bestseller by Diora Usmanova: tender cocoa sponge layered generously with velvety signature D\u00a0Cream.",
      tastingNotes: [
        "Rich dark cocoa sponge",
        "Signature D\u00a0Cream ganache",
        "Velvety bittersweet finish",
      ],
    },
  },
  {
    id: "napoleon",
    category: "cakes",
    displayMode: "featured",
    image: "/images/napoleon.webp",
    vitrineFeatured: true,
    badge: "oldSchool",
    variants: [
      {
        key: "slice",
        price: 45000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 600000,
        labelRu: "Целый торт",
        labelUz: "Butun tort",
        labelEn: "Whole Cake",
      },
    ],
    ru: {
      name: "Наполеон",
      subtitle: "Тонкие слоёные коржи, нежный домашний крем",
      story:
        "Рецепт, который возвращает в тёплое детство: хрустящие тончайшие слоёные коржи, заварной крем на сливочном масле и лёгкое облако сахарной пудры.",
      tastingNotes: [
        "Хрустящие слоёные коржи",
        "Заварной ванильный крем",
        "Домашний рецепт",
      ],
    },
    uz: {
      name: "Napoleon",
      subtitle: "Yupqa qatlamali korjlar va mayin uy kremi",
      story:
        "Bolalikdagi iliq xotiralarni uyg‘otuvchi retsept: qarsildoq yupqa korjlar va haqiqiy sariyog‘li vanil kremi.",
      tastingNotes: [
        "Qarsildoq yupqa qatlamlar",
        "Mayin vanilli krem",
        "Uy retsepti",
      ],
    },
    en: {
      name: "Napoleon",
      subtitle: "Paper-thin flaky pastry layers with silky vanilla cream",
      story:
        "A warm childhood memory crafted the old-school way: crisp caramelized puff pastry sheets soaked lightly in velvety vanilla custard.",
      tastingNotes: [
        "Crisp caramelized pastry",
        "Silky vanilla custard",
        "Nostalgic home recipe",
      ],
    },
  },
  {
    id: "meringue-cake",
    category: "cakes",
    displayMode: "featured",
    image: "/images/meringue-cake.webp",
    vitrineFeatured: true,
    badge: "signature",
    variants: [
      {
        key: "whole",
        price: null,
        labelRu: "Целый / предзаказ",
        labelUz: "Butun / buyurtma",
        labelEn: "Whole / Order",
      },
      {
        key: "slice",
        price: null,
        labelRu: "На витрине",
        labelUz: "Vitrinda",
        labelEn: "At counter",
      },
    ],
    ru: {
      name: "Меренговый торт",
      subtitle: "Воздушная меренга, нежный крем и свежие ягоды",
      story:
        "Невесомая хрустящая корочка, нежнейшее суфле внутри, взбитые сливки и сезонная малина с клубникой. Доступен по предзаказу и на витрине филиалов.",
      tastingNotes: [
        "Хрустящее облако меренги",
        "Лёгкий сливочный крем",
        "Свежая малина и клубника",
      ],
    },
    uz: {
      name: "Merengali tort",
      subtitle: "Havorang merenga, mayin krem va barra rezavorlar",
      story:
        "Tashqaridan qarsildoq, ichidan bulutdek yumshoq merenga, qaymoqli krem va yangi malina hamda qulupnay bilan.",
      tastingNotes: [
        "Yengil qarsildoq merenga",
        "Mayin qaymoqli krem",
        "Barra malina va qulupnay",
      ],
    },
    en: {
      name: "Meringue Cake",
      subtitle: "Crisp ivory meringue, whipped cream & fresh seasonal berries",
      story:
        "Delicate crackly meringue shell over pillowy mascarpone cream topped with fresh raspberries, strawberries, and mint.",
      tastingNotes: [
        "Crisp pillowy meringue",
        "Light whipped cream",
        "Fresh berries & mint",
      ],
    },
  },
  {
    id: "san-sebastian",
    category: "cakes",
    displayMode: "featured",
    image: "/images/san-sebastian.webp",
    vitrineFeatured: true,
    badge: "signature",
    variants: [
      {
        key: "slice",
        price: null,
        labelRu: "Порция + D\u00a0Cream",
        labelUz: "Bo‘lak + D\u00a0Cream",
        labelEn: "Slice + D\u00a0Cream",
      },
      {
        key: "whole",
        price: null,
        labelRu: "Целый торт",
        labelUz: "Butun tort",
        labelEn: "Whole Cake",
      },
    ],
    ru: {
      name: "Сан-Себастьян с D\u00a0Cream",
      subtitle: "Карамелизованный баскский чизкейк с тёплым шоколадом",
      story:
        "Румяная карамельная корочка и сливочно-кремовая середина, которую прямо перед подачей поливают фирменным тёмным шоколадом D\u00a0Cream.",
      tastingNotes: [
        "Сливочный центр баскского сыра",
        "Карамелизованная корочка",
        "Тёплый соус D\u00a0Cream",
      ],
    },
    uz: {
      name: "D\u00a0Cream bilan San-Sebastyan",
      subtitle: "Karamellangan bask chizkeyki iliq D\u00a0Cream shokoladi bilan",
      story:
        "Qizargan karamel qobiqli va ichi ipakdek qaymoqli chizkeyk, ustiga firmaviy D\u00a0Cream shokoladi quyib tortiladi.",
      tastingNotes: [
        "Qaymoqli pishloqli o‘zak",
        "Karamellangan ustki qobiq",
        "Iliq D\u00a0Cream shokoladi",
      ],
    },
    en: {
      name: "San Sebastian & D\u00a0Cream",
      subtitle: "Burnt Basque cheesecake crowned with warm D\u00a0Cream",
      story:
        "Deeply caramelized crust hugging a custardy cream-cheese center, finished with a generous pour of glossy Bika D\u00a0Cream.",
      tastingNotes: [
        "Custardy cream-cheese heart",
        "Caramelized Basque crust",
        "Warm glossy D\u00a0Cream",
      ],
    },
  },
  {
    id: "tarte-tatin",
    category: "cakes",
    displayMode: "featured",
    image: "/images/tarte-tatin.webp",
    vitrineFeatured: true,
    badge: "oldSchool",
    variants: [
      {
        key: "slice",
        price: 30000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 300000,
        labelRu: "Целый тарт",
        labelUz: "Butun tart",
        labelEn: "Whole Tart",
      },
    ],
    ru: {
      name: "Тарт Татен",
      subtitle: "Томлёные карамельные яблоки на тонком хрустящем тесте",
      story:
        "Классический французский перевёрнутый пирог: спелые яблоки томятся в янтарной сливочной карамели на рассыпчатой основе.",
      tastingNotes: [
        "Янтарная сливочная карамель",
        "Тонкое хрустящее тесто",
        "Спелые ароматные яблоки",
      ],
    },
    uz: {
      name: "Tart Taten",
      subtitle: "Yupqa qarsildoq xamirda karamellangan olmali fransuz pirogi",
      story:
        "Mumtoz fransuz retsepti: qahrabo rangli sariyog‘li karamelda pishgan suvli olmalar va nozik qumloq xamir.",
      tastingNotes: [
        "Qahrabo rangli karamel",
        "Yupqa qarsildoq xamir",
        "Xushbo‘y pishgan olmalar",
      ],
    },
    en: {
      name: "Tarte Tatin",
      subtitle: "Amber caramelized apples over crisp buttery pastry",
      story:
        "Classic upside-down French orchard tart with slow-caramelized apples and a delicate golden butter crust.",
      tastingNotes: [
        "Amber butter caramel",
        "Crisp golden crust",
        "Slow-roasted apples",
      ],
    },
  },
  {
    id: "sachertorte",
    category: "cakes",
    displayMode: "featured",
    image: "/images/sacher-marble.webp",
    badge: "oldSchool",
    variants: [
      {
        key: "slice",
        price: 45000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 450000,
        labelRu: "Целый торт",
        labelUz: "Butun tort",
        labelEn: "Whole Cake",
      },
    ],
    ru: {
      name: "Торт Захер",
      subtitle: "Венский шоколадный бисквит, абрикосовая нота и зеркальная глазурь",
      story:
        "Плотный бархатный шоколад, тонкая фруктовая кислинка абрикосового конфитюра и глянцевый тёмный шоколад сверху.",
      tastingNotes: [
        "Венская рецептура",
        "Тонкий абрикосовый слой",
        "Глянцевая тёмная глазурь",
      ],
    },
    uz: {
      name: "Zaxer torti",
      subtitle: "Vena shokoladli biskviti, o‘rik jemli qatlam va yaltiroq glazur",
      story:
        "To‘yingan baxmaldek shokolad, o‘rik jemining mayin nordonligi va ustida silliq qora shokolad qoplamasi.",
      tastingNotes: [
        "Vena uslubidagi retsept",
        "O‘rik konfityuri qatlami",
        "Yaltiroq qora shokolad",
      ],
    },
    en: {
      name: "Sachertorte",
      subtitle: "Viennese chocolate sponge, apricot jam & dark mirror glaze",
      story:
        "Old-world Viennese elegance: dense chocolate crumb balanced by bright apricot preserve beneath crisp dark glaze.",
      tastingNotes: [
        "Viennese chocolate crumb",
        "Bright apricot preserve",
        "Dark chocolate glaze",
      ],
    },
  },
  {
    id: "marble-cake",
    category: "cakes",
    displayMode: "ledger",
    image: "/images/sacher-marble.webp",
    variants: [
      {
        key: "slice",
        price: 50000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 600000,
        labelRu: "Целый торт",
        labelUz: "Butun tort",
        labelEn: "Whole Cake",
      },
    ],
    ru: {
      name: "Мраморный торт",
      subtitle: "Узоры ванильного и шоколадного бисквита со сливочным кремом",
      story:
        "Домашняя классика Bika Bakery — сочные мраморные слои ванили и какао, объединяющие два любимых вкуса в одном ломтике.",
      tastingNotes: [
        "Стручковая ваниль и какао",
        "Сочная мраморная текстура",
        "Нежный крем между слоями",
      ],
    },
    uz: {
      name: "Marmar torti",
      subtitle: "Vanilli va shokoladli biskvit uyg‘unligidagi klassik tort",
      story:
        "Bika Bakery klassikasi: vanil va kakao naqshli mayin biskvit qatlamlari va qaymoqli krem.",
      tastingNotes: [
        "Tabiiy vanil va kakao",
        "Serqatlam marmar tekstura",
        "Mayin qaymoqli krem",
      ],
    },
    en: {
      name: "Marble Cake",
      subtitle: "Swirled vanilla & cocoa sponge with velvety cream",
      story:
        "An atelier favorite pairing fragrant Madagascar vanilla and rich dark cocoa ribbons in plush home-style layers.",
      tastingNotes: [
        "Vanilla & cocoa ribbons",
        "Tender butter sponge",
        "Smooth cream finish",
      ],
    },
  },
  {
    id: "birds-milk",
    category: "cakes",
    displayMode: "ledger",
    image: "/images/napoleon.webp",
    badge: "oldSchool",
    variants: [
      {
        key: "slice",
        price: 35000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 420000,
        labelRu: "Целый торт",
        labelUz: "Butun tort",
        labelEn: "Whole Cake",
      },
    ],
    ru: {
      name: "Птичье молоко",
      subtitle: "Облачное сливочное суфле под тонким хрустом тёмного шоколада",
      story:
        "Любимый вкус из семейных застолий: лёгкое суфле на натуральном агар-агаре и сливочном масле с тонким шоколадным покрытием.",
      tastingNotes: [
        "Нежное суфле на агар-агаре",
        "Хрустящий шоколадный корпус",
        "Воспоминание из детства",
      ],
    },
    uz: {
      name: "Qush suti",
      subtitle: "Qora shokolad qoplamasi ostidagi havorang qaymoqli sufle",
      story:
        "Oilaviy dasturxonlarning sevimli shirinligi: tabiiy agar-agarda tayyorlangan yengil sufle va yupqa shokolad qobig‘i.",
      tastingNotes: [
        "Mayin agar-agar sufle",
        "Qarsildoq shokolad qoplamasi",
        "Bolalik ta’mi",
      ],
    },
    en: {
      name: "Bird's Milk Cake",
      subtitle: "Cloud-light vanilla soufflé encased in crisp dark chocolate",
      story:
        "A beloved nostalgic classic made with whipped vanilla soufflé set on agar-agar under a thin snap of dark chocolate.",
      tastingNotes: [
        "Pillow-soft vanilla soufflé",
        "Crisp dark chocolate coat",
        "True old-school nostalgia",
      ],
    },
  },

  // PASTRIES & COOKIES — 2 unique featured images + 4 ledger items
  {
    id: "poppy-babka",
    category: "pastries",
    displayMode: "featured",
    image: "/images/poppy-babka.webp",
    vitrineFeatured: true,
    badge: "oldSchool",
    variants: [
      {
        key: "slice",
        price: 12000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 60000,
        labelRu: "Целый рулет",
        labelUz: "Butun rulet",
        labelEn: "Whole Loaf",
      },
    ],
    ru: {
      name: "Маковая бабка",
      subtitle: "Плетёный рулет из мягкой сдобы с щедрой маковой начинкой",
      story:
        "Именно та выпечка, за которой возвращаются утром: ароматное сдобное тесто и плотные завитки влажной, насыщенной маковой начинки.",
      tastingNotes: [
        "Мягкое сливочное тесто",
        "Мак с лёгкой ванилью",
        "Порция или целый рулет",
      ],
    },
    uz: {
      name: "Ko‘knorli babka",
      subtitle: "Sersuv ko‘knori qiyomiga boy o‘rama bulochka-rulet",
      story:
        "Ertalabki qahva bilan eng ko‘p tanlanadigan pishiriq: yumshoq sariyog‘li xamir va mo‘l-ko‘l ko‘knori o‘ramlari.",
      tastingNotes: [
        "Yumshoq sariyog‘li xamir",
        "Boy ko‘knori nachinkasi",
        "Bo‘lak yoki butun rulet",
      ],
    },
    en: {
      name: "Poppy Seed Babka",
      subtitle: "Braided tender brioche swirled generously with poppy seed",
      story:
        "Morning vitrine icon: tender butter brioche layered tightly with rich, moist sweet poppy-seed ribbons.",
      tastingNotes: [
        "Tender braided brioche",
        "Generous poppy-seed swirl",
        "Slice or whole loaf",
      ],
    },
  },
  {
    id: "wafer-strawberry",
    category: "pastries",
    displayMode: "featured",
    image: "/images/wafer-cookies.webp",
    badge: "signature",
    variants: [
      {
        key: "strawberry",
        price: null,
        labelRu: "Клубничный шоколад",
        labelUz: "Qulupnayli shokolad",
        labelEn: "Strawberry Choc",
      },
      {
        key: "classic",
        price: null,
        labelRu: "Сливочная классика",
        labelUz: "Qaymoqli klassika",
        labelEn: "Classic Cream",
      },
    ],
    ru: {
      name: "Вафельные трубочки",
      subtitle: "Бельгийский клубничный шоколад, мята и лайм или нежный крем",
      story:
        "Ностальгический хруст тонкой вафли, дополненный нежной сливочной начинкой или ягодным дуэтом бельгийского шоколада, клубничного пюре, мяты и цедры лайма.",
      tastingNotes: [
        "Хрустящая домашняя вафля",
        "Бельгийский клубничный шоколад",
        "Свежая мята и лайм",
      ],
    },
    uz: {
      name: "Vafli naychalar",
      subtitle: "Belgiya qulupnayli shokoladi, yalpiz va laym yoki qaymoqli krem",
      story:
        "Bolalikdagi qarsildoq vafli naychalari — mayin qaymoqli krem yoki qulupnay pyuresi, yalpiz va laymli Belgiya shokoladi bilan.",
      tastingNotes: [
        "Qarsildoq uy vaflisi",
        "Qulupnayli Belgiya shokoladi",
        "Barra yalpiz va laym",
      ],
    },
    en: {
      name: "Artisan Wafer Rolls",
      subtitle: "Belgian strawberry chocolate, mint & lime or velvety cream",
      story:
        "Paper-crisp childhood wafer tubes filled with soft cream or finished in strawberry Belgian chocolate with fresh mint and lime zest.",
      tastingNotes: [
        "Paper-crisp golden wafer",
        "Belgian strawberry chocolate",
        "Fresh mint & lime finish",
      ],
    },
  },
  {
    id: "cinnamon-babka",
    category: "pastries",
    displayMode: "ledger",
    image: "/images/poppy-babka.webp",
    badge: "oldSchool",
    variants: [
      {
        key: "slice",
        price: 12000,
        labelRu: "Порция",
        labelUz: "Bo‘lak",
        labelEn: "Slice",
      },
      {
        key: "whole",
        price: 60000,
        labelRu: "Целый рулет",
        labelUz: "Butun rulet",
        labelEn: "Whole Loaf",
      },
    ],
    ru: {
      name: "Бабка с корицей",
      subtitle: "Тёплый аромат цейлонской корицы и сливочного масла",
      story:
        "Мягкий рулет с карамелизованной корицей, который идеально раскрывается рядом с утренним капучино или четверговым кофе.",
      tastingNotes: [
        "Ароматная корица",
        "Карамельные завитки",
        "Нежный мякиш",
      ],
    },
    uz: {
      name: "Dolchinli babka",
      subtitle: "Xushbo‘y dolchin va sariyog‘ bilan pishirilgan yumshoq rulet",
      story:
        "Karamellangan dolchin qatlamlariga ega mayin rulet — kapuchino bilan ajoyib juftlik.",
      tastingNotes: [
        "Xushbo‘y dolchin",
        "Karamelli o‘ramlar",
        "Mayin xamir",
      ],
    },
    en: {
      name: "Cinnamon Babka",
      subtitle: "Warm swirled brioche layered with butter & spiced cinnamon",
      story:
        "Fragrant cinnamon-sugar ribbons folded into soft butter dough, baked golden for morning coffee pairings.",
      tastingNotes: [
        "Warm Ceylon cinnamon",
        "Caramelized sugar swirls",
        "Feather-soft crumb",
      ],
    },
  },
  {
    id: "hazelnut-cookie",
    category: "pastries",
    displayMode: "ledger",
    image: "/images/wafer-cookies.webp",
    variants: [
      {
        key: "oat-hazelnut",
        price: 10000,
        labelRu: "Овсяное с фундуком",
        labelUz: "Suli va findiqli",
        labelEn: "Oat & Hazelnut",
      },
      {
        key: "sea-salt",
        price: null,
        labelRu: "Шоколад и морская соль",
        labelUz: "Shokolad va dengiz tuzi",
        labelEn: "Choc & Sea Salt",
      },
    ],
    ru: {
      name: "Фирменное печенье",
      subtitle: "Хрустящие края, мягкий центр, фундук, шоколад и морская соль",
      story:
        "Выбирайте классическое овсяное печенье с фундуком и шоколадом или насыщенное печенье с тягучей шоколадной сердцевиной и щепоткой морской соли.",
      tastingNotes: [
        "Хрустящая золотистая корочка",
        "Фундук и грецкий орех",
        "Щепотка морской соли",
      ],
    },
    uz: {
      name: "Firmaviy pechenye",
      subtitle: "Qarsildoq chetlar, yumshoq o‘zak, findiq, shokolad va dengiz tuzi",
      story:
        "Suli yormasi va findiqli klassik pechenye yoki erigan shokoladli o‘zak va dengiz tuzi sepilgan maxsus versiyani tanlang.",
      tastingNotes: [
        "Qarsildoq chetlar",
        "Findiq va shokolad",
        "Dengiz tuzi aksenti",
      ],
    },
    en: {
      name: "Signature Atelier Cookies",
      subtitle: "Crisp edges, soft center with hazelnut, chocolate & sea salt",
      story:
        "Available in our classic oat-hazelnut bake or molten chocolate-hazelnut centers dusted lightly with flaky sea salt.",
      tastingNotes: [
        "Crisp golden edge",
        "Roasted hazelnut & cocoa",
        "Flaky sea salt lift",
      ],
    },
  },
  {
    id: "pistachio-kartoshka",
    category: "pastries",
    displayMode: "ledger",
    image: "/images/sacher-marble.webp",
    variants: [
      {
        key: "piece",
        price: 35000,
        labelRu: "1 шт.",
        labelUz: "1 dona",
        labelEn: "1 pc",
      },
    ],
    ru: {
      name: "Фисташковая «Картошка»",
      subtitle: "Любимое пирожное детства в деликатной фисташковой трактовке",
      story:
        "Плотная бархатная текстура бисквитной крошки с кремом и натуральной фисташкой — маленький ритуал удовольствия к чаю.",
      tastingNotes: [
        "Натуральная фисташка",
        "Бархатная текстура",
        "Порционный формат",
      ],
    },
    uz: {
      name: "Pistali «Kartoshka»",
      subtitle: "Bolalikdagi sevimli shirinlikning nozik pistali talqini",
      story:
        "Tabiiy pista va mayin krem bilan tayyorlangan baxmaldek pirojniy — choy va qahva yoniga ajoyib qo‘shimcha.",
      tastingNotes: [
        "Tabiiy pista",
        "Baxmaldek tekstura",
        "Ixcham porsiya",
      ],
    },
    en: {
      name: "Pistachio Kartoshka",
      subtitle: "Velvety heritage truffle pastry elevated with pistachio",
      story:
        "A refined take on the nostalgic biscuit-cream truffle finished with roasted green pistachio.",
      tastingNotes: [
        "Roasted pistachio",
        "Velvety cocoa heart",
        "Bite-size classic",
      ],
    },
  },
  {
    id: "natural-zephyr",
    category: "pastries",
    displayMode: "ledger",
    image: "/images/meringue-cake.webp",
    variants: [
      {
        key: "100g",
        price: 18000,
        labelRu: "100 г",
        labelUz: "100 g",
        labelEn: "100 g",
      },
      {
        key: "1kg",
        price: 156000,
        labelRu: "1 кг коробка",
        labelUz: "1 kg quti",
        labelEn: "1 kg box",
      },
    ],
    ru: {
      name: "Натуральный зефир",
      subtitle: "Воздушный домашний зефир на фруктовом пюре и агаре",
      story:
        "Лёгкий, нежный и не приторный зефир ручной отсадки в фирменной белой коробке с розовым мазком.",
      tastingNotes: [
        "Фруктовое пюре",
        "Лёгкая кислинка",
        "Упаковка 100 г или 1 кг",
      ],
    },
    uz: {
      name: "Tabiiy zefir",
      subtitle: "Mevali pyure va agar-agarda tayyorlangan havorang uy zefiri",
      story:
        "Yengil, shirinligi me’yorida va Bika’ning pushti cho‘tka izli firmaviy qutisiga chiroyli qadoqlangan zefir.",
      tastingNotes: [
        "Tabiiy meva pyuresi",
        "Yengil nordonlik",
        "100 g yoki 1 kg quti",
      ],
    },
    en: {
      name: "Natural Hand-Piped Zephyr",
      subtitle: "Airy fruit-purée & agar confection packed in Bika boxes",
      story:
        "Light, floral, lightly tart artisanal zephyr piped by hand and available by the 100 g treat or 1 kg gift box.",
      tastingNotes: [
        "Real fruit purée",
        "Cloud-light bounce",
        "Gift-ready Bika box",
      ],
    },
  },

  // BAR & COFFEE — 2 unique featured images + 4 ledger items
  {
    id: "leopard-coffee",
    category: "bar",
    displayMode: "featured",
    image: "/images/leopard-coffee.webp",
    badge: "thursday",
    variants: [
      {
        key: "thursday",
        price: null,
        labelRu: "По четвергам",
        labelUz: "Payshanba kuni",
        labelEn: "Thursdays",
      },
    ],
    ru: {
      name: "Леопардовый кофе с корицей",
      subtitle: "Фирменный четверговый ритуал во всех филиалах Bika Bakery",
      story:
        "Каждый четверг бариста ателье посыпают молочную пенку ароматной корицей в узнаваемом леопардовом рисунке — маленькая доза дофамина среди недели.",
      tastingNotes: [
        "Только по четвергам",
        "Пряная корица",
        "Во всех 8 локациях",
      ],
    },
    uz: {
      name: "Dolchinli leopard qahva",
      subtitle: "Har payshanba barcha Bika Bakery filiallarida o‘zgacha marosim",
      story:
        "Har payshanba baristalarimiz qahva ko‘pigiga xushbo‘y dolchin bilan leopard naqshini tushiradilar — hafta o‘rtasidagi kichik zavq.",
      tastingNotes: [
        "Faqat payshanba kunlari",
        "Xushbo‘y dolchin",
        "Barcha 8 nuqtada",
      ],
    },
    en: {
      name: "Leopard Cinnamon Coffee",
      subtitle: "Our signature Thursday ritual across every Bika Bakery branch",
      story:
        "Every Thursday, baristas dust silky micro-foam with spiced cinnamon in a playful leopard print — a midweek dose of joy.",
      tastingNotes: [
        "Thursdays only",
        "Spiced cinnamon print",
        "All 8 Tashkent spots",
      ],
    },
  },
  {
    id: "marie-antoinette-tea",
    category: "bar",
    displayMode: "featured",
    image: "/images/atelier-catering.webp",
    variants: [
      {
        key: "250ml",
        price: 25000,
        labelRu: "250 мл",
        labelUz: "250 ml",
        labelEn: "250 ml",
      },
      {
        key: "500ml",
        price: 40000,
        labelRu: "500 мл",
        labelUz: "500 ml",
        labelEn: "500 ml",
      },
    ],
    ru: {
      name: "Авторский чай · «Мария-Антуанетта»",
      subtitle: "Жасмин, гречишный чай или фирменная цветочная композиция",
      story:
        "Ароматные чайные сборы на выбор: гречишный, жасминовый или фирменный чай «Мария-Антуанетта» для неспешных разговоров.",
      tastingNotes: [
        "«Мария-Антуанетта»",
        "Гречишный / жасминовый",
        "250 мл или 500 мл",
      ],
    },
    uz: {
      name: "Mualliflik choyi · «Mariya-Antuanetta»",
      subtitle: "Yasmin, grechixa choyi yoki gulli mualliflik aralashmasi",
      story:
        "Shoshilmasdan suhbatlashish uchun tanlangan choylar: grechixa choyi, yasmin yoki firmaviy «Mariya-Antuanetta».",
      tastingNotes: [
        "«Mariya-Antuanetta»",
        "Grechixa / yasmin",
        "250 ml yoki 500 ml",
      ],
    },
    en: {
      name: "Author's Tea · Marie Antoinette",
      subtitle: "Buckwheat, jasmine, or signature floral tea infusion",
      story:
        "Steeped to order — choose between roasted buckwheat tea, fragrant jasmine, or our salon-signature Marie Antoinette blend.",
      tastingNotes: [
        "Marie Antoinette blend",
        "Buckwheat or jasmine",
        "250 ml or 500 ml",
      ],
    },
  },
  {
    id: "strawberry-latte",
    category: "bar",
    displayMode: "ledger",
    image: "/images/leopard-coffee.webp",
    badge: "seasonal",
    variants: [
      {
        key: "bar",
        price: null,
        labelRu: "Сезонный бар",
        labelUz: "Mavsumiy bar",
        labelEn: "Seasonal Bar",
      },
    ],
    ru: {
      name: "Земляничный латте",
      subtitle: "Бархатная сливочная текстура с ароматом спелой земляники",
      story:
        "Нежно-розовый напиток из барной карты: кремовый баланс молока, эспрессо и ярких ягодных нот.",
      tastingNotes: [
        "Ароматная земляника",
        "Шёлковое молоко",
        "Барное меню Bika",
      ],
    },
    uz: {
      name: "Yovvoyi qulupnayli latte",
      subtitle: "Pishgan qulupnay ta’mi bilan mayin qaymoqli ichimlik",
      story:
        "Bar menyusining eng nafis ichimliklaridan biri: qaymoqli sut, espresso va yorqin rezavor ifori.",
      tastingNotes: [
        "Xushbo‘y qulupnay",
        "Ipakdek sut ko‘pigi",
        "Bika bar menyusi",
      ],
    },
    en: {
      name: "Wild Strawberry Latte",
      subtitle: "Velvety cream texture infused with fragrant berry notes",
      story:
        "Blush-pink signature pour blending silky steamed milk, delicate espresso, and lush wild strawberry sweetness.",
      tastingNotes: [
        "Wild strawberry purée",
        "Silky crema",
        "Seasonal bar favorite",
      ],
    },
  },
  {
    id: "cappuccino-latte",
    category: "bar",
    displayMode: "ledger",
    image: "/images/leopard-coffee.webp",
    variants: [
      {
        key: "regular",
        price: 27000,
        labelRu: "250–300 мл",
        labelUz: "250–300 ml",
        labelEn: "Regular",
      },
      {
        key: "large",
        price: 32000,
        labelRu: "500 мл",
        labelUz: "500 ml",
        labelEn: "Large 500 ml",
      },
    ],
    ru: {
      name: "Капучино / Латте",
      subtitle: "Классика кофейни на 100% арабике для утренних десертов",
      story:
        "Плотный баланс эспрессо и сладкой молочной пенки в фирменных стаканчиках с розовыми круассанами.",
      tastingNotes: [
        "Мягкая обжарка",
        "Шёлковая пенка",
        "250–300 мл или 500 мл",
      ],
    },
    uz: {
      name: "Kapuchino / Latte",
      subtitle: "Ertalabki pishiriqlar uchun klassik muvozanatli qahva",
      story:
        "Pushti kruassan rasmli stakanlarda tortiladigan xushbo‘y espresso va shirin sut ko‘pigi uyg‘unligi.",
      tastingNotes: [
        "Yumshoq qovurish",
        "Mayin sut ko‘pigi",
        "O‘rta yoki katta hajm",
      ],
    },
    en: {
      name: "Cappuccino / Latte",
      subtitle: "Classic espresso & sweet micro-foam brewed for every slice",
      story:
        "Balanced daily espresso poured in Bika's signature pink-croissant cups, tailored to pair with Napoleon or Babka.",
      tastingNotes: [
        "Balanced roast",
        "Silky micro-foam",
        "Regular or 500 ml",
      ],
    },
  },
  {
    id: "americano",
    category: "bar",
    displayMode: "ledger",
    image: "/images/leopard-coffee.webp",
    variants: [
      {
        key: "single",
        price: 25000,
        labelRu: "130 мл",
        labelUz: "130 ml",
        labelEn: "130 ml",
      },
      {
        key: "double",
        price: 28000,
        labelRu: "160 мл",
        labelUz: "160 ml",
        labelEn: "160 ml",
      },
    ],
    ru: {
      name: "Американо",
      subtitle: "Чистый вкус эспрессо с орехово-шоколадным профилем",
      story:
        "Идеально подчёркивает сложную сладость D-Cake, Захера или маковой бабки.",
      tastingNotes: [
        "Шоколадный профиль",
        "Чистая горчинка",
        "130 мл или 160 мл",
      ],
    },
    uz: {
      name: "Amerikano",
      subtitle: "Yong‘oq va kakao ohangli toza espresso ta’mi",
      story:
        "D-Cake, Zaxer yoki ko‘knorli babkaning shirinligini a’lo darajada ochib beradi.",
      tastingNotes: [
        "Shokolad ohanglari",
        "Toza ta’m",
        "130 ml yoki 160 ml",
      ],
    },
    en: {
      name: "Americano",
      subtitle: "Clean, chocolate-forward espresso cut for rich cakes",
      story:
        "Crisp black coffee roasted to balance the richness of D-Cake, Sachertorte, and Poppy Seed Babka.",
      tastingNotes: [
        "Dark cocoa aroma",
        "Crisp clean finish",
        "130 ml or 160 ml",
      ],
    },
  },
  {
    id: "berry-mors",
    category: "bar",
    displayMode: "ledger",
    image: "/images/leopard-coffee.webp",
    variants: [
      {
        key: "300ml",
        price: 20000,
        labelRu: "300 мл",
        labelUz: "300 ml",
        labelEn: "300 ml",
      },
      {
        key: "500ml",
        price: 30000,
        labelRu: "500 мл",
        labelUz: "500 ml",
        labelEn: "500 ml",
      },
    ],
    ru: {
      name: "Ягодный / Клюквенный морс",
      subtitle: "Освежающий морс из лесных ягод и клюквы собственного приготовления",
      story:
        "Натуральный прохладный напиток с приятной ягодной кислинкой без лишнего сахара.",
      tastingNotes: [
        "Натуральные ягоды",
        "Освежающая кислинка",
        "300 мл или 500 мл",
      ],
    },
    uz: {
      name: "Rezavorli / Klyukvali mors",
      subtitle: "O‘zimiz tayyorlagan tetiklashtiruvchi tabiiy rezavor morsi",
      story:
        "Ortiqcha shakarsiz, yoqimli nordon ta’mga ega salqin va foydali ichimlik.",
      tastingNotes: [
        "Tabiiy rezavorlar",
        "Yoqimli nordonlik",
        "300 ml yoki 500 ml",
      ],
    },
    en: {
      name: "House Berry / Cranberry Mors",
      subtitle: "Chilled house-pressed berry & tart cranberry infusion",
      story:
        "Crisp, lightly sweetened in-house fruit mors made from whole berries and tart cranberries.",
      tastingNotes: [
        "Pressed wild berries",
        "Tart cranberry finish",
        "300 ml or 500 ml",
      ],
    },
  },

  // SAVORY & HEALTHY — 2 unique featured images
  {
    id: "balanced-salad",
    category: "savory",
    displayMode: "featured",
    image: "/images/balanced-salad.webp",
    badge: "protein",
    macros: {
      ru: "390 ккал · Б 32 г · Ж 16 г · У 30 г",
      uz: "390 kkal · O 32 g · Y 16 g · U 30 g",
      en: "390 kcal · P 32 g · F 16 g · C 30 g",
    },
    variants: [
      {
        key: "bowl",
        price: null,
        labelRu: "Порция · 390 ккал",
        labelUz: "Porsiya · 390 kkal",
        labelEn: "Bowl · 390 kcal",
      },
    ],
    ru: {
      name: "Сбалансированный салат Bika",
      subtitle: "Куриное филе, бурый рис, запечённая тыква, брокколи и эдамаме",
      story:
        "Полноценный лёгкий обед в кофейне перед любимым десертом: куриное филе, бурый рис, сладкая печёная тыква, брокколи, бобы эдамаме и свежие овощи с точным КБЖУ.",
      tastingNotes: [
        "Куриное филе и бурый рис",
        "Тыква, брокколи и эдамаме",
        "390 ккал | Б 32 · Ж 16 · У 30",
      ],
    },
    uz: {
      name: "Muvozanatli Bika salati",
      subtitle: "Tovuq filesi, qo‘ng‘ir guruch, pishirilgan qovoq, brokkoli va edamame",
      story:
        "Shirinlikdan oldin yengil va to‘yimli tushlik: tovuq filesi, qo‘ng‘ir guruch, pechda pishirilgan qovoq, brokkoli, edamame va barra sabzavotlar.",
      tastingNotes: [
        "Tovuq filesi va qo‘ng‘ir guruch",
        "Qovoq, brokkoli, edamame",
        "390 kkal | O 32 · Y 16 · U 30",
      ],
    },
    en: {
      name: "Bika Balanced Salad",
      subtitle: "Chicken fillet, brown rice, roasted pumpkin, broccoli & edamame",
      story:
        "Our mindful café bowl crafted with verified nutrition — tender chicken fillet, nutty brown rice, sweet roasted pumpkin, broccoli, edamame, and crisp greens.",
      tastingNotes: [
        "Chicken & brown rice",
        "Roasted pumpkin & edamame",
        "390 kcal · P 32g · F 16g · C 30g",
      ],
    },
  },
  {
    id: "guacamole-toast",
    category: "savory",
    displayMode: "featured",
    image: "/images/guacamole-toast.webp",
    variants: [
      {
        key: "serving",
        price: null,
        labelRu: "Без глютена",
        labelUz: "Glyutensiz non",
        labelEn: "Gluten-free",
      },
    ],
    ru: {
      name: "Гуакамоле тост (без глютена)",
      subtitle: "Спелый гуакамоле на авторском безглютеновом хлебе",
      story:
        "Нежное пюре спелого авокадо с соком лайма и зеленью на поджаренном ломтике безглютенового хлеба.",
      tastingNotes: [
        "Безглютеновый хлеб",
        "Спелый гуакамоле",
        "Утренний бранч",
      ],
    },
    uz: {
      name: "Guakamole tost (glyutensiz)",
      subtitle: "Pishgan avokado guakamolesi glyutensiz nonda",
      story:
        "Laym sharbati va ko‘katlar bilan tayyorlangan mayin avokado guakamolesi qovurilgan glyutensiz non bo‘lagida.",
      tastingNotes: [
        "Glyutensiz non",
        "Yangi avokado guakamolesi",
        "Yengil nonushta",
      ],
    },
    en: {
      name: "Gluten-Free Guacamole Toast",
      subtitle: "Creamy fresh avocado guacamole on toasted gluten-free bread",
      story:
        "Bright, sunlit morning staple — smashed ripe avocado with lime zest on crusty artisan gluten-free bread.",
      tastingNotes: [
        "Gluten-free artisan bread",
        "Fresh lime guacamole",
        "All-day café brunch",
      ],
    },
  },
];

// 3D Cake Atelier Presets — 6 balanced recipes (3 rows × 2 cols, zero orphan!)
export type AtelierToppingStyle =
  | "drip"
  | "flaky"
  | "swirl"
  | "mirror"
  | "clouds"
  | "meringue";

export interface AtelierRecipe {
  id: string;
  image: string;
  spongeHex: string;
  creamHex: string;
  glazeHex: string;
  toppingStyle: AtelierToppingStyle;
  slicePrice: number | null;
  wholePrice: number | null;
  ru: { name: string; note: string };
  uz: { name: string; note: string };
  en: { name: string; note: string };
}

export const ATELIER_RECIPES: AtelierRecipe[] = [
  {
    id: "d-cake",
    image: "/images/d-cake.webp",
    spongeHex: "#361D17",
    creamHex: "#5A2F24",
    glazeHex: "#20100D",
    toppingStyle: "drip",
    slicePrice: 35000,
    wholePrice: 335000,
    ru: {
      name: "D-Cake · D\u00a0Cream",
      note: "Бисквит тёмного какао и шёлковый ганаш D\u00a0Cream",
    },
    uz: {
      name: "D-Cake · D\u00a0Cream",
      note: "To‘q kakao biskviti va ipakdek D\u00a0Cream ganashi",
    },
    en: {
      name: "D-Cake · D\u00a0Cream",
      note: "Velvet cocoa sponge finished in signature D\u00a0Cream",
    },
  },
  {
    id: "napoleon",
    image: "/images/napoleon.webp",
    spongeHex: "#D9AC72",
    creamHex: "#FFF5E6",
    glazeHex: "#F5DFC0",
    toppingStyle: "flaky",
    slicePrice: 45000,
    wholePrice: 600000,
    ru: {
      name: "Наполеон · Классика",
      note: "Тончайшие слоёные коржи и заварной ванильный крем",
    },
    uz: {
      name: "Napoleon · Klassika",
      note: "Qarsildoq yupqa korjlar va mayin vanil kremi",
    },
    en: {
      name: "Napoleon · Heritage",
      note: "Crisp caramelized pastry layers with vanilla custard",
    },
  },
  {
    id: "marble",
    image: "/images/sacher-marble.webp",
    spongeHex: "#EDD2B3",
    creamHex: "#FBF3EB",
    glazeHex: "#592D21",
    toppingStyle: "swirl",
    slicePrice: 50000,
    wholePrice: 600000,
    ru: {
      name: "Мраморный торт",
      note: "Узоры ванили и какао в нежном сливочном креме",
    },
    uz: {
      name: "Marmar torti",
      note: "Vanil va kakao naqshlari qaymoqli krem bilan",
    },
    en: {
      name: "Marble Layer Cake",
      note: "Swirled vanilla & cocoa crumb with velvety cream",
    },
  },
  {
    id: "sacher",
    image: "/images/sacher-marble.webp",
    spongeHex: "#3C1E18",
    creamHex: "#D17B3A",
    glazeHex: "#1D0E0C",
    toppingStyle: "mirror",
    slicePrice: 45000,
    wholePrice: 450000,
    ru: {
      name: "Торт Захер",
      note: "Шоколадный корж, абрикосовый слой и зеркальная глазурь",
    },
    uz: {
      name: "Zaxer torti",
      note: "Vena shokoladi, o‘rik qatlami va yaltiroq glazur",
    },
    en: {
      name: "Sachertorte",
      note: "Austrian chocolate crumb with apricot mirror glaze",
    },
  },
  {
    id: "birds-milk",
    image: "/images/napoleon.webp",
    spongeHex: "#DFB074",
    creamHex: "#FFFDF9",
    glazeHex: "#2B1713",
    toppingStyle: "clouds",
    slicePrice: 35000,
    wholePrice: 420000,
    ru: {
      name: "Птичье молоко",
      note: "Воздушное суфле на агар-агаре в хрустящем шоколаде",
    },
    uz: {
      name: "Qush suti",
      note: "Havorang agar-agar sufle va qarsildoq shokolad",
    },
    en: {
      name: "Bird's Milk Soufflé",
      note: "Feather-light vanilla soufflé under crisp dark cocoa",
    },
  },
  {
    id: "meringue",
    image: "/images/meringue-cake.webp",
    spongeHex: "#FBF1E4",
    creamHex: "#FFFDFB",
    glazeHex: "#F5DFE4",
    toppingStyle: "meringue",
    slicePrice: null,
    wholePrice: null,
    ru: {
      name: "Меренговый с ягодами",
      note: "Хрустящая меренга, сливочный крем и свежие ягоды",
    },
    uz: {
      name: "Merengali · Rezavorlar",
      note: "Qarsildoq merenga, qaymoqli krem va barra rezavorlar",
    },
    en: {
      name: "Berry Meringue Torte",
      note: "Crisp fluted meringue, mascarpone & fresh berries",
    },
  },
];

export type AtelierFormatId = "tasting" | "classic" | "celebration";

export interface AtelierFormat {
  id: AtelierFormatId;
  tiers: number;
  ru: { label: string; desc: string };
  uz: { label: string; desc: string };
  en: { label: string; desc: string };
}

export const ATELIER_FORMATS: AtelierFormat[] = [
  {
    id: "tasting",
    tiers: 1,
    ru: { label: "Дегустация (4 порции)", desc: "4 ломтика на выбор" },
    uz: { label: "Degustatsiya (4 bo‘lak)", desc: "4 ta porsiya to‘plami" },
    en: { label: "Tasting Platter (4 slices)", desc: "4 sculpted slices" },
  },
  {
    id: "classic",
    tiers: 1,
    ru: { label: "Целый классический", desc: "Стандартный торт ателье" },
    uz: { label: "Butun klassik tort", desc: "Atelye standarti" },
    en: { label: "Classic Whole Cake", desc: "Standard atelier size" },
  },
  {
    id: "celebration",
    tiers: 2,
    ru: { label: "Праздничный 2 яруса", desc: "Индивидуальный расчёт" },
    uz: { label: "Bayramona 2 qavatli", desc: "Individual hisob" },
    en: { label: "Celebration 2-Tier", desc: "Custom quote" },
  },
];

export interface AtelierTouch {
  id: string;
  price: number | null;
  ru: { name: string; tag: string };
  uz: { name: string; tag: string };
  en: { name: string; tag: string };
}

export const ATELIER_TOUCHES: AtelierTouch[] = [
  {
    id: "pink-box",
    price: 0,
    ru: { name: "Коробка с розовым мазком", tag: "Включено" },
    uz: { name: "Pushti cho‘tkali Bika qutisi", tag: "Kiritilgan" },
    en: { name: "Bika Pink Brushstroke Box", tag: "Included" },
  },
  {
    id: "card",
    price: 0,
    ru: { name: "Подписанная открытка", tag: "Включено" },
    uz: { name: "Imzoli tabriknoma", tag: "Kiritilgan" },
    en: { name: "Handwritten Atelier Card", tag: "Included" },
  },
  {
    id: "zephyr-100",
    price: 18000,
    ru: { name: "Добавить 100 г зефира", tag: "+18 000 сум" },
    uz: { name: "100 g tabiiy zefir", tag: "+18 000 so‘m" },
    en: { name: "Add 100 g Natural Zephyr", tag: "+18 000 UZS" },
  },
  {
    id: "poppy-babka",
    price: 60000,
    ru: { name: "Целая маковая бабка", tag: "+60 000 сум" },
    uz: { name: "Butun ko‘knorli babka", tag: "+60 000 so‘m" },
    en: { name: "Whole Poppy Seed Babka", tag: "+60 000 UZS" },
  },
];

export function computeAtelierPricing(
  recipe: AtelierRecipe,
  formatId: AtelierFormatId,
  touchIds: string[]
): {
  total: number | null;
  basePrice: number | null;
  addonsTotal: number;
} {
  const addonsTotal = touchIds.reduce((sum, id) => {
    const found = ATELIER_TOUCHES.find((t) => t.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  if (formatId === "celebration") {
    return { total: null, basePrice: null, addonsTotal };
  }

  const basePrice =
    formatId === "tasting"
      ? recipe.slicePrice !== null
        ? recipe.slicePrice * 4
        : null
      : recipe.wholePrice;

  if (basePrice === null) {
    return { total: null, basePrice: null, addonsTotal };
  }

  return {
    total: basePrice + addonsTotal,
    basePrice,
    addonsTotal,
  };
}
