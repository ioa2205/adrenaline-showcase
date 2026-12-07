import type { Language } from "@/context/LanguageContext";
import type { GuideOccasion, GuideRecipient } from "@/data/catalog";

/**
 * Editorial copy for the "M·A·G — flower magazine" design.
 * Commerce strings (cart, sheet, banquet form, toast, filters) stay in translations.ts.
 */

export type SectionId =
  | "cover"
  | "contents"
  | "stories"
  | "edit"
  | "gift-guide"
  | "backstage"
  | "society"
  | "colophon";

/** Folio (page number) of every section in this issue. */
export const SECTION_PAGES: Record<SectionId, string> = {
  cover: "01",
  contents: "02",
  stories: "04",
  edit: "12",
  "gift-guide": "20",
  backstage: "24",
  society: "28",
  colophon: "32",
};

export const CONTENTS_ORDER: Exclude<SectionId, "cover" | "contents">[] = [
  "stories",
  "edit",
  "gift-guide",
  "backstage",
  "society",
  "colophon",
];

export type BudgetKey = "b1" | "b2" | "b3" | "b4";

export const BUDGET_RANGES: Record<BudgetKey, [number, number]> = {
  b1: [0, 1_000_000],
  b2: [1_000_000, 2_000_000],
  b3: [2_000_000, 3_000_000],
  b4: [3_000_000, Number.POSITIVE_INFINITY],
};

interface CoverLine {
  editionId: string;
  kicker: string;
  text: string;
}

export interface IssueCopy {
  issue: { label: string; short: string; month: string };
  masthead: {
    contents: string;
    bag: string;
    openUntil: string;
    closedOpensAt: string;
    openMenuAria: string;
    close: string;
    langAria: string;
    call: string;
    orderTelegram: string;
    page: string;
    toCover: string;
  };
  contents: {
    kicker: string;
    title: string;
    items: Record<
      Exclude<SectionId, "cover" | "contents">,
      { title: string; dek: string }
    >;
  };
  cover: {
    kicker: string;
    tagline: string;
    mainKicker: string;
    mainLine: string;
    mainDek: string;
    lines: CoverLine[];
    from: string;
    readCta: string;
    orderCta: string;
    priceNote: string;
  };
  stories: {
    kicker: string;
    title: string;
    dek: string;
    credits: string;
    size: string;
    details: string;
    storyLabel: string;
    headlines: Record<string, string>;
  };
  edit: {
    kicker: string;
    title: string;
    dek: string;
    count: string;
    quickAdd: string;
    from: string;
    choose: string;
    sizes: string;
  };
  guide: {
    kicker: string;
    title: string;
    dek: string;
    question: string;
    of: string;
    back: string;
    restart: string;
    recipientQ: string;
    occasionQ: string;
    budgetQ: string;
    recipients: Record<GuideRecipient, string>;
    occasions: Record<GuideOccasion, string>;
    budgets: Record<BudgetKey, string>;
    resultKicker: string;
    alsoKicker: string;
    sizeNote: string;
    details: string;
    customTitle: string;
    customDek: string;
    customCta: string;
    customHeader: string;
    answerRecipient: string;
    answerOccasion: string;
    answerBudget: string;
  };
  backstage: {
    kicker: string;
    title: string;
    dek: string;
    items: Array<{ title: string; desc: string }>;
    caption: string;
    processCta: string;
    included: string;
  };
  society: {
    kicker: string;
    title: string;
    dek: string;
    formKicker: string;
    formTitle: string;
    byRequestDek: string;
  };
  colophon: {
    kicker: string;
    title: string;
    dek: string;
    address: string;
    hours: string;
    daily: string;
    phone: string;
    orderDesk: string;
    channel: string;
    instagram: string;
    followers: string;
    subscribers: string;
    rating: string;
    ratingNote: string;
    coffeeTitle: string;
    coffeeDesc: string;
    mapCta: string;
    paymentTitle: string;
    paymentDesc: string;
    rights: string;
    tagline: string;
  };
}

