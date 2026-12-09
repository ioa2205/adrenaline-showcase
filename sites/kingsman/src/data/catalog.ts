// Product copy, written from the stock names with the glossary (never shown raw).
// Prices, sizes and stock come from the dated snapshot: src/data/snapshot.generated.json.
import snapshot from "./snapshot.generated.json";
import photoMeta from "./photos.generated.json";
import type { L10n, Line } from "./brand";

export type Family =
  | "suits"
  | "blazers"
  | "trousers"
  | "knitwear"
  | "outerwear"
  | "leather"
  | "footwear"
  | "tracksuits"
  | "sneakers"
  | "tees"
  | "layers";

export type Placement = "figure" | "rail" | "turntable" | "shoes" | "sport";

export type Photo = {
  src: string;
  w: number;
  h: number;
  tone: string;
  kind: "white" | "chalk" | "figure" | "detail" | "studio";
  box?: { top: number; bottom: number; left: number; right: number; collar: number };
};

export type Product = {
  id: number;
  sku: string;
  line: Line;
  family: Family;
  placement: Placement;
  name: L10n;
  colour: L10n;
  composition?: L10n; // unknown → omitted
  details: L10n[];
  drop?: number;
  price: number | null; // null → TODO, not orderable
  sizes: { size: string; stock: number }[];
  photos: Photo[];
};

type Copy = {
  placement: Placement;
  name: L10n;
  colour: L10n;
  composition?: L10n;
  details?: L10n[];
  drop?: number;
  /** Photo indexes in display order (some frames dropped, e.g. logo-heavy). */
  order?: number[];
};

const c = (ru: string, uz: string, en: string): L10n => ({ ru, uz, en });

// Shared vocabulary
const COL = {
  black: c("чёрный", "qora", "black"),
  grey: c("серый", "kulrang", "grey"),
  navy: c("тёмно-синий", "to‘q ko‘k", "navy"),
  beige: c("бежевый", "bej", "beige"),
  brown: c("коричневый", "jigarrang", "brown"),
  taupe: c("серо-бежевый", "kulrang-bej", "taupe"),
  olive: c("оливковый", "zaytun rang", "olive"),
};
const D = {
  drop6: c("Дроп 6", "Drop 6", "6 Drop"),
  standCollar: c("Воротник-стойка", "Tik yoqa", "Stand collar"),
  hood: c("Капюшон", "Kapyushon", "Hood"),
  zip: c("Молния", "Zamok", "Zip front"),
  lug: c("Протекторная подошва", "Protektorli taglik", "Lug sole"),
  brogue: c("Перфорация броги", "Brogi perforatsiyasi", "Brogue perforation"),
  laced: c("Шнуровка", "Bog‘ichli", "Laced"),
  fleece: c("Флис", "Flis", "Fleece"),
  shell: c("Водоотталкивающая плащёвка", "Suv o‘tkazmaydigan plashovka", "Water-repellent shell"),
  membrane: c("Мембрана", "Membrana", "Membrane"),
  longSleeve: c("Длинный рукав", "Uzun yeng", "Long sleeves"),
};
const WOOL100 = c("100% шерсть", "100% jun", "100% wool");
const WOOL_ACR = c("50% шерсть, 50% акрил", "50% jun, 50% akril", "50% wool, 50% acrylic");
const COTTON = c("Хлопок", "Paxta", "Cotton");

