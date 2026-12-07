import { Language } from "@/context/LanguageContext";

export interface FaqEntry {
  q: string;
  a: string;
}

export interface TranslationTree {
  nav: {
    runway: string;
    archive: string;
    lab: string;
    labShort: string;
    protocol: string;
    studios: string;
    bag: string;
    menu: string;
    close: string;
    orderNow: string;
  };
  hero: {
    coolerTag: string;
    wipeHint: string;
    wipeHintShort: string;
    clearBtn: string;
    titleLine1: string;
    titleLine2: string;
    subline: string;
    ctaCatalog: string;
    ctaLab: string;
    specimenLabel: string;
    trustItems: string[];
  };
  runway: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scrollHint: string;
    viewAllBtn: string;
    inspectBtn: string;
    prevSlide: string;
    nextSlide: string;
  };
  archive: {
    eyebrow: string;
    title: string;
    countSuffix: string;
    categories: {
      all: string;
      roses: string;
      hydrangea: string;
      boxes: string;
      bridal: string;
    };
    budgets: {
      all: string;
      under800: string;
      mid: string;
      grand: string;
    };
    badges: {
      bestseller: string;
      signature: string;
      seasonal: string;
    };
    scentLabel: string;
    heightLabel: string;
    vaseLifeLabel: string;
    paletteLabel: string;
    daysUnit: string;
    cmUnit: string;
    addToBag: string;
    inBagLabel: string;
    removeOne: string;
    inspectBtn: string;
    closeModal: string;
    compositionTitle: string;
    floristNoteTitle: string;
    careTitle: string;
    addonsEyebrow: string;
    addonsTitle: string;
    freeLabel: string;
    emptyTitle: string;
    emptyHint: string;
    resetFilters: string;
    goToBag: string;
  };
  lab: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dragHint: string;
    resetView: string;
    stemEstimatePrefix: string;
    stemUnit: string;
    budgetLabel: string;
    moodLabel: string;
    wrapLabel: string;
    addonsLabel: string;
    cardPlaceholder: string;
    totalLabel: string;
    addCustom: string;
    inBagNote: string;
  };
  protocol: {
    eyebrow: string;
    title: string;
    lead: string;
    tempStamp: string;
    steps: Array<{ num: string; title: string; text: string }>;
    conciergeEyebrow: string;
    conciergeTitle: string;
    bouquetBtn: string;
    boxBtn: string;
    tierNote: string;
    addConcierge: string;
  };
  studios: {
    eyebrow: string;
    title: string;
    openNow: string;
    opensLater: string;
    tashkentTimePrefix: string;
    studio: {
      name: string;
      district: string;
      address: string;
      landmark: string;
    };
    callBtn: string;
    telegramBtn: string;
    mapBtn: string;
    eventsTitle: string;
    eventsDesc: string;
    eventTypes: string[];
    datePlaceholder: string;
    volumePlaceholder: string;
    sendBriefTelegram: string;
    copyBrief: string;
    copiedBrief: string;
    briefFormat: string;
    briefDate: string;
    briefScale: string;
    briefBranch: string;
    faqEyebrow: string;
    faqTitle: string;
    faqs: FaqEntry[];
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    exploreCta: string;
    fulfillmentLabel: string;
    deliveryOption: string;
    pickupOption: string;
    pickupPointLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    recipientLabel: string;
    recipientPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    todayLabel: string;
    tomorrowLabel: string;
    customDateLabel: string;
    slotLabel: string;
    slots: string[];
    anonymousToggle: string;
    photoBeforeToggle: string;
    cardNoteLabel: string;
    cardNotePlaceholder: string;
    paymentLabel: string;
    payments: string[];
    paymentHint: string;
    subtotalLabel: string;
    deliveryNote: string;
    sendTelegramBtn: string;
    copyOrderBtn: string;
    copiedConfirm: string;
    clearCartBtn: string;
    validationError: string;
    customDateError: string;
    decreaseQty: string;
    increaseQty: string;
    orderHeader: string;
    orderTotal: string;
    orderFulfillment: string;
    orderAddress: string;
    orderRecipient: string;
    orderPhone: string;
    orderWhen: string;
    orderPayment: string;
    orderOption: string;
    orderCardNote: string;
    customItemCardPrefix: string;
  };
  ui: {
    addedPrefix: string;
    undoAction: string;
    dismissAction: string;
    mobileBagItems: string;
    openBagBtn: string;
    removeItemAria: string;
  };
  footer: {
    statement: string;
    demoNote: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationTree> = {
  ru: {
    nav: {
      runway: "Витрина",
      archive: "Каталог",
      lab: "Ателье",
      labShort: "Ателье",
      protocol: "О бутике",
      studios: "Контакты",
      bag: "Корзина",
      menu: "Меню",
      close: "Закрыть",
      orderNow: "Выбрать букет",
    },
    hero: {
      coolerTag: "Ташкент · С 2021 года · 09:00 – 01:00",
      wipeHint: "от",
      wipeHintShort: "от",
      clearBtn: "Смотреть букет",
      titleLine1: "Изысканное",
      titleLine2: "воплощение любви",
      subline:
        "Авторские букеты из роз, гортензий и пионов. Доставка по всему Ташкенту ежедневно с 09:00 до 01:00.",
      ctaCatalog: "Коллекция",
      ctaLab: "Собрать букет",
      specimenLabel: "Выбор бутика",
      trustItems: [
        "В Ташкенте с 2021 года",
        "Ежедневно 09:00 – 01:00",
        "66 000+ подписчиков в Instagram",
        "Фото букета перед отправкой",
      ],
    },
    runway: {
      eyebrow: "Избранное",
      title: "Избранные букеты сезона",
      subtitle:
        "Отборные розы, голландские гортензии и пионы в фирменной матовой упаковке с атласными лентами.",
      scrollHint: "Листайте или скрольте",
      viewAllBtn: "Весь каталог",
      inspectBtn: "Подробнее",
      prevSlide: "Предыдущий букет",
      nextSlide: "Следующий букет",
    },
    archive: {
      eyebrow: "Коллекция",
      title: "Букеты, корзины и подарки",
      countSuffix: "поз.",
      categories: {
        all: "Все",
        roses: "Розы и спрей",
        hydrangea: "Гортензии и пионы",
        boxes: "Корзины и коробки",
        bridal: "Букет невесты",
      },
      budgets: {
        all: "Любой бюджет",
        under800: "до 800k",
        mid: "800k – 1.5M",
        grand: "1.5M+",
      },
      badges: {
        bestseller: "Хит",
        signature: "Выбор бутика",
        seasonal: "Сезон",
      },
      scentLabel: "Аромат",
      heightLabel: "Высота",
      vaseLifeLabel: "Стойкость",
      paletteLabel: "Палитра",
      daysUnit: "дн.",
      cmUnit: "см",
      addToBag: "В корзину",
      inBagLabel: "В заказе",
      removeOne: "Убрать",
      inspectBtn: "Состав",
      closeModal: "Закрыть",
      compositionTitle: "Состав композиции",
      floristNoteTitle: "Подача бутика",
      careTitle: "Уход дома",
      addonsEyebrow: "Сервис бутика",
      addonsTitle: "Комплименты к каждому заказу",
      freeLabel: "Включено",
      emptyTitle: "По выбранным фильтрам позиций нет",
      emptyHint:
        "Сбросьте фильтры или соберите индивидуальный букет под точный бюджет в Ателье.",
      resetFilters: "Сбросить фильтры",
      goToBag: "К заказу",
    },
    lab: {
      eyebrow: "Ателье Samo",
      title: "Авторская сборка по бюджету",
      subtitle:
        "Выберите палитру, оформление и масштаб — флорист соберёт букет к нужному часу и пришлёт фото перед отправкой.",
      dragHint: "Поверните 3D-эскиз",
      resetView: "Сброс",
      stemEstimatePrefix: "Объём",
      stemUnit: "стеблей",
      budgetLabel: "Бюджет",
      moodLabel: "Палитра",
      wrapLabel: "Оформление",
      addonsLabel: "Дополнить заказ",
      cardPlaceholder: "Текст в открытку или пожелание по украшению...",
      totalLabel: "Итого",
      addCustom: "Добавить в заказ",
      inBagNote: "В корзине",
    },
    protocol: {
      eyebrow: "О бутике",
      title: "Внимание к каждой детали",
      lead: "Работаем до часу ночи, отправляем живой снимок букета до выезда курьера и доставляем по всему Ташкенту.",
      tempStamp: "Шайхантахур · ул. Нурафшон, массив Богкуча, 8",
      steps: [
        {
          num: "01",
          title: "Ежедневно с 09:00 до 01:00",
          text: "Собираем утренние поздравления, дневные букеты и поздние вечерние сюрпризы без выходных.",
        },
        {
          num: "02",
          title: "Фото готового букета до выезда",
          text: "Перед передачей курьеру флорист отправляет реальный снимок вашей композиции в Telegram.",
        },
        {
          num: "03",
          title: "Доставка по Ташкенту и удобная оплата",
          text: "Бережная перевозка в фирменном пакете SAMO и любая удобная форма оплаты при оформлении.",
        },
      ],
      conciergeEyebrow: "Подбор по бюджету",
      conciergeTitle: "Быстрый заказ от флориста",
      bouquetBtn: "Букет",
      boxBtn: "Коробка или корзина",
      tierNote: "выбор флориста",
      addConcierge: "Выбрать",
    },
    studios: {
      eyebrow: "Визит и связь",
      title: "Шайхантахур, массив Богкуча, 8",
      openNow: "Открыто сейчас · до 01:00",
      opensLater: "Откроемся в 09:00",
      tashkentTimePrefix: "Ташкент",
      studio: {
        name: "Samo Flowers · Бутик",
        district: "Шайхантахурский р-н",
        address: "ул. Нурафшон, массив Богкуча, 8",
        landmark: "Ориентир: 440 м от станции метро «Тинчлик»",
      },
      callBtn: "Позвонить",
      telegramBtn: "Написать в @samoflowers",
      mapBtn: "Яндекс Карты",
      eventsTitle: "Свадебные букеты и особые заказы",
      eventsDesc:
        "Букеты невесты из белых пионов и калл, праздничные корзины, подарочные коробки и ювелирные сеты с @raysilver1.",
      eventTypes: [
        "Букет невесты",
        "Коробка или корзина",
        "Сет с @raysilver1",
      ],
      datePlaceholder: "Дата события",
      volumePlaceholder: "Бюджет или пожелания",
      sendBriefTelegram: "Отправить в @samoflowers",
      copyBrief: "Скопировать",
      copiedBrief: "Скопировано",
      briefFormat: "Формат",
      briefDate: "Дата",
      briefScale: "Бюджет / детали",
      briefBranch: "Бутик",
      faqEyebrow: "Вопросы",
      faqTitle: "Доставка и оплата",
      faqs: [
        {
          q: "Какой график работы бутика Samo Flowers?",
          a: "Мы открыты ежедневно с 09:00 до 01:00 по адресу: г. Ташкент, ул. Нурафшон, массив Богкуча, 8 (440 м от метро «Тинчлик»).",
        },
        {
          q: "Сколько стоит доставка по Ташкенту?",
          a: "Доставляем по всему городу (ориентир от 50 000 сум, точную стоимость подтверждает администратор @samoflowers в зависимости от района).",
        },
        {
          q: "Можно ли увидеть реальное фото букета до отправки?",
          a: "Да — просто оставьте включённой опцию фотоотчёта в корзине, и мы пришлём снимок в Telegram до выезда курьера.",
        },
        {
          q: "Какие способы оплаты вы принимаете?",
          a: "Принимаем удобную для вас оплату: Uzcard, Humo, Visa, Mastercard, переводы и наличные; онлайн-оплата Click / Payme готова к подключению.",
        },
      ],
    },
    cart: {
      title: "Ваш заказ",
      emptyTitle: "Корзина пуста",
      emptySubtitle:
        "Выберите букет из коллекции Samo Flowers или соберите композицию в Ателье.",
      exploreCta: "В каталог",
      fulfillmentLabel: "Получение",
      deliveryOption: "Доставка по Ташкенту",
      pickupOption: "Самовывоз",
      pickupPointLabel: "Самовывоз · ул. Нурафшон, массив Богкуча, 8",
      addressLabel: "Адрес в Ташкенте",
      addressPlaceholder: "Район, улица, дом, ориентир...",
      recipientLabel: "Имя получателя / отправителя",
      recipientPlaceholder: "Имя",
      phoneLabel: "Телефон / Telegram",
      phonePlaceholder: "+998 99 000 00 00",
      dateLabel: "Дата",
      todayLabel: "Сегодня",
      tomorrowLabel: "Завтра",
      customDateLabel: "Другой день",
      slotLabel: "Время",
      slots: ["~60–90 мин", "09:00 – 14:00", "14:00 – 19:00", "19:00 – 01:00"],
      anonymousToggle: "Анонимный сюрприз",
      photoBeforeToggle: "Фото букета до выезда курьера",
      cardNoteLabel: "Текст в открытку",
      cardNotePlaceholder: "Ваши тёплые слова...",
      paymentLabel: "Оплата",
      payments: ["Click / Payme", "Uzcard / Humo", "Картой / Перевод", "Наличные"],
      paymentHint: "Подтверждается с администратором в Telegram · Click / Payme готовы к подключению.",
      subtotalLabel: "Итого за цветы",
      deliveryNote:
        "Доставка по Ташкенту от 50 000 сум — точный тариф уточняется в @samoflowers.",
      sendTelegramBtn: "Оформить в @samoflowers",
      copyOrderBtn: "Копировать",
      copiedConfirm: "Скопировано",
      clearCartBtn: "Очистить",
      validationError:
        "Укажите телефон и адрес доставки (при самовывозе — только телефон).",
      customDateError: "Выберите желаемую дату доставки.",
      decreaseQty: "Уменьшить количество",
      increaseQty: "Увеличить количество",
      orderHeader: "НОВЫЙ ЗАКАЗ — SAMO FLOWERS",
      orderTotal: "Итого",
      orderFulfillment: "Получение",
      orderAddress: "Адрес",
      orderRecipient: "Имя",
      orderPhone: "Телефон",
      orderWhen: "Дата и время",
      orderPayment: "Оплата",
      orderOption: "Опция",
      orderCardNote: "Текст открытки",
      customItemCardPrefix: "Открытка",
    },
    ui: {
      addedPrefix: "Добавлено",
      undoAction: "Отменить",
      dismissAction: "Скрыть",
      mobileBagItems: "поз.",
      openBagBtn: "Корзина",
      removeItemAria: "Удалить позицию",
    },
    footer: {
      statement:
        "Цветочный бутик Samo Flowers в Ташкенте — ул. Нурафшон, массив Богкуча, 8 (м. Тинчлик).",
      demoNote: "Ежедневно 09:00 – 01:00 · Доставка по всему Ташкенту",
      copyright: "SAMO FLOWERS BOUTIQUE · SINCE 2021 · TASHKENT",
    },
  },
  uz: {
    nav: {
      runway: "Vitrina",
      archive: "Katalog",
      lab: "Atelye",
      labShort: "Atelye",
      protocol: "Butik haqida",
      studios: "Aloqa",
      bag: "Savat",
      menu: "Menyu",
      close: "Yopish",
      orderNow: "Tanlash",
    },
    hero: {
      coolerTag: "Toshkent · 2021-yildan · 09:00 – 01:00",
      wipeHint: "dan",
      wipeHintShort: "dan",
      clearBtn: "Batafsil",
      titleLine1: "Nafis muhabbat",
      titleLine2: "timsoli",
      subline:
        "Atirgul, gortenziya va pionlardan mualliflik guldastalari. Toshkent bo‘ylab har kuni 09:00 dan 01:00 gacha yetkazish.",
      ctaCatalog: "Kolleksiya",
      ctaLab: "Guldasta yig‘ish",
      specimenLabel: "Butik tanlovi",
      trustItems: [
        "Toshkentda 2021-yildan beri",
        "Har kuni 09:00 – 01:00",
        "Instagramda 66 000+ obunachi",
        "Jo‘natishdan oldin jonli surat",
      ],
    },
    runway: {
      eyebrow: "Saralangan",
      title: "Mavsumning sara guldastalari",
      subtitle:
        "Sara atirgullar, Gollandiya gortenziyalari va pionlar mat qadoq hamda atlas lentalarda.",
      scrollHint: "Surib ko‘ring",
      viewAllBtn: "To‘liq katalog",
      inspectBtn: "Batafsil",
      prevSlide: "Oldingi guldasta",
      nextSlide: "Keyingi guldasta",
    },
    archive: {
      eyebrow: "Kolleksiya",
      title: "Guldastalar, savat va sovg‘alar",
      countSuffix: "ta",
      categories: {
        all: "Barchasi",
        roses: "Atirgul va sprey",
        hydrangea: "Gortenziya va pion",
        boxes: "Savat va qutilar",
        bridal: "Kelin guldastasi",
      },
      budgets: {
        all: "Barcha narxlar",
        under800: "800k gacha",
        mid: "800k – 1.5M",
        grand: "1.5M+",
      },
      badges: {
        bestseller: "Xit",
        signature: "Butik tanlovi",
        seasonal: "Mavsum",
      },
      scentLabel: "Ifor",
      heightLabel: "Balandlik",
      vaseLifeLabel: "Turishi",
      paletteLabel: "Palitra",
      daysUnit: "kun",
      cmUnit: "sm",
      addToBag: "Savatga",
      inBagLabel: "Savatda",
      removeOne: "Olish",
      inspectBtn: "Tarkib",
      closeModal: "Yopish",
      compositionTitle: "Gullar tarkibi",
      floristNoteTitle: "Butik bezagi",
      careTitle: "Parvarish",
      addonsEyebrow: "Butik xizmati",
      addonsTitle: "Har bir buyurtmaga qo‘shimchalar",
      freeLabel: "Bepul",
      emptyTitle: "Tanlangan filtrlar bo‘yicha guldasta topilmadi",
      emptyHint:
        "Filtrlarni tozalang yoki Atelyeda o‘z byudjetingizga mos guldasta tuzing.",
      resetFilters: "Filtrlarni tozalash",
      goToBag: "Savatga o‘tish",
    },
    lab: {
      eyebrow: "Samo Atelye",
      title: "Byudjet bo‘yicha mualliflik yig‘imi",
      subtitle:
        "Rang, bezak va hajmni tanlang — florist guldastani belgilangan vaqtga yig‘ib, jo‘natishdan oldin suratini yuboradi.",
      dragHint: "3D eskizni aylantiring",
      resetView: "Tiklash",
      stemEstimatePrefix: "Hajm",
      stemUnit: "poya",
      budgetLabel: "Byudjet",
      moodLabel: "Palitra",
      wrapLabel: "Bezak",
      addonsLabel: "Qo‘shimcha",
      cardPlaceholder: "Otkritka matni yoki taqinchoq bo‘yicha izoh...",
      totalLabel: "Jami",
      addCustom: "Savatga qo‘shish",
      inBagNote: "Savatda",
    },
    protocol: {
      eyebrow: "Butik haqida",
      title: "Har bir detalga e’tibor",
      lead: "Tungi soat 01:00 gacha xizmat, jo‘natishdan avval jonli surat va Toshkent bo‘ylab ehtiyotkor yetkazish.",
      tempStamp: "Shayxontohur · Nurafshon ko‘chasi, Bog‘ko‘cha massivi, 8",
      steps: [
        {
          num: "01",
          title: "Har kuni 09:00 dan 01:00 gacha",
          text: "Tonggi tabriklar, kunduzgi guldastalar va tungi kutilmagan syurprizlarni dam olish kunlarisiz yig‘amiz.",
        },
        {
          num: "02",
          title: "Jo‘natishdan oldin tayyor surat",
          text: "Kuryer yo‘lga chiqishidan avval florist tayyor guldastaning suratini Telegramga yuboradi.",
        },
        {
          num: "03",
          title: "Toshkent bo‘ylab yetkazish va qulay to‘lov",
          text: "SAMO brend paketida yetkazib berish va buyurtmada istalgan qulay to‘lov usuli.",
        },
      ],
      conciergeEyebrow: "Byudjet bo‘yicha",
      conciergeTitle: "Florist tanlovidagi tezkor buyurtma",
      bouquetBtn: "Guldasta",
      boxBtn: "Quti yoki savat",
      tierNote: "florist tanlovi",
      addConcierge: "Tanlash",
    },
    studios: {
      eyebrow: "Manzil va aloqa",
      title: "Shayxontohur, Bog‘ko‘cha massivi, 8",
      openNow: "Hozir ochiq · 01:00 gacha",
      opensLater: "Soat 09:00 da ochiladi",
      tashkentTimePrefix: "Toshkent",
      studio: {
        name: "Samo Flowers · Butik",
        district: "Shayxontohur tumani",
        address: "Nurafshon ko‘chasi, Bog‘ko‘cha massivi, 8",
        landmark: "Mo‘ljal: «Tinchlik» metrosidan 440 m",
      },
      callBtn: "Qo‘ng‘iroq",
      telegramBtn: "@samoflowers ga yozish",
      mapBtn: "Yandex Xarita",
      eventsTitle: "Kelin guldastalari va maxsus buyurtmalar",
      eventsDesc:
        "Oq pion va kallalardan kelin guldastalari, bayram savatlari, sovg‘a qutilari hamda @raysilver1 kumush to‘plamlari.",
      eventTypes: [
        "Kelin guldastasi",
        "Quti yoki savat",
        "@raysilver1 bilan to‘plam",
      ],
      datePlaceholder: "Tadbir sanasi",
      volumePlaceholder: "Byudjet yoki istaklar",
      sendBriefTelegram: "@samoflowers ga yuborish",
      copyBrief: "Nusxalash",
      copiedBrief: "Nusxalandi",
      briefFormat: "Format",
      briefDate: "Sana",
      briefScale: "Byudjet / tafsilot",
      briefBranch: "Butik",
      faqEyebrow: "Savollar",
      faqTitle: "Yetkazib berish va to‘lov",
      faqs: [
        {
          q: "Samo Flowers butiki nechagacha ishlaydi?",
          a: "Har kuni soat 09:00 dan tungi 01:00 gacha: Toshkent, Nurafshon ko‘chasi, Bog‘ko‘cha massivi, 8 (Tinchlik metrosidan 440 m).",
        },
        {
          q: "Toshkent bo‘ylab yetkazib berish narxi qancha?",
          a: "Shahar bo‘ylab yetkazib berish (mo‘ljal 50 000 so‘mdan, aniq narxni manzil bo‘yicha @samoflowers administratori tasdiqlaydi).",
        },
        {
          q: "Yuborishdan oldin guldasta suratini ko‘rsatasizmi?",
          a: "Ha — savatda foto-hisobot belgisini qoldiring, kuryer chiqishidan oldin Telegramga surat yuboramiz.",
        },
        {
          q: "Qanday to‘lov usullari mavjud?",
          a: "Uzcard, Humo, Visa, Mastercard, o‘tkazma va naqd to‘lov; Click / Payme onlayn to‘lovlari ulashga tayyor.",
        },
      ],
    },
    cart: {
      title: "Buyurtma",
      emptyTitle: "Savat bo‘sh",
      emptySubtitle:
        "Samo Flowers kolleksiyasidan guldasta tanlang yoki Atelyeda yarating.",
      exploreCta: "Katalogga o‘tish",
      fulfillmentLabel: "Olish usuli",
      deliveryOption: "Toshkent bo‘ylab yetkazish",
      pickupOption: "Olib ketish",
      pickupPointLabel: "Olib ketish · Nurafshon, Bog‘ko‘cha massivi, 8",
      addressLabel: "Toshkentdagi manzil",
      addressPlaceholder: "Tuman, ko‘cha, uy, mo‘ljal...",
      recipientLabel: "Qabul qiluvchi / buyurtmachi",
      recipientPlaceholder: "Ism",
      phoneLabel: "Telefon / Telegram",
      phonePlaceholder: "+998 99 000 00 00",
      dateLabel: "Sana",
      todayLabel: "Bugun",
      tomorrowLabel: "Ertaga",
      customDateLabel: "Boshqa sana",
      slotLabel: "Vaqt",
      slots: ["~60–90 daq", "09:00 – 14:00", "14:00 – 19:00", "19:00 – 01:00"],
      anonymousToggle: "Anonim syurpriz",
      photoBeforeToggle: "Jo‘natishdan oldin surat yuborish",
      cardNoteLabel: "Otkritka matni",
      cardNotePlaceholder: "Samimiy tilaklar...",
      paymentLabel: "To‘lov",
      payments: ["Click / Payme", "Uzcard / Humo", "Karta / O‘tkazma", "Naqd"],
      paymentHint: "Telegramda administrator bilan tasdiqlanadi · Click / Payme ulashga tayyor.",
      subtotalLabel: "Gullar jami",
      deliveryNote:
        "Toshkent bo‘ylab yetkazish 50 000 so‘mdan — aniq summa @samoflowers da aniqlanadi.",
      sendTelegramBtn: "@samoflowers ga yuborish",
      copyOrderBtn: "Nusxalash",
      copiedConfirm: "Nusxalandi",
      clearCartBtn: "Tozalash",
      validationError:
        "Telefon va yetkazish manzilini kiriting (olib ketishda faqat telefon).",
      customDateError: "Kerakli yetkazish sanasini tanlang.",
      decreaseQty: "Sonini kamaytirish",
      increaseQty: "Sonini oshirish",
      orderHeader: "YANGI BUYURTMA — SAMO FLOWERS",
      orderTotal: "Jami",
      orderFulfillment: "Olish usuli",
      orderAddress: "Manzil",
      orderRecipient: "Ism",
      orderPhone: "Telefon",
      orderWhen: "Sana va vaqt",
      orderPayment: "To‘lov",
      orderOption: "Qo‘shimcha",
      orderCardNote: "Otkritka matni",
      customItemCardPrefix: "Otkritka",
    },
    ui: {
      addedPrefix: "Qo‘shildi",
      undoAction: "Bekor qilish",
      dismissAction: "Yopish",
      mobileBagItems: "ta",
      openBagBtn: "Savat",
      removeItemAria: "Olib tashlash",
    },
    footer: {
      statement:
        "Toshkentdagi Samo Flowers gullar butiki — Nurafshon ko‘chasi, Bog‘ko‘cha massivi, 8 (Tinchlik metrosi).",
      demoNote: "Har kuni 09:00 – 01:00 · Toshkent bo‘ylab yetkazib berish",
      copyright: "SAMO FLOWERS BOUTIQUE · SINCE 2021 · TASHKENT",
    },
  },
  en: {
    nav: {
      runway: "Showcase",
      archive: "Collection",
      lab: "Atelier",
      labShort: "Atelier",
      protocol: "The House",
      studios: "Visit",
      bag: "Bag",
      menu: "Menu",
      close: "Close",
      orderNow: "Shop Blooms",
    },
    hero: {
      coolerTag: "Tashkent · Since 2021 · 09:00 – 01:00",
      wipeHint: "from",
      wipeHintShort: "from",
      clearBtn: "View bouquet",
      titleLine1: "An exquisite",
      titleLine2: "expression of love",
      subline:
        "Signature roses, Dutch hydrangeas, and peonies crafted to order. Delivered across Tashkent daily until 01:00.",
      ctaCatalog: "Collection",
      ctaLab: "Bespoke Atelier",
      specimenLabel: "House Selection",
      trustItems: [
        "In Tashkent since 2021",
        "Open daily 09:00 – 01:00",
        "66,000+ on Instagram",
        "Live photo before dispatch",
      ],
    },
    runway: {
      eyebrow: "Curated Edit",
      title: "Seasonal Signatures",
      subtitle:
        "Velvet roses, Dutch hydrangeas, and peonies styled in matte couture wrap with satin ribbons.",
      scrollHint: "Scroll or swipe",
      viewAllBtn: "Full Collection",
      inspectBtn: "Details",
      prevSlide: "Previous bouquet",
      nextSlide: "Next bouquet",
    },
    archive: {
      eyebrow: "The Collection",
      title: "Bouquets, Baskets & Coffrets",
      countSuffix: "items",
      categories: {
        all: "All",
        roses: "Roses & Spray",
        hydrangea: "Hydrangeas & Peonies",
        boxes: "Baskets & Gift Boxes",
        bridal: "Bridal",
      },
      budgets: {
        all: "All Budgets",
        under800: "Up to 800k",
        mid: "800k – 1.5M",
        grand: "1.5M+",
      },
      badges: {
        bestseller: "Popular",
        signature: "House Edit",
        seasonal: "Seasonal",
      },
      scentLabel: "Scent",
      heightLabel: "Height",
      vaseLifeLabel: "Vase Life",
      paletteLabel: "Palette",
      daysUnit: "days",
      cmUnit: "cm",
      addToBag: "Add to Bag",
      inBagLabel: "In Bag",
      removeOne: "Remove",
      inspectBtn: "Details",
      closeModal: "Close",
      compositionTitle: "Stem Composition",
      floristNoteTitle: "Boutique Notes",
      careTitle: "Home Care",
      addonsEyebrow: "House Services",
      addonsTitle: "Compliments of the House",
      freeLabel: "Included",
      emptyTitle: "No arrangements match these filters",
      emptyHint:
        "Reset filters or compose a bespoke bouquet to your exact budget in our Atelier.",
      resetFilters: "Reset filters",
      goToBag: "Open Bag",
    },
    lab: {
      eyebrow: "Bespoke Atelier",
      title: "Composed to your budget",
      subtitle:
        "Select palette, vessel, and scale — our florists craft your arrangement fresh and share a photo before courier departure.",
      dragHint: "Orbit 3D sketch",
      resetView: "Reset",
      stemEstimatePrefix: "Scale",
      stemUnit: "stems",
      budgetLabel: "Budget",
      moodLabel: "Palette",
      wrapLabel: "Presentation",
      addonsLabel: "Include",
      cardPlaceholder: "Note for gift card or @raysilver1 request...",
      totalLabel: "Total",
      addCustom: "Add to Order",
      inBagNote: "In Bag",
    },
    protocol: {
      eyebrow: "The House",
      title: "Crafted in every detail",
      lead: "Open until 1 AM every night, live pre-dispatch photography on Telegram, and careful delivery across every Tashkent district.",
      tempStamp: "Shaykhantahur · Nurafshon St, Bogkucha 8",
      steps: [
        {
          num: "01",
          title: "Open Daily 09:00 – 01:00",
          text: "From morning greetings to late-night romantic surprises, our boutique stays open seven days a week.",
        },
        {
          num: "02",
          title: "Live Photo Before Dispatch",
          text: "Before handing off to our courier, we share a clear photograph of your finished bouquet on Telegram.",
        },
        {
          num: "03",
          title: "Citywide Delivery & Flexible Payment",
          text: "Protected courier handoff in SAMO carrier bags with your preferred payment option.",
        },
      ],
      conciergeEyebrow: "By Budget",
      conciergeTitle: "Florist’s-Choice Quick Order",
      bouquetBtn: "Hand-Tied",
      boxBtn: "Box or Basket",
      tierNote: "florist’s choice",
      addConcierge: "Select",
    },
    studios: {
      eyebrow: "Visit & Contact",
      title: "Shaykhantahur, Bogkucha 8",
      openNow: "Open now · until 01:00",
      opensLater: "Opens at 09:00",
      tashkentTimePrefix: "Tashkent",
      studio: {
        name: "Samo Flowers · Boutique",
        district: "Shaykhantahur District",
        address: "Nurafshon St, Bogkucha Residential Area, 8",
        landmark: "Landmark: 440 m from Tinchlik Metro",
      },
      callBtn: "Call",
      telegramBtn: "Message @samoflowers",
      mapBtn: "Yandex Maps",
      eventsTitle: "Bridal & Bespoke Commissions",
      eventsDesc:
        "White peony and calla bridal bouquets, celebration baskets, gift coffrets, and silver jewelry pairings with @raysilver1.",
      eventTypes: [
        "Bridal Bouquet",
        "Box or Basket",
        "@raysilver1 Gift Set",
      ],
      datePlaceholder: "Event date",
      volumePlaceholder: "Budget or preferences",
      sendBriefTelegram: "Send to @samoflowers",
      copyBrief: "Copy brief",
      copiedBrief: "Copied",
      briefFormat: "Format",
      briefDate: "Date",
      briefScale: "Budget / notes",
      briefBranch: "Boutique",
      faqEyebrow: "Questions",
      faqTitle: "Delivery & Payment",
      faqs: [
        {
          q: "What are Samo Flowers’ opening hours?",
          a: "We are open daily from 09:00 until 01:00 at Nurafshon St, Bogkucha 8 (440 m from Tinchlik metro).",
        },
        {
          q: "How does delivery across Tashkent work?",
          a: "We deliver citywide across Tashkent (reference fare from 50,000 UZS, confirmed by @samoflowers based on district).",
        },
        {
          q: "Can I approve a photo before delivery?",
          a: "Yes — keep the pre-dispatch photo option enabled in your bag and we will send a snapshot on Telegram before courier pickup.",
        },
        {
          q: "Which payment methods do you accept?",
          a: "Uzcard, Humo, Visa, Mastercard, bank transfers, and cash are accepted; online Click / Payme checkout is ready to connect.",
        },
      ],
    },
    cart: {
      title: "Your Order",
      emptyTitle: "Your bag is empty",
      emptySubtitle:
        "Choose a bouquet from the Samo Flowers collection or compose one in the Atelier.",
      exploreCta: "Browse Collection",
      fulfillmentLabel: "Fulfillment",
      deliveryOption: "Tashkent Delivery",
      pickupOption: "Boutique Pickup",
      pickupPointLabel: "Pickup · Nurafshon St, Bogkucha 8",
      addressLabel: "Tashkent Address",
      addressPlaceholder: "District, street, house, landmark...",
      recipientLabel: "Your / Recipient Name",
      recipientPlaceholder: "Name",
      phoneLabel: "Phone / Telegram",
      phonePlaceholder: "+998 99 000 00 00",
      dateLabel: "Date",
      todayLabel: "Today",
      tomorrowLabel: "Tomorrow",
      customDateLabel: "Other date",
      slotLabel: "Window",
      slots: ["~60–90 min", "09:00 – 14:00", "14:00 – 19:00", "19:00 – 01:00"],
      anonymousToggle: "Anonymous surprise",
      photoBeforeToggle: "Pre-dispatch Telegram photo",
      cardNoteLabel: "Gift Card Message",
      cardNotePlaceholder: "Write your message...",
      paymentLabel: "Payment",
      payments: ["Click / Payme", "Uzcard / Humo", "Card / Transfer", "Cash"],
      paymentHint: "Confirmed with our team in Telegram · Click / Payme ready to connect.",
      subtotalLabel: "Flowers Subtotal",
      deliveryNote:
        "Tashkent delivery from 50,000 UZS — final fare confirmed via @samoflowers.",
      sendTelegramBtn: "Send to @samoflowers",
      copyOrderBtn: "Copy",
      copiedConfirm: "Copied",
      clearCartBtn: "Clear",
      validationError:
        "Please enter your phone number and delivery address (phone only for pickup).",
      customDateError: "Please choose your desired delivery date.",
      decreaseQty: "Decrease quantity",
      increaseQty: "Increase quantity",
      orderHeader: "NEW ORDER — SAMO FLOWERS",
      orderTotal: "Total",
      orderFulfillment: "Fulfillment",
      orderAddress: "Address",
      orderRecipient: "Name",
      orderPhone: "Phone",
      orderWhen: "Date & Window",
      orderPayment: "Payment",
      orderOption: "Option",
      orderCardNote: "Gift Card Note",
      customItemCardPrefix: "Card",
    },
    ui: {
      addedPrefix: "Added",
      undoAction: "Undo",
      dismissAction: "Close",
      mobileBagItems: "items",
      openBagBtn: "Bag",
      removeItemAria: "Remove item",
    },
    footer: {
      statement:
        "Samo Flowers Boutique in Tashkent — Nurafshon St, Bogkucha 8 (Tinchlik Metro).",
      demoNote: "Open daily 09:00 – 01:00 · Delivery across Tashkent",
      copyright: "SAMO FLOWERS BOUTIQUE · SINCE 2021 · TASHKENT",
    },
  },
};