export const ISSUE_COPY: Record<Language, IssueCopy> = {
  ru: {
    issue: { label: "Выпуск №12 · Декабрь 2026", short: "№12 · Декабрь", month: "Декабрь" },
    masthead: {
      contents: "Содержание",
      bag: "Корзина",
      openUntil: "Открыто · до 00:00",
      closedOpensAt: "Закрыто · с 09:00",
      openMenuAria: "Открыть содержание",
      close: "Закрыть",
      langAria: "Язык сайта",
      call: "Позвонить",
      orderTelegram: "Заказать в Telegram",
      page: "стр.",
      toCover: "К обложке",
    },
    contents: {
      kicker: "Содержание",
      title: "В этом выпуске",
      items: {
        stories: { title: "Истории с обложки", dek: "Четыре главные композиции декабря" },
        edit: { title: "The Edit", dek: "Все букеты выпуска с ценами" },
        "gift-guide": { title: "Подарочный гид", dek: "Три вопроса — один идеальный букет" },
        backstage: { title: "Закулисье", dek: "Что внутри подарка M·A·G" },
        society: { title: "Светская хроника", dek: "Банкеты, свадьбы и события" },
        colophon: { title: "Выходные данные", dek: "Салон на Шота Руставели, 49" },
      },
    },
    cover: {
      kicker: "Журнал цветов",
      tagline: "Язык цветов для тех, кто выбирает особенное",
      mainKicker: "Тема номера",
      mainLine: "Пионы в декабре",
      mainDek: "Для самого красивого «да»",
      lines: [
        { editionId: "orchid-basket", kicker: "Скидка дня", text: "Корзина с орхидеями −50%" },
        { editionId: "scarlet-101", kicker: "Гранд-жест", text: "101 алая роза" },
        { editionId: "newyear-couture", kicker: "Новый год", text: "Композиции S · M · L" },
      ],
      from: "от",
      readCta: "Листать выпуск",
      orderCta: "Заказать в Telegram",
      priceNote: "Цена — под каждым букетом. Подарочный комплект включён.",
    },
    stories: {
      kicker: "Истории с обложки",
      title: "Четыре композиции, о которых говорят в декабре",
      dek: "Каждая — как разворот модной съёмки: фотография, состав и точная цена.",
      credits: "Состав",
      size: "Размер",
      details: "Подробнее",
      storyLabel: "История",
      headlines: {
        "dopamine-mag": "Незабываемые эмоции начинаются с M·A·G",
        "newyear-couture": "Зима в белом цилиндре",
        "orchid-basket": "Каскад орхидей по цене дня",
        "scarlet-101": "Абсолютный гранд-жест",
      },
    },
    edit: {
      kicker: "The Edit",
      title: "Все букеты выпуска",
      dek: "Десять композиций декабря. Цены — как в модной съёмке, под каждой фотографией. Нажмите на букет, чтобы выбрать размер.",
      count: "композиций",
      quickAdd: "Добавить в корзину",
      from: "от",
      choose: "Выбрать",
      sizes: "Размеры",
    },
    guide: {
      kicker: "Подарочный гид",
      title: "Какой букет подарить?",
      dek: "Три вопроса — и мы подберём композицию из выпуска с точной ценой.",
      question: "Вопрос",
      of: "из",
      back: "Назад",
      restart: "Пройти заново",
      recipientQ: "Кому дарим?",
      occasionQ: "Какой повод?",
      budgetQ: "Какой бюджет?",
      recipients: { love: "Любимой", mother: "Маме", colleague: "Коллеге", self: "Себе" },
      occasions: { birthday: "День рождения", proposal: "Предложение — «да»", newyear: "Новый год", justbecause: "Просто так" },
      budgets: { b1: "до 1 млн", b2: "1–2 млн", b3: "2–3 млн", b4: "от 3 млн" },
      resultKicker: "Наш выбор",
      alsoKicker: "Также подойдут",
      sizeNote: "Размер",
      details: "Подробнее",
      customTitle: "Соберём на ваш бюджет",
      customDek: "Не нашли своё? Флорист соберёт авторскую композицию под ваш повод и бюджет — напишите нам, ответы гида уже в сообщении.",
      customCta: "Обсудить в Telegram",
      customHeader: "Подбор букета · M·A·G Flowers",
      answerRecipient: "Кому",
      answerOccasion: "Повод",
      answerBudget: "Бюджет",
    },
    backstage: {
      kicker: "Закулисье",
      title: "Что внутри подарка M·A·G",
      dek: "Каждый заказ уходит готовым к вручению: подарочный комплект уже включён в цену букета.",
      items: [
        { title: "Коробка или органза", desc: "Белоснежная шляпная коробка с эмблемой M·A·G или воздушная вуаль из белой органзы." },
        { title: "Атласная лента M·A·G", desc: "Фирменная пудровая лента с надписью M·A·G завершает каждую композицию." },
        { title: "Открытка", desc: "Карточка с вашим текстом — напишите его при оформлении заказа." },
        { title: "Уходовый порошок", desc: "Саше для воды, чтобы цветы дольше оставались свежими." },
      ],
      caption: "Шляпная коробка M·A·G с атласной лентой",
      processCta: "Процесс сборки — в Instagram",
      included: "Включено в цену",
    },
    society: {
      kicker: "Светская хроника",
      title: "Банкеты и события",
      dek: "Длинные цветочные раннеры из гортензий, пионов и ранункулюсов, свечи и арки — для свадеб, никоха, званых ужинов и приёмов. Банкетки — первая подборка в нашем Instagram.",
      formKicker: "Карточка-приглашение",
      formTitle: "Расскажите о вашем вечере",
      byRequestDek: "Цена этих позиций зависит от свежего привоза — флорист назовёт её в Telegram.",
    },
    colophon: {
      kicker: "Выходные данные",
      title: "Ждём вас в салоне до полуночи",
      dek: "Выберите цветы лично или закажите доставку по Ташкенту.",
      address: "Адрес",
      hours: "Часы работы",
      daily: "ежедневно",
      phone: "Телефон",
      orderDesk: "Заказы в Telegram",
      channel: "Канал с новинками",
      instagram: "Instagram",
      followers: "подписчиков",
      subscribers: "подписчиков",
      rating: "Рейтинг",
      ratingNote: "на картах, около 60 оценок",
      coffeeTitle: "Кофе для гостей",
      coffeeDesc: "Угощаем кофе, пока флористы собирают вашу композицию.",
      mapCta: "Открыть на Яндекс Картах",
      paymentTitle: "Оплата",
      paymentDesc: "Сейчас заказ подтверждает менеджер в Telegram: перевод или наличные при получении. Онлайн-оплата Click и Payme подключается.",
      rights: "© 2026 M·A·G Flowers · Ташкент",
      tagline: "Язык цветов для тех, кто выбирает особенное.",
    },
  },

  uz: {
    issue: { label: "12-son · Dekabr 2026", short: "12-son · Dekabr", month: "Dekabr" },
    masthead: {
      contents: "Mundarija",
      bag: "Savat",
      openUntil: "Ochiq · 00:00 gacha",
      closedOpensAt: "Yopiq · 09:00 dan",
      openMenuAria: "Mundarijani ochish",
      close: "Yopish",
      langAria: "Sayt tili",
      call: "Qo‘ng‘iroq qilish",
      orderTelegram: "Telegramda buyurtma",
      page: "bet",
      toCover: "Muqovaga",
    },
    contents: {
      kicker: "Mundarija",
      title: "Ushbu sonda",
      items: {
        stories: { title: "Muqova hikoyalari", dek: "Dekabrning to‘rtta asosiy kompozitsiyasi" },
        edit: { title: "The Edit", dek: "Sonning barcha guldastalari narxlari bilan" },
        "gift-guide": { title: "Sovg‘a qo‘llanmasi", dek: "Uch savol — bitta mukammal guldasta" },
        backstage: { title: "Sahna ortida", dek: "M·A·G sovg‘asi ichida nima bor" },
        society: { title: "Dunyoviy xronika", dek: "Banketlar, to‘ylar va tadbirlar" },
        colophon: { title: "Nashr ma’lumotlari", dek: "Shota Rustaveli, 49 dagi salon" },
      },
    },
    cover: {
      kicker: "Gullar jurnali",
      tagline: "Alohida tanlov qiluvchilar uchun gullar tili",
      mainKicker: "Son mavzusi",
      mainLine: "Dekabrda pionlar",
      mainDek: "Eng chiroyli «ha» javobi uchun",
      lines: [
        { editionId: "orchid-basket", kicker: "Kun chegirmasi", text: "Orxideyali savat −50%" },
        { editionId: "scarlet-101", kicker: "Katta ishora", text: "101 ta qizil atirgul" },
        { editionId: "newyear-couture", kicker: "Yangi yil", text: "S · M · L kompozitsiyalar" },
      ],
      from: "dan",
      readCta: "Sonni varaqlash",
      orderCta: "Telegramda buyurtma",
      priceNote: "Narx — har bir guldasta ostida. Sovg‘a to‘plami ichida.",
    },
    stories: {
      kicker: "Muqova hikoyalari",
      title: "Dekabrda hamma gapirayotgan to‘rtta kompozitsiya",
      dek: "Har biri moda suratga olishidagi sahifadek: surat, tarkib va aniq narx.",
      credits: "Tarkibi",
      size: "O‘lcham",
      details: "Batafsil",
      storyLabel: "Hikoya",
      headlines: {
        "dopamine-mag": "Unutilmas tuyg‘ular M·A·G bilan boshlanadi",
        "newyear-couture": "Oq silindrdagi qish",
        "orchid-basket": "Kun narxidagi orxideyalar kaskadi",
        "scarlet-101": "Mutlaq katta ishora",
      },
    },
    edit: {
      kicker: "The Edit",
      title: "Sonning barcha guldastalari",
      dek: "Dekabrning o‘nta kompozitsiyasi. Narxlar moda suratlaridagidek — har bir surat ostida. O‘lchamni tanlash uchun guldastani bosing.",
      count: "kompozitsiya",
      quickAdd: "Savatga qo‘shish",
      from: "dan",
      choose: "Tanlash",
      sizes: "O‘lchamlar",
    },
    guide: {
      kicker: "Sovg‘a qo‘llanmasi",
      title: "Qaysi guldastani sovg‘a qilish kerak?",
      dek: "Uch savol — va biz sondan aniq narxli kompozitsiyani tanlab beramiz.",
      question: "Savol",
      of: "/",
      back: "Orqaga",
      restart: "Qaytadan",
      recipientQ: "Kimga sovg‘a qilamiz?",
      occasionQ: "Qanday munosabat?",
      budgetQ: "Byudjet qancha?",
      recipients: { love: "Sevgan insonga", mother: "Onamga", colleague: "Hamkasbga", self: "O‘zimga" },
      occasions: { birthday: "Tug‘ilgan kun", proposal: "Taklif — «ha»", newyear: "Yangi yil", justbecause: "Shunchaki" },
      budgets: { b1: "1 mln gacha", b2: "1–2 mln", b3: "2–3 mln", b4: "3 mln dan" },
      resultKicker: "Bizning tanlov",
      alsoKicker: "Bular ham mos",
      sizeNote: "O‘lcham",
      details: "Batafsil",
      customTitle: "Byudjetingizga yig‘ib beramiz",
      customDek: "O‘zingiznikini topmadingizmi? Florist munosabat va byudjetingizga mos kompozitsiya yig‘adi — bizga yozing, javoblaringiz xabarda bor.",
      customCta: "Telegramda muhokama qilish",
      customHeader: "Guldasta tanlash · M·A·G Flowers",
      answerRecipient: "Kimga",
      answerOccasion: "Munosabat",
      answerBudget: "Byudjet",
    },
    backstage: {
      kicker: "Sahna ortida",
      title: "M·A·G sovg‘asi ichida nima bor",
      dek: "Har bir buyurtma topshirishga tayyor holda jo‘naydi: sovg‘a to‘plami guldasta narxiga kiritilgan.",
      items: [
        { title: "Quti yoki organza", desc: "M·A·G nishonli oppoq shlyapa qutisi yoki yengil oq organza pardasi." },
        { title: "M·A·G atlas lentasi", desc: "M·A·G yozuvli firma pushti lentasi har bir kompozitsiyani yakunlaydi." },
        { title: "Tabriknoma", desc: "Sizning matningiz yozilgan karta — uni buyurtma berishda yozing." },
        { title: "Parvarish kukuni", desc: "Gullar uzoqroq yangi turishi uchun suvga solinadigan kukun." },
      ],
      caption: "Atlas lentali M·A·G shlyapa qutisi",
      processCta: "Yig‘ish jarayoni — Instagramda",
      included: "Narx ichida",
    },
    society: {
      kicker: "Dunyoviy xronika",
      title: "Banketlar va tadbirlar",
      dek: "Gortenziya, pion va ranunkulyuslardan uzun gul yo‘laklari, shamlar va arkalar — to‘ylar, nikoh, kechki ziyofatlar va qabullar uchun. Banketlar — Instagramimizdagi birinchi to‘plam.",
      formKicker: "Taklifnoma-karta",
      formTitle: "Kechangiz haqida aytib bering",
      byRequestDek: "Bu pozitsiyalar narxi yangi kelgan gullarga bog‘liq — florist uni Telegramda aytadi.",
    },
    colophon: {
      kicker: "Nashr ma’lumotlari",
      title: "Salonda yarim tungacha kutamiz",
      dek: "Gullarni o‘zingiz tanlang yoki Toshkent bo‘ylab yetkazib berishga buyurtma bering.",
      address: "Manzil",
      hours: "Ish vaqti",
      daily: "har kuni",
      phone: "Telefon",
      orderDesk: "Telegramda buyurtmalar",
      channel: "Yangiliklar kanali",
      instagram: "Instagram",
      followers: "obunachi",
      subscribers: "obunachi",
      rating: "Reyting",
      ratingNote: "xaritalarda, 60 ga yaqin baho",
      coffeeTitle: "Mehmonlarga qahva",
      coffeeDesc: "Floristlar kompozitsiyangizni yig‘ayotganda qahva bilan siylaymiz.",
      mapCta: "Yandex Xaritada ochish",
      paymentTitle: "To‘lov",
      paymentDesc: "Hozir buyurtmani Telegramda menejer tasdiqlaydi: o‘tkazma yoki olishda naqd pul. Click va Payme onlayn to‘lovi ulanmoqda.",
      rights: "© 2026 M·A·G Flowers · Toshkent",
      tagline: "Alohida tanlov qiluvchilar uchun gullar tili.",
    },
  },

  en: {
    issue: { label: "Issue №12 · December 2026", short: "№12 · December", month: "December" },
    masthead: {
      contents: "Contents",
      bag: "Bag",
      openUntil: "Open · until 00:00",
      closedOpensAt: "Closed · opens 09:00",
      openMenuAria: "Open contents",
      close: "Close",
      langAria: "Site language",
      call: "Call",
      orderTelegram: "Order on Telegram",
      page: "p.",
      toCover: "Back to cover",
    },
    contents: {
      kicker: "Contents",
      title: "In this issue",
      items: {
        stories: { title: "Cover stories", dek: "December’s four signature arrangements" },
        edit: { title: "The Edit", dek: "Every bouquet in the issue, with prices" },
        "gift-guide": { title: "Gift guide", dek: "Three questions, one perfect bouquet" },
        backstage: { title: "Backstage", dek: "What’s inside an M·A·G gift" },
        society: { title: "Society pages", dek: "Banquets, weddings and events" },
        colophon: { title: "Colophon", dek: "The salon at 49 Shota Rustaveli" },
      },
    },
    cover: {
      kicker: "The flower magazine",
      tagline: "The language of flowers for those who choose the exceptional",
      mainKicker: "Cover story",
      mainLine: "Peonies in December",
      mainDek: "For the most beautiful “yes”",
      lines: [
        { editionId: "orchid-basket", kicker: "Daily deal", text: "Orchid basket −50%" },
        { editionId: "scarlet-101", kicker: "The grand gesture", text: "101 scarlet roses" },
        { editionId: "newyear-couture", kicker: "New Year", text: "Boxes in S · M · L" },
      ],
      from: "from",
      readCta: "Read the issue",
      orderCta: "Order on Telegram",
      priceNote: "Every bouquet is priced under its photo. Gift kit included.",
    },
    stories: {
      kicker: "Cover stories",
      title: "Four arrangements everyone is talking about this December",
      dek: "Each one told like a fashion spread: the photograph, the credits and the exact price.",
      credits: "Credits",
      size: "Size",
      details: "Details",
      storyLabel: "Story",
      headlines: {
        "dopamine-mag": "Unforgettable emotions begin with M·A·G",
        "newyear-couture": "Winter in a white cylinder",
        "orchid-basket": "A cascade of orchids at today’s price",
        "scarlet-101": "The ultimate grand gesture",
      },
    },
    edit: {
      kicker: "The Edit",
      title: "Every bouquet in this issue",
      dek: "Ten December arrangements, each priced under its photo like a fashion credit. Tap a bouquet to choose its size.",
      count: "arrangements",
      quickAdd: "Add to bag",
      from: "from",
      choose: "Choose",
      sizes: "Sizes",
    },
    guide: {
      kicker: "Gift guide",
      title: "Which bouquet should you give?",
      dek: "Answer three questions and we’ll pick an arrangement from this issue, with its exact price.",
      question: "Question",
      of: "of",
      back: "Back",
      restart: "Start again",
      recipientQ: "Who is it for?",
      occasionQ: "What’s the occasion?",
      budgetQ: "What’s the budget?",
      recipients: { love: "My love", mother: "My mother", colleague: "A colleague", self: "Myself" },
      occasions: { birthday: "Birthday", proposal: "A proposal", newyear: "New Year", justbecause: "Just because" },
      budgets: { b1: "under 1M", b2: "1–2M", b3: "2–3M", b4: "3M and up" },
      resultKicker: "Our pick",
      alsoKicker: "Also a good fit",
      sizeNote: "Size",
      details: "Details",
      customTitle: "Made to your budget",
      customDek: "Not quite it? A florist will compose an original arrangement for your occasion and budget. Message us; your answers are already in the text.",
      customCta: "Discuss on Telegram",
      customHeader: "Bouquet request · M·A·G Flowers",
      answerRecipient: "For",
      answerOccasion: "Occasion",
      answerBudget: "Budget",
    },
    backstage: {
      kicker: "Backstage",
      title: "What’s inside an M·A·G gift",
      dek: "Every order leaves ready to hand over: the gift kit is already included in the price.",
      items: [
        { title: "Hatbox or organza", desc: "A porcelain-white hatbox stamped with the M·A·G emblem, or an airy veil of white organza." },
        { title: "M·A·G satin ribbon", desc: "The blush signature ribbon printed with M·A·G finishes every arrangement." },
        { title: "Gift card", desc: "A card with your message — write it at checkout." },
        { title: "Care powder", desc: "A sachet for the water so the flowers stay fresh longer." },
      ],
      caption: "The M·A·G hatbox with satin ribbon",
      processCta: "See the process on Instagram",
      included: "Included in the price",
    },
    society: {
      kicker: "Society pages",
      title: "Banquets & events",
      dek: "Long floral runners of hydrangea, peonies and ranunculus, candlelight and arches for weddings, nikah ceremonies, dinners and receptions. Banquets are the first highlight on our Instagram.",
      formKicker: "Invitation card",
      formTitle: "Tell us about your evening",
      byRequestDek: "These depend on the day’s fresh delivery — the florist will quote the price on Telegram.",
    },
    colophon: {
      kicker: "Colophon",
      title: "Visit the salon, open until midnight",
      dek: "Choose your flowers in person or order delivery anywhere in Tashkent.",
      address: "Address",
      hours: "Hours",
      daily: "daily",
      phone: "Phone",
      orderDesk: "Orders on Telegram",
      channel: "News channel",
      instagram: "Instagram",
      followers: "followers",
      subscribers: "subscribers",
      rating: "Rating",
      ratingNote: "on maps, about 60 reviews",
      coffeeTitle: "Coffee for guests",
      coffeeDesc: "We pour you a coffee while the florists compose your arrangement.",
      mapCta: "Open in Yandex Maps",
      paymentTitle: "Payment",
      paymentDesc: "For now a manager confirms each order on Telegram: bank transfer or cash on delivery. Click and Payme online payment is being connected.",
      rights: "© 2026 M·A·G Flowers · Tashkent",
      tagline: "The language of flowers for those who choose the exceptional.",
    },
  },
};