const COPY: Record<number, Copy> = {
  // ── Classic · suits (on the figure) ──
  2352: {
    placement: "figure",
    name: c("Костюм из вискозы со стрейчем", "Streychli viskoza kostyum", "Stretch viscose suit"),
    colour: COL.black,
    composition: c("65% вискоза, 30% полиэстер, 5% эластан", "65% viskoza, 30% poliester, 5% elastan", "65% viscose, 30% polyester, 5% elastane"),
    details: [c("Пиджак и брюки", "Pidjak va shim", "Jacket and trousers"), D.drop6],
    drop: 6,
  },
  2350: {
    placement: "figure",
    name: c("Костюм с крючком на поясе", "Beli metall ilgakli kostyum", "Suit with a metal waist hook"),
    colour: COL.grey,
    composition: c("69% полиэстер, 28% вискоза, 3% эластан", "69% poliester, 28% viskoza, 3% elastan", "69% polyester, 28% viscose, 3% elastane"),
    details: [c("Металлический крючок на поясе брюк", "Shim belida metall ilgak", "Metal hook on the trouser waist"), D.drop6],
    drop: 6,
  },
  2280: {
    placement: "figure",
    name: c("Костюм с капюшоном", "Kapyushonli kostyum", "Hooded suit"),
    colour: COL.navy,
    composition: c("67% полиэстер, 17% вискоза, 11% нейлон, 5% эластан", "67% poliester, 17% viskoza, 11% neylon, 5% elastan", "67% polyester, 17% viscose, 11% nylon, 5% elastane"),
    details: [c("Пиджак с капюшоном", "Kapyushonli pidjak", "Hooded jacket"), c("Брюки на кулиске", "Beli bog‘ichli shim", "Drawstring trousers"), D.drop6],
    drop: 6,
  },
  2277: {
    placement: "figure",
    name: c("Костюм с капюшоном", "Kapyushonli kostyum", "Hooded suit"),
    colour: COL.beige,
    composition: c("67% полиэстер, 17% вискоза, 11% нейлон, 5% эластан", "67% poliester, 17% viskoza, 11% neylon, 5% elastan", "67% polyester, 17% viscose, 11% nylon, 5% elastane"),
    details: [c("Пиджак с капюшоном", "Kapyushonli pidjak", "Hooded jacket"), c("Брюки на кулиске", "Beli bog‘ichli shim", "Drawstring trousers"), D.drop6],
    drop: 6,
  },
  2205: {
    placement: "figure",
    name: c("Классические брюки", "Klassik shim", "Classic trousers"),
    colour: COL.navy,
    composition: c("69% полиэстер, 28% вискоза, 3% эластан", "69% poliester, 28% viskoza, 3% elastan", "69% polyester, 28% viscose, 3% elastane"),
    details: [c("Задний карман на пуговице", "Tugmali orqa cho‘ntak", "Buttoned back pocket")],
  },
  51: {
    placement: "figure",
    name: c("Джинсы прямого кроя", "To‘g‘ri bichimli jinsi", "Straight-leg jeans"),
    colour: c("тёмный индиго", "to‘q indigo", "dark indigo"),
    details: [c("Пять карманов", "Besh cho‘ntak", "Five pockets"), c("Нашивка Kingsman на поясе", "Belida Kingsman yorlig‘i", "Kingsman patch at the waist")],
    order: [0, 1, 2, 3],
  },

  // ── Classic · the rail ──
  2313: {
    placement: "rail",
    name: c("Шерстяной пиджак со съёмной вставкой", "Yechiladigan qistirmali jun pidjak", "Wool blazer, detachable insert"),
    colour: COL.brown,
    composition: WOOL100,
    details: [c("Съёмная вставка на молнии", "Zamokli yechiladigan qistirma", "Detachable zip insert"), D.drop6],
    drop: 6,
  },
  2312: {
    placement: "rail",
    name: c("Шерстяной пиджак со съёмной вставкой", "Yechiladigan qistirmali jun pidjak", "Wool blazer, detachable insert"),
    colour: COL.beige,
    composition: WOOL100,
    details: [c("Съёмная вставка на молнии", "Zamokli yechiladigan qistirma", "Detachable zip insert"), D.drop6],
    drop: 6,
  },
  2307: {
    placement: "rail",
    name: c("Пиджак в клетку со стёганой вставкой", "Qavima qistirmali katak pidjak", "Checked blazer, quilted insert"),
    colour: COL.navy,
    composition: WOOL100,
    details: [c("Съёмная стёганая вставка из плащёвки", "Yechiladigan qavima plashovka qistirma", "Detachable quilted shell insert"), D.drop6],
    drop: 6,
  },
  2348: {
    placement: "rail",
    name: c("Брюки с клапаном на заднем кармане", "Orqa cho‘ntagi klapanli shim", "Trousers, flap back pocket"),
    colour: COL.grey,
    composition: c("68% полиэстер, 28% вискоза, 4% эластан", "68% poliester, 28% viskoza, 4% elastan", "68% polyester, 28% viscose, 4% elastane"),
    details: [c("Пояс на кулиске", "Beli bog‘ichli", "Drawstring waist"), c("Клапан на пуговице", "Tugmali klapan", "Buttoned flap")],
  },
  2240: {
    placement: "rail",
    name: c("Брюки на резинке", "Beli rezinkali shim", "Elastic-waist trousers"),
    colour: COL.beige,
    composition: c(
      "55% полиэстер, 22% вискоза, 12% полиамид, 8% эластан, 3% шерсть",
      "55% poliester, 22% viskoza, 12% poliamid, 8% elastan, 3% jun",
      "55% polyester, 22% viscose, 12% polyamide, 8% elastane, 3% wool",
    ),
    details: [c("Пояс на резинке с кулиской", "Belida rezinka va bog‘ich", "Elastic drawstring waist")],
  },
  2347: {
    placement: "rail",
    name: c("Шерстяной джемпер", "Jun jemper", "Wool crew-neck"),
    colour: COL.beige,
    composition: WOOL100,
    details: [c("Круглый вырез", "Dumaloq yoqa", "Crew neck")],
  },
  2049: {
    placement: "rail",
    name: c("Шерстяная водолазка", "Jun vodolazka", "Wool mock-neck"),
    colour: COL.navy,
    composition: WOOL100,
    details: [D.longSleeve],
  },
  2047: {
    placement: "rail",
    name: c("Водолазка из шерсти и акрила", "Jun va akril vodolazka", "Wool-blend mock-neck"),
    colour: COL.taupe,
    composition: WOOL_ACR,
    details: [D.longSleeve],
  },
  2106: {
    placement: "rail",
    name: c("Кардиган на молнии", "Zamokli kardigan", "Zip cardigan"),
    colour: COL.beige,
    composition: c("70% шерсть, 30% акрил", "70% jun, 30% akril", "70% wool, 30% acrylic"),
    details: [D.standCollar],
  },
  2107: {
    placement: "rail",
    name: c("Кардиган на пуговицах", "Tugmali kardigan", "Button cardigan"),
    colour: COL.brown,
    composition: WOOL100,
    details: [D.standCollar],
  },
  2346: {
    placement: "rail",
    name: c("Трикотажное поло на молнии", "Zamokli trikotaj polo", "Knitted zip polo"),
    colour: COL.beige,
    composition: WOOL_ACR,
    details: [D.longSleeve],
  },
  62: {
    placement: "rail",
    name: c("Трикотажное поло на пуговицах", "Tugmali trikotaj polo", "Knitted button polo"),
    colour: COL.navy,
    composition: WOOL_ACR,
    details: [D.longSleeve],
  },
  2174: {
    placement: "rail",
    name: c("Трикотажная футболка", "Trikotaj futbolka", "Knitted tee"),
    colour: COL.beige,
    composition: WOOL_ACR,
    details: [c("Круглый вырез", "Dumaloq yoqa", "Crew neck")],
  },
  2114: {
    placement: "rail",
    name: c("Футболка свободного кроя", "Erkin bichimli futbolka", "Relaxed tee"),
    colour: COL.navy,
    composition: c(
      "36,6% хлопок, 22,9% акрил, 18,3% полиэстер, 13,2% модал, 6,3% эластан, 2,7% шерсть",
      "36,6% paxta, 22,9% akril, 18,3% poliester, 13,2% modal, 6,3% elastan, 2,7% jun",
      "36.6% cotton, 22.9% acrylic, 18.3% polyester, 13.2% modal, 6.3% elastane, 2.7% wool",
    ),
    details: [c("Свободный крой", "Erkin bichim", "Relaxed fit")],
  },
  2390: {
    placement: "rail",
    name: c("Куртка со съёмным норковым воротником", "Yechiladigan norka yoqali kurtka", "Jacket, detachable mink collar"),
    colour: c("молочный", "sut rang", "ivory"),
    details: [c("Съёмный воротник из норки", "Yechiladigan norka yoqa", "Detachable mink collar"), c("Клапаны, молния", "Klapanlar, zamok", "Flaps, zip front")],
  },
  2311: {
    placement: "rail",
    name: c("Удлинённая куртка с жилетом", "Ichki nimchali uzun kurtka", "Long jacket with inner gilet"),
    colour: COL.black,
    composition: c("87% нейлон, 13% эластан", "87% neylon, 13% elastan", "87% nylon, 13% elastane"),
    details: [D.standCollar, D.shell, c("Внутренний жилет с капюшоном", "Kapyushonli ichki nimcha", "Hooded inner gilet")],
  },
  2295: {
    placement: "rail",
    name: c("Куртка с норковым воротником", "Norka yoqali kurtka", "Jacket with a mink collar"),
    colour: COL.grey,
    details: [c("Воротник из норки", "Norka yoqa", "Mink collar"), c("Съёмная подкладка", "Yechiladigan astar", "Detachable lining"), c("Клапан, молния", "Klapan, zamok", "Flap, zip front")],
  },
  2254: {
    placement: "rail",
    name: c("Куртка на утином пуху", "O‘rdak patli kurtka", "Duck-down jacket"),
    colour: COL.navy,
    composition: c("55% полиэстер, 25% акрил, 15% нейлон, 5% шерсть", "55% poliester, 25% akril, 15% neylon, 5% jun", "55% polyester, 25% acrylic, 15% nylon, 5% wool"),
    details: [c("Наполнитель — утиный пух", "To‘ldirgich — o‘rdak pati", "Duck-down filling"), c("Съёмный меховой воротник", "Yechiladigan mo‘ynali yoqa", "Detachable fur collar"), D.standCollar],
  },
  2395: {
    placement: "rail",
    name: c("Шерстяной жилет с капюшоном", "Kapyushonli jun nimcha", "Hooded wool gilet"),
    colour: COL.taupe,
    composition: WOOL100,
    details: [D.hood, c("Мех кролика на воротнике", "Yoqada quyon mo‘ynasi", "Rabbit fur at the collar")],
  },
  2032: {
    placement: "rail",
    name: c("Комплект: куртка и брюки", "Ikkilik: kurtka va shim", "Two-piece: jacket and trousers"),
    colour: c("кофейный", "qahva rang", "coffee"),
    details: [c("Съёмный капюшон", "Yechiladigan kapyushon", "Detachable hood"), c("Клапаны, молния", "Klapanlar, zamok", "Flaps, zip front")],
    order: [1, 0, 2, 3, 4],
  },
  2066: {
    placement: "rail",
    name: c("Куртка из козьей кожи и замши", "Echki terisi va zamshdan kurtka", "Goat leather and suede jacket"),
    colour: COL.brown,
    composition: c("Козья кожа, замша, норка", "Echki terisi, zamsh, norka", "Goat leather, suede, mink"),
    details: [c("Воротник из норки", "Norka yoqa", "Mink collar"), c("Замшевый перёд", "Old qismi zamsh", "Suede front panels"), D.zip],
  },
  2063: {
    placement: "rail",
    name: c("Длинная кожаная куртка на пуговицах", "Tugmali uzun charm kurtka", "Long buttoned leather coat"),
    colour: COL.black,
    composition: c("Овечья кожа", "Qo‘y terisi", "Sheep leather"),
    details: [c("Съёмная меховая подстёжка", "Yechiladigan mo‘ynali astar", "Detachable fur lining"), c("Меховой воротник", "Mo‘ynali yoqa", "Fur collar")],
  },
  114: {
    placement: "rail",
    name: c("Кожаный бомбер", "Charm bomber", "Leather bomber"),
    colour: COL.brown,
    composition: c("Овечья кожа", "Qo‘y terisi", "Sheep leather"),
    details: [D.standCollar, D.zip, c("Карманы на магнитах", "Magnitli cho‘ntaklar", "Magnetic pockets")],
  },

  // ── Classic · footwear ──
  2237: {
    placement: "turntable",
    name: c("Замшевые монки", "Zamsh monklar", "Suede double monks"),
    colour: c("тёмно-коричневый", "to‘q jigarrang", "dark brown"),
    composition: c("Замша", "Zamsh", "Suede"),
    details: [c("Два ремешка с пряжками", "Ikki tasma, to‘qa bilan", "Two buckled straps"), D.brogue, D.lug],
    order: [0, 2, 1, 3, 4],
  },
  2235: {
    placement: "turntable",
    name: c("Лоферы из телячьей кожи", "Buzoq terisidan loferlar", "Calf leather loafers"),
    colour: COL.brown,
    composition: c("Телячья кожа", "Buzoq terisi", "Calf leather"),
    details: [c("Ремешок с металлической накладкой", "Metall bezakli tasma", "Strap with a metal bar")],
    order: [0, 1, 2, 3],
  },
  188: {
    placement: "turntable",
    name: c("Броги из оленьей кожи", "Kiyik terisidan brogi", "Deer leather brogues"),
    colour: COL.black,
    composition: c("Оленья кожа", "Kiyik terisi", "Deer leather"),
    details: [D.laced, D.brogue, D.lug],
    order: [0, 2, 1, 3, 4],
  },
  2097: {
    placement: "turntable",
    name: c("Слипоны из кожи и шерсти", "Teri va jundan sliponlar", "Leather and wool slip-ons"),
    colour: c("коричневый с серым", "jigarrang va kulrang", "brown and grey"),
    composition: c("Телячья кожа, шерсть", "Buzoq terisi, jun", "Calf leather, wool"),
    details: [c("Без шнурков", "Bog‘ichsiz", "Laceless"), D.lug],
    order: [0, 2, 1, 3, 4],
  },
  2232: {
    placement: "shoes",
    name: c("Замшевые монки", "Zamsh monklar", "Suede double monks"),
    colour: COL.navy,
    composition: c("Замша", "Zamsh", "Suede"),
    details: [c("Два ремешка с пряжками", "Ikki tasma, to‘qa bilan", "Two buckled straps"), D.brogue, D.lug],
    order: [0, 2, 1, 3, 4],
  },
  187: {
    placement: "shoes",
    name: c("Броги из оленьей кожи", "Kiyik terisidan brogi", "Deer leather brogues"),
    colour: COL.brown,
    composition: c("Оленья кожа", "Kiyik terisi", "Deer leather"),
    details: [D.laced, D.brogue, D.lug],
    order: [0, 2, 1, 3, 4],
  },
  2247: {
    placement: "shoes",
    name: c("Дерби из телячьей кожи", "Buzoq terisidan derbi", "Calf leather derbies"),
    colour: COL.navy,
    composition: c("Телячья кожа", "Buzoq terisi", "Calf leather"),
    details: [D.laced, c("Носок с накладкой", "Ustki qoplamali tumshuq", "Toe cap")],
    order: [0, 2, 1, 3],
  },
  2096: {
    placement: "shoes",
    name: c("Кеды из матовой кожи и шерсти", "Mat teri va jundan kedlar", "Matte leather and wool lace-ups"),
    colour: COL.grey,
    composition: c("Матовая кожа, шерсть", "Mat teri, jun", "Matte leather, wool"),
    details: [D.laced, D.lug],
    order: [0, 2, 1, 3],
  },

  // ── Sport ──
  2433: {
    placement: "sport",
    name: c("Костюм из плащёвки на начёсе", "Ichi tukli plashovka kostyum", "Brushed-lined shell tracksuit"),
    colour: c("ржавый и чёрный", "zang rang va qora", "rust and black"),
    details: [D.standCollar, c("Начёс внутри", "Ichi tukli", "Brushed lining"), D.shell],
    order: [1, 2],
  },
  2425: {
    placement: "sport",
    name: c("Костюм из плащёвки и хлопка", "Plashovka va paxta kostyum", "Shell and cotton tracksuit"),
    colour: COL.black,
    details: [D.hood, c("Хлопковые боковые вставки", "Yon tomonlari paxta", "Cotton side panels")],
    order: [1, 2, 0],
  },
  2410: {
    placement: "sport",
    name: c("Флисовый костюм с капюшоном", "Kapyushonli flis kostyum", "Hooded fleece tracksuit"),
    colour: COL.olive,
    details: [D.fleece, D.hood, c("Низ рукавов из плащёвки", "Yeng uchlari plashovka", "Shell cuffs")],
  },
  2408: {
    placement: "sport",
    name: c("Флисовый костюм с воротником-стойкой", "Tik yoqali flis kostyum", "Stand-collar fleece tracksuit"),
    colour: c("хаки", "xaki", "khaki"),
    details: [D.fleece, D.standCollar],
  },
  2406: {
    placement: "sport",
    name: c("Флисовый костюм со стёганым верхом", "Old qismi qavima flis kostyum", "Fleece tracksuit, quilted front"),
    colour: COL.black,
    details: [D.fleece, c("Стёганая плащёвка спереди", "Oldida qavima plashovka", "Quilted shell front"), D.hood],
  },
  2434: {
    placement: "sport",
    name: c("Костюм из плащёвки с капюшоном", "Kapyushonli plashovka kostyum", "Hooded shell tracksuit"),
    colour: c("серый и тёмно-синий", "kulrang va to‘q ko‘k", "grey and navy"),
    details: [D.shell, c("Хлопковые манжеты", "Paxta manjetlar", "Cotton cuffs"), D.hood],
  },
  2422: {
    placement: "sport",
    name: c("Хлопковая футболка оверсайз", "Oversayz paxta futbolka", "Oversized cotton tee"),
    colour: COL.black,
    composition: COTTON,
    details: [c("Свободный крой", "Erkin bichim", "Oversized fit")],
  },
  2414: {
    placement: "sport",
    name: c("Футболка оверсайз с широкой горловиной", "Keng yoqali oversayz futbolka", "Oversized tee, wide neck rib"),
    colour: COL.brown,
    composition: COTTON,
    details: [c("Широкая горловина", "Keng yoqa", "Wide neck rib")],
  },
  2159: {
    placement: "sport",
    name: c("Хлопковая футболка свободного кроя", "Erkin bichimli paxta futbolka", "Relaxed cotton tee"),
    colour: COL.olive,
    composition: COTTON,
    details: [c("Свободный крой", "Erkin bichim", "Relaxed fit")],
  },
  2401: {
    placement: "sport",
    name: c("Походные кроссовки с мембраной", "Membranali sayr krossovkasi", "Membrane hiking sneakers"),
    colour: c("песочный", "qum rang", "tan"),
    details: [D.membrane, D.lug],
  },
  2398: {
    placement: "sport",
    name: c("Кроссовки с мембраной", "Membranali krossovka", "Membrane sneakers"),
    colour: c("чёрный, подошва медовая", "qora, taglik asal rang", "black, gum sole"),
    details: [D.membrane],
  },
  2424: {
    placement: "sport",
    name: c("Кроссовки на объёмной подошве", "Qalin taglikli krossovka", "Chunky-sole sneakers"),
    colour: COL.black,
    details: [c("Объёмная подошва", "Qalin taglik", "Chunky sole")],
  },
  2430: {
    placement: "sport",
    name: c("Трекинговые кроссовки с мембраной", "Membranali trekking krossovkasi", "Membrane trail sneakers"),
    colour: COL.navy,
    details: [D.membrane, D.lug],
  },
  2423: {
    placement: "sport",
    name: c("Свитшот на полумолнии", "Yarim zamokli svitshot", "Half-zip sweatshirt"),
    colour: COL.grey,
    composition: COTTON,
    details: [c("Полумолния", "Yarim zamok", "Half zip")],
  },
  2242: {
    placement: "sport",
    name: c("Брюки из плащёвки с молниями внизу", "Pochasi zamokli plashovka shim", "Shell track pants, zip hems"),
    colour: c("светло-серый", "och kulrang", "light grey"),
    details: [D.shell, c("Молнии внизу брючин", "Pochalarida zamok", "Zipped hems")],
  },
  2412: {
    placement: "sport",
    name: c("Жилет из плащёвки с капюшоном", "Kapyushonli plashovka nimcha", "Hooded shell gilet"),
    colour: COL.brown,
    details: [D.hood, c("Нагрудный карман на молнии", "Zamokli ko‘krak cho‘ntagi", "Zipped chest pocket")],
  },
};

const META = photoMeta as Record<string, Omit<Photo, "src">>;

export const SNAPSHOT_DATE = snapshot.date;
export const FAMILY_TOTALS = snapshot.families as {
  classic: Record<string, { count: number; fromUZS: number }>;
  sport: Record<string, { count: number; fromUZS: number }>;
};

export const PRODUCTS: Product[] = snapshot.products.map((p) => {
  const copy = COPY[p.id];
  if (!copy) throw new Error(`Missing copy for product ${p.id}`);
  const all = p.photos.map((src) => ({ src, ...META[src] }) as Photo);
  const photos = copy.order ? copy.order.map((i) => all[i]).filter(Boolean) : all;
  return {
    id: p.id,
    sku: p.sku,
    line: p.line as Line,
    family: p.family as Family,
    placement: copy.placement,
    name: copy.name,
    colour: copy.colour,
    composition: copy.composition,
    details: copy.details ?? [],
    drop: copy.drop,
    price: p.price,
    sizes: p.sizes,
    photos,
  };
});

export const BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
export const product = (id: number) => {
  const p = BY_ID.get(id);
  if (!p) throw new Error(`Unknown product ${id}`);
  return p;
};

export const inStock = (p: Product) => p.sizes.some((s) => s.stock > 0);

// Section line-ups (order is the edit).
export const FIGURE_IDS = [2352, 2280, 2350, 2277, 2205, 51];
export const RAIL_GROUPS: { family: Family; ids: number[] }[] = [
  { family: "blazers", ids: [2313, 2307, 2312] },
  { family: "trousers", ids: [2348, 2240] },
  { family: "knitwear", ids: [2347, 2049, 2106, 2346, 2107, 62, 2047, 2174, 2114] },
  { family: "outerwear", ids: [2390, 2311, 2295, 2254, 2395, 2032] },
  { family: "leather", ids: [2066, 114, 2063] },
];
export const TURNTABLE_IDS = [2237, 2235, 188, 2097];
export const MORE_SHOES_IDS = [2232, 187, 2247, 2096];
export const SPORT_IDS = [2425, 2410, 2422, 2401, 2406, 2414, 2434, 2398, 2408, 2423, 2433, 2424, 2159, 2242, 2412, 2430];

/** Families that make up the Sport filter. */
export const SPORT_FAMILIES: Family[] = ["tracksuits", "sneakers", "tees", "layers"];
export const CLASSIC_FAMILIES: Family[] = ["suits", "blazers", "trousers", "knitwear", "outerwear", "leather", "footwear"];
