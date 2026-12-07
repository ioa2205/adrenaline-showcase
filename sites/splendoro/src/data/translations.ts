import type { BadgeKey, DessertCategory, Language, TinSize } from "./catalog";

export interface UnboxingStep {
  roman: string;
  title: string;
  subtitle: string;
  detail: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface TranslationBundle {
  ui: {
    cursorView: string;
    scrollCue: string;
    galleryView: string;
    indexView: string;
    stageEyebrow: string;
    stageSwitchHint: string;
    inBagShort: string;
    undoAction: string;
    removeFromOrder: string;
    addedToOrder: string;
    swipeHint: string;
  };
  nav: {
    collection: string;
    giftSets: string;
    ritual: string;
    story: string;
    corporate: string;
    bag: string;
    openMenu: string;
    closeMenu: string;
    openBag: string;
    itemsLabel: string;
  };
  hero: {
    announcement: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    grandLabel: string;
    petiteLabel: string;
    pressStrip: {
      label: string;
      value: string;
    }[];
  };
  collection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    flagshipHeading: string;
    allHeading: string;
    categories: Record<"all" | DessertCategory, string>;
    badges: Record<BadgeKey, string>;
    sizes: Record<TinSize, { name: string; tag: string }>;
    temperature: {
      chilled: string;
      frozen: string;
    };
    confirmAvailabilityNote: string;
    grandOnlyNote: string;
    addToBag: string;
    addedFeedback: string;
    tastingNotesBtn: string;
    layersHeading: string;
    profileLabels: {
      intensity: string;
      sweetness: string;
      richness: string;
    };
    storageLabel: string;
    storageChilled: string;
    storageFrozen: string;
    closeModal: string;
  };
  trio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    insightQuote: string;
    presetTrioName: string;
    presetTrioDesc: string;
    presetDuoName: string;
    presetDuoDesc: string;
    trayTitle: string;
    selectedCount: string;
    emptySlot: string;
    pickFlavorsHint: string;
    occasionPresets: string[];
    cardNoteLabel: string;
    cardNotePlaceholder: string;
    cardPreviewLabel: string;
    cardDefaultWish: string;
    addSetBtn: string;
    addedSetBtn: string;
    viewBagBtn: string;
    clearSlots: string;
  };
  ritual: {
    eyebrow: string;
    title: string;
    subtitle: string;
    plateCaption: string;
    steps: UnboxingStep[];
  };
  story: {
    eyebrow: string;
    title: string;
    etymology: string;
    etymologyMeaning: string;
    leadParagraph: string;
    paragraphs: string[];
    founders: {
      name: string;
      role: string;
      project: string;
    }[];
    milestones: {
      value: string;
      label: string;
    }[];
    pressLinkLabel: string;
  };
  corporate: {
    eyebrow: string;
    title: string;
    subtitle: string;
    features: string[];
    quantityLabel: string;
    customQtyLabel: string;
    formatMixLabel: string;
    mixOptions: {
      grand: string;
      petite: string;
      mixed: string;
    };
    companyLabel: string;
    companyPlaceholder: string;
    dateLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    estimateLabel: string;
    estimateSub: string;
    submitBtn: string;
    copiedToast: string;
    callConcierge: string;
    telegramLabels: {
      header: string;
      company: string;
      qty: string;
      pcs: string;
      format: string;
      budget: string;
      date: string;
      note: string;
    };
  };
  logistics: {
    eyebrow: string;
    title: string;
    cards: {
      title: string;
      items: string[];
      footnote?: string;
    }[];
    faqEyebrow: string;
    faqTitle: string;
    faqs: FaqEntry[];
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySub: string;
    browseBtn: string;
    clearAll: string;
    setLabel: string;
    fulfillmentLabel: string;
    fulfillmentOptions: {
      pickup: { title: string; desc: string };
      tashkent: { title: string; desc: string };
      regional: { title: string; desc: string };
    };
    tashkentFeeNote: string;
    regionalAdvisoryTitle: string;
    regionalGrandWarning: string;
    regionalFrozenWarning: string;
    regionalGeneralNote: string;
    dateLabel: string;
    timeLabel: string;
    timeWindowHint: string;
    paymentLabel: string;
    paymentOptions: {
      click: string;
      payme: string;
      card: string;
      cash: string;
    };
    paymentConfirmNote: string;
    giftNoteLabel: string;
    giftNotePlaceholder: string;
    subtotalLabel: string;
    sendTelegramBtn: string;
    copyBtn: string;
    copiedConfirm: string;
    callBtn: string;
    telegramLabels: {
      header: string;
      card: string;
      subtotal: string;
      fulfillment: string;
      dateTime: string;
      payment: string;
      note: string;
    };
  };
  footer: {
    hoursLabel: string;
    sisterLabel: string;
    preOrderLabel: string;
    rights: string;
    demoNote: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  ru: {
    ui: {
      cursorView: "Открыть",
      scrollCue: "Листайте вниз",
      galleryView: "Галерея",
      indexView: "Индекс",
      stageEyebrow: "Сцена вкусов · Выбор дома",
      stageSwitchHint: "Выберите вкус для дегустации",
      inBagShort: "в заказе",
      undoAction: "Отменить",
      removeFromOrder: "Убрать из заказа",
      addedToOrder: "Добавлено в заказ",
      swipeHint: "Свайпните вкус",
    },
    nav: {
      collection: "Коллекция",
      giftSets: "Подарочные сеты",
      ritual: "Распаковка",
      story: "О доме",
      corporate: "Корпоративам",
      bag: "Корзина",
      openMenu: "Меню",
      closeMenu: "Закрыть",
      openBag: "Открыть корзину",
      itemsLabel: "позиций",
    },
    hero: {
      announcement:
        "18 ДЕКАБРЯ 2025 – 2026 · ПЕРВЫЙ ГОД SPLENDØRO · ОТКРЫТ ПРЕДЗАКАЗ К НОВОМУ ГОДУ",
      eyebrow: "ТАШКЕНТ · АВТОРСКИЕ ДЕСЕРТЫ В БАНОЧКАХ",
      title: "Десерт, который открывают как ювелирный подарок",
      subtitle:
        "Нежные многослойные десерты на несколько персон из отборных европейских ингредиентов. В коллекционных металлических баночках, которые хочется оставить навсегда.",
      ctaPrimary: "Выбрать вкус",
      ctaSecondary: "Собрать сет на выбор",
      grandLabel: "Большая баночка · 1 000 000 UZS",
      petiteLabel: "Малая баночка · 500 000 UZS",
      pressStrip: [
        { label: "Spot.uz · Кейс года", value: "Окупили $18K за 12 дней" },
        { label: "Instagram @splendoro.uz", value: "52.4K подписчиков" },
        { label: "Партнёрская витрина", value: "«Рыбное Местечко»" },
        { label: "Приём предзаказов", value: "Ежедневно 10:00–22:00" },
      ],
    },
    collection: {
      eyebrow: "ДЕГУСТАЦИОННАЯ КАРТА",
      title: "Коллекция вкусов",
      subtitle:
        "Фирменные рецептуры, авторское джелато L’Artisan и лимитированные выпуски. Каждый десерт подаётся с фирменной гравированной ложкой.",
      flagshipHeading: "Избранные фавориты дома",
      allHeading: "Полная палитра вкусов",
      categories: {
        all: "Все вкусы",
        signature: "Основная линия",
        gelato: "Джелато L'Artisan",
        atelier: "Ателье-лимитки",
      },
      badges: {
        flagship: "Бестселлер №1",
        bestseller: "Хит продаж",
        favorite: "Выбор гостей",
        cold: "L'Artisan -18°C",
        limited: "Лимитировано",
      },
      sizes: {
        grand: { name: "Grand", tag: "1 000 000 UZS" },
        petite: { name: "Petite", tag: "500 000 UZS" },
      },
      temperature: {
        chilled: "Холодильник +2..+6°C",
        frozen: "Морозильник -18°C",
      },
      confirmAvailabilityNote: "Наличие партии уточняется консьержем",
      grandOnlyNote: "Только формат Grand",
      addToBag: "В корзину",
      addedFeedback: "Добавлено",
      tastingNotesBtn: "О составе",
      layersHeading: "Архитектура слоёв",
      profileLabels: {
        intensity: "Насыщенность",
        sweetness: "Сладость",
        richness: "Текстура",
      },
      storageLabel: "Хранение",
      storageChilled: "Хранить в холодильнике (+2°C до +6°C)",
      storageFrozen: "Хранить строго в морозильной камере (-18°C)",
      closeModal: "Закрыть",
    },
    trio: {
      eyebrow: "АВТОРСКИЙ КОМПОЗЕР ПОДАРКОВ",
      title: "Соберите свой дегустационный сет",
      subtitle:
        "Не можете выбрать один вкус? Выберите три баночки Petite для знакомства с коллекцией или дуэт Grand для праздничного стола и приёма гостей.",
      insightQuote:
        "«Когда перед гостем три небольшие баночки с разными вкусами, устоять невозможно — хочется открыть каждую.»",
      presetTrioName: "Дегустационное трио · 3 × Petite",
      presetTrioDesc: "Три разных вкуса по 500 000 UZS — идеально в гости и для семьи",
      presetDuoName: "Праздничный дуэт · 2 × Grand",
      presetDuoDesc: "Две большие баночки по 1 000 000 UZS для торжеств и Нового года",
      trayTitle: "Ваша подарочная композиция",
      selectedCount: "Выбрано слотов",
      emptySlot: "Выберите вкус ниже",
      pickFlavorsHint: "Нажмите на вкус, чтобы добавить в сет",
      occasionPresets: [
        "С Новым годом!",
        "С днём рождения!",
        "С тёплой благодарностью",
      ],
      cardNoteLabel: "Текст для именной открытки (по желанию)",
      cardNotePlaceholder: "Например: С Новым годом! Самым близким с теплом…",
      cardPreviewLabel: "Именная открытка в комплекте",
      cardDefaultWish: "С теплом и самыми светлыми пожеланиями…",
      addSetBtn: "Добавить сет в корзину",
      addedSetBtn: "Сет добавлен в корзину",
      viewBagBtn: "Открыть корзину",
      clearSlots: "Сбросить",
    },
    ritual: {
      eyebrow: "РИТУАЛ РАСПАКОВКИ",
      title: "Искусство дарения в шести деталях",
      subtitle:
        "Каждая деталь упаковки SPLENDØRO создана в сотрудничестве с брендинговым агентством MotoMoto так, чтобы её было невозможно выбросить — от шуршащей золотой бумаги до гравированной металлической ложки.",
      plateCaption:
        "Набор вручается в белом плетёном тоут-пакете или небесном мешочке с сургучной печатью.",
      steps: [
        {
          roman: "I",
          title: "Плетёный тоут и мешочек со звёздами",
          subtitle: "Первый тактильный жест",
          detail:
            "Структурированный белый тоут-пакет с лентами и тканевый мешочек на кулиске с фирменным небесным орнаментом SPLENDØRO — эстетика подарка чувствуется ещё до открытия.",
        },
        {
          roman: "II",
          title: "Золотая бумага и сургучная печать",
          subtitle: "Эффект новогоднего сюрприза",
          detail:
            "Шуршащая золотая бумага тишью, атласная лента и золотая сургучная печать превращают распаковку в маленький праздник, которым гости делятся в Stories.",
        },
        {
          roman: "III",
          title: "Коллекционная жестяная баночка",
          subtitle: "До 180°C · Не окисляется",
          detail:
            "Прочная матово-кремовая баночка с крышкой цвета шампань рассчитана на вторую жизнь: она не окисляется и выдерживает температуру до 180°C — идеально для хранения или запекания дома.",
        },
        {
          roman: "IV",
          title: "Металлическая ложка с гравировкой",
          subtitle: "Никакого пластика или дерева",
          detail:
            "Тяжёлая металлическая десертная ложка с фирменной гравировкой SPLENDØRO — создана специально, чтобы с комфортом черпать все слои десерта.",
        },
        {
          roman: "V",
          title: "Многоразовая салфетка и магнит",
          subtitle: "Вещи, которые остаются с вами",
          detail:
            "Тканевая салфетка с фирменным знаком (для стола, очков или автомобиля) и коллекционный магнит, чтобы частичка дома оставалась рядом каждый день.",
        },
        {
          roman: "VI",
          title: "Фирменная карточка основательницы",
          subtitle: "With love from Gulshoda Gulyamova",
          detail:
            "Именная памятка с рекомендациями по хранению, контактами консьержа и личной подписью создательницы бренда Гульшоды Гулямовой.",
        },
      ],
    },
    story: {
      eyebrow: "ИСТОРИЯ ДОМА",
      title: "Splendid + Oro: созвучие восхищения и золота",
      etymology: "18 ДЕКАБРЯ 2025 · ТАШКЕНТ · ОКУПИЛИ ЗАПУСК ЗА 12 ДНЕЙ",
      etymologyMeaning: "«Восхитительное золото»",
      leadParagraph:
        "SPLENDØRO родился из союза двух семейных кондитерских вселенных Ташкента — визуального искусства Oro Cakes Гульшоды Гулямовой и технологического мастерства L’Artisan Лазиза Гулямова.",
      paragraphs: [
        "Когда в декабре 2025 года супруги запустили проект мягких десертов в металлических баночках, дизайн каждой детали — от орбит на крышке до толщины металла ложки — прорабатывался до миллиметра с командой MotoMoto.",
        "Первые 250 баночек разлетелись за новогодние праздники, а стартовые инвестиции в $18 000 окупились всего за 12 дней. Главный принцип остаётся неизменным: 100% европейские ингредиенты, где себестоимость самого десерта вдвое выше стоимости его ювелирной упаковки.",
      ],
      founders: [
        {
          name: "Гульшода Гулямова",
          role: "Концепция, эстетика и декор",
          project: "Основательница Oro Cakes & Oro Café",
        },
        {
          name: "Лазиз Гулямов",
          role: "Рецептуры, баланс вкуса и технология",
          project: "Основатель L’Artisan Gelato",
        },
      ],
      milestones: [
        { value: "12 дней", label: "Полная окупаемость запуска" },
        { value: "52.4K", label: "Аудитория в Instagram" },
        { value: "250+", label: "Баночек в первый Новый год" },
        { value: "2×", label: "Себестоимость начинки выше тары" },
      ],
      pressLinkLabel: "Читать большое интервью на Spot.uz",
    },
    corporate: {
      eyebrow: "НОВЫЙ ГОД И КОРПОРАТИВНЫЙ КОНСЬЕРЖ",
      title: "Деловые подарки, о которых говорят весь год",
      subtitle:
        "Для партнёров, топ-менеджмента и ключевых клиентов в Ташкенте. Персонализированные поздравительные карточки, фиксированное бронирование партий к вашей дате и бережная логистика.",
      features: [
        "Бронирование партий от 5 до 100+ баночек к 20–31 декабря",
        "Вложение персональной открытки с поздравлением компании",
        "Гибкая комбинация форматов Grand (1M) и Petite (500K)",
        "Предзаказ и подтверждение с персональным менеджером",
      ],
      quantityLabel: "Количество баночек",
      customQtyLabel: "Своё кол-во",
      formatMixLabel: "Формат набора",
      mixOptions: {
        grand: "Только Grand (1M)",
        petite: "Только Petite (500K)",
        mixed: "Микс 50/50",
      },
      companyLabel: "Компания или имя контактного лица",
      companyPlaceholder: "Например: Orient Capital / Азиза",
      dateLabel: "Желаемая дата вручения",
      noteLabel: "Пожелания по вкусам или тексту открытки",
      notePlaceholder: "Например: Paris Dark и Dubai Sunrise, открытка с логотипом",
      estimateLabel: "Ориентировочный бюджет партии",
      estimateSub: "Точное наличие и сроки производства подтверждает консьерж",
      submitBtn: "Отправить заявку в Telegram @splendoro_uz",
      copiedToast: "Бриф скопирован в буфер — вставлен в сообщение для @splendoro_uz",
      callConcierge: "Позвонить консьержу",
      telegramLabels: {
        header: "SPLENDØRO — Корпоративный запрос",
        company: "Компания / Контакт",
        qty: "Количество",
        pcs: "шт.",
        format: "Формат",
        budget: "Ориентир бюджета",
        date: "Желаемая дата",
        note: "Пожелания / открытка",
      },
    },
    logistics: {
      eyebrow: "БУТИКИ, ДОСТАВКА И ЗАБОТА",
      title: "Как получить и сохранить совершенство вкуса",
      cards: [
        {
          title: "Где приобрести в Ташкенте",
          items: [
            "Самовывоз из ателье по предварительному бронированию (10:00–22:00)",
            "Фирменные вращающиеся витрины в гастромаркете «Рыбное Местечко» (@rmmart_uz)",
            "Скоро открытие фирменного островка в Tashkent City Mall",
          ],
        },
        {
          title: "Доставка и регионы",
          items: [
            "По Ташкенту: Яндекс Доставка (или Millennium Taxi при оплате наличными) — тариф доставки оплачивается клиентом отдельно",
            "Самарканд и Бухара: регулярная отправка малых баночек Petite (логистика организуется с рекомендациями ателье)",
          ],
        },
        {
          title: "Правила хранения",
          items: [
            "Классические мягкие десерты и ателье-позиции хранить в холодильнике (+2°C до +6°C)",
            "Джелато L’Artisan × Splendoro хранить строго в морозилке (-18°C); для регионов — термобокс с сухим льдом",
          ],
        },
      ],
      faqEyebrow: "КОНСЬЕРЖ-СПРАВКА",
      faqTitle: "Частые вопросы перед предзаказом",
      faqs: [
        {
          q: "На сколько персон рассчитана одна баночка?",
          a: "Баночка Grand (1 000 000 UZS) создана как щедрый десерт на компанию или праздничный стол, а формат Petite (500 000 UZS) идеально подходит для двоих, уютного чаепития или знакомства сразу с несколькими вкусами.",
        },
        {
          q: "Как оформить и оплатить предзаказ?",
          a: "Выберите вкусы на сайте — корзина сформирует готовое сообщение и отправит его в Telegram-консьерж @splendoro_uz (ежедневно 10:00–22:00). Менеджер подтвердит наличие свежего выпуска и согласует удобную оплату (Click, Payme, перевод или наличные при доставке Millennium Taxi).",
        },
        {
          q: "Можно ли отложить десерт без предоплаты?",
          a: "Вы можете уточнить наличие готовых баночек на день визита и попросить отложить позицию для самовывоза. Для крупных праздничных партий и корпоративных заказов требуется раннее бронирование.",
        },
        {
          q: "Как доставляются заказы в Самарканд и Бухару?",
          a: "В регионы мы отправляем малые баночки Petite. Клиент организует междугороднюю доставку, а наши специалисты дают точные рекомендации по перевозке — включая термобоксы с сухим льдом для холодных позиций L’Artisan.",
        },
        {
          q: "Правда ли, что металлическую баночку можно использовать повторно?",
          a: "Да. Наши баночки не окисляются, рассчитаны на многократное использование для хранения дома и выдерживают нагрев до 180°C в духовом шкафу.",
        },
        {
          q: "Будут ли десерты без сахара / в формате ПП?",
          a: "Да, команда уже разрабатывает отдельную камерную мини-линию из 2–3 ПП-десертов, не смешивая её с классической палитрой. Следите за анонсами в @splendoro.uz.",
        },
      ],
    },
    cart: {
      title: "Ваш заказ",
      emptyTitle: "Ваша подарочная корзина пуста",
      emptySub:
        "Выберите авторские десерты из коллекции или соберите индивидуальный сет из трёх баночек Petite.",
      browseBtn: "Перейти к коллекции",
      clearAll: "Очистить",
      setLabel: "Сет",
      fulfillmentLabel: "Способ получения",
      fulfillmentOptions: {
        pickup: {
          title: "Самовывоз из ателье",
          desc: "Ташкент · По готовности (10:00–22:00)",
        },
        tashkent: {
          title: "Доставка по Ташкенту",
          desc: "Яндекс Доставка или Millennium Taxi",
        },
        regional: {
          title: "Самарканд / Бухара",
          desc: "Междугородняя отправка (малые баночки)",
        },
      },
      tashkentFeeNote:
        "Стоимость курьерской доставки (Яндекс / Millennium Taxi) оплачивается отдельно при получении.",
      regionalAdvisoryTitle: "Условия отправки в регионы",
      regionalGrandWarning:
        "Для отправки в Самарканд и Бухару стандартно используются малые баночки Petite (500 000 UZS). Консьерж поможет адаптировать ваш заказ.",
      regionalFrozenWarning:
        "В заказе есть холодное джелато L’Artisan (-18°C): для региональной перевозки потребуется термобокс с сухим льдом.",
      regionalGeneralNote:
        "Логистику в другой город организует получатель по рекомендациям нашего ателье.",
      dateLabel: "Желаемая дата",
      timeLabel: "Удобное время",
      timeWindowHint: "Приём предзаказов: 10:00–22:00",
      paymentLabel: "Предпочтительный способ оплаты",
      paymentOptions: {
        click: "Click",
        payme: "Payme",
        card: "Перевод на карту",
        cash: "Наличные (Millennium Taxi)",
      },
      paymentConfirmNote:
        "Финальное подтверждение наличия и ссылки на оплату отправляет консьерж в Telegram.",
      giftNoteLabel: "Открытка или комментарий к заказу",
      giftNotePlaceholder: "Текст поздравления на открытку или уточнение по доставке…",
      subtotalLabel: "Итого за десерты",
      sendTelegramBtn: "Отправить предзаказ в Telegram @splendoro_uz",
      copyBtn: "Скопировать текст заказа",
      copiedConfirm: "Текст заказа скопирован в буфер обмена",
      callBtn: "Позвонить +998 77 117-67-67",
      telegramLabels: {
        header: "SPLENDØRO — Новый предзаказ",
        card: "Открытка",
        subtotal: "Итого за десерты",
        fulfillment: "Получение",
        dateTime: "Дата и время",
        payment: "Оплата",
        note: "Комментарий / открытка",
      },
    },
    footer: {
      hoursLabel: "Предзаказы ежедневно",
      sisterLabel: "Семейные проекты",
      preOrderLabel: "Консьерж в Telegram",
      rights: "SPLENDØRO · Премиальные подарочные десерты · Ташкент",
      demoNote:
        "Цифровой бутик · Поддержка Click / Payme и Telegram-консьержа",
    },
  },
  uz: {
    ui: {
      cursorView: "Ko'rish",
      scrollCue: "Pastga suring",
      galleryView: "Galereya",
      indexView: "Ro'yxat",
      stageEyebrow: "Ta'mlar sahnasi · Uy tanlovi",
      stageSwitchHint: "Degustatsiya uchun ta'mni tanlang",
      inBagShort: "buyurtmada",
      undoAction: "Bekor qilish",
      removeFromOrder: "Buyurtmadan olib tashlash",
      addedToOrder: "Buyurtmaga qo'shildi",
      swipeHint: "Ta'mni suring",
    },
    nav: {
      collection: "Kolleksiya",
      giftSets: "Sovg'a to'plamlari",
      ritual: "Qadoq rituli",
      story: "Brend haqida",
      corporate: "Korporativ",
      bag: "Savat",
      openMenu: "Menyu",
      closeMenu: "Yopish",
      openBag: "Savatni ochish",
      itemsLabel: "ta",
    },
    hero: {
      announcement:
        "18 DEKABR 2025 – 2026 · SPLENDØRO 1 YOSHDA · YANGI YIL OLDINDAN BUYURTMALARI OCHIQ",
      eyebrow: "TOSHKENT · METALL BANKALARDAGI MUALLIFLIK DESERTLARI",
      title: "Zargarlik sovg'asidek ochiladigan desert",
      subtitle:
        "Yevropaning sara masalliqlaridan tayyorlangan bir necha kishilik mayin ko'p qatlamli desertlar. Uyning bezagiga aylanadigan kolleksion metall bankalarda.",
      ctaPrimary: "Ta'mlarni ko'rish",
      ctaSecondary: "Sovg'a to'plami yig'ish",
      grandLabel: "Katta banka · 1 000 000 UZS",
      petiteLabel: "Kichik banka · 500 000 UZS",
      pressStrip: [
        { label: "Spot.uz · Yil loyihasi", value: "$18K sarmoya 12 kunda qoplandi" },
        { label: "Instagram @splendoro.uz", value: "52.4K obunachi" },
        { label: "Hamkor nuqta", value: "«Рыбное Местечко»" },
        { label: "Oldindan buyurtma", value: "Har kuni 10:00–22:00" },
      ],
    },
    collection: {
      eyebrow: "DEGUSTATSIYA KARTASI",
      title: "Ta'mlar kolleksiyasi",
      subtitle:
        "Mualliflik retseptlari, L’Artisan jelatosi va cheklangan mavsumiy nashrlar. Har bir desert o'yma naqshli metall qoshiq bilan taqdim etiladi.",
      flagshipHeading: "Brendning bosh favoritlari",
      allHeading: "To'liq ta'mlar palitrasi",
      categories: {
        all: "Barchasi",
        signature: "Asosiy liniya",
        gelato: "L'Artisan jelatosi",
        atelier: "Cheklangan seriya",
      },
      badges: {
        flagship: "№1 Bestseller",
        bestseller: "Eng ko'p sotilgan",
        favorite: "Mijozlar tanlovi",
        cold: "L'Artisan -18°C",
        limited: "Cheklangan",
      },
      sizes: {
        grand: { name: "Grand", tag: "1 000 000 UZS" },
        petite: { name: "Petite", tag: "500 000 UZS" },
      },
      temperature: {
        chilled: "Sovutgich +2..+6°C",
        frozen: "Muzlatgich -18°C",
      },
      confirmAvailabilityNote: "Mavjudligini konsyerj tasdiqlaydi",
      grandOnlyNote: "Faqat Grand format",
      addToBag: "Savatga",
      addedFeedback: "Qo'shildi",
      tastingNotesBtn: "Tarkibi",
      layersHeading: "Qatlamlar arxitekturasi",
      profileLabels: {
        intensity: "To'yinganlik",
        sweetness: "Shirinlik",
        richness: "Tuzilma",
      },
      storageLabel: "Saqlash sharti",
      storageChilled: "Sovutgichda saqlang (+2°C dan +6°C gacha)",
      storageFrozen: "Muzlatgichda saqlang (-18°C)",
      closeModal: "Yopish",
    },
    trio: {
      eyebrow: "SOVG'A KOMPOZITORI",
      title: "Shaxsiy degustatsiya to'plamingizni yig'ing",
      subtitle:
        "Bitta ta'mni tanlash qiyinmi? Uchta Petite bankadan iborat to'plam yoki bayram dasturxoni uchun ikkita Grand to'plamini yig'ing.",
      insightQuote:
        "«Mehmon oldida uch xil kichik banka turganda bittasini tanlash qiyin — har birini tatib ko'rgisi keladi.»",
      presetTrioName: "Degustatsiya triosi · 3 × Petite",
      presetTrioDesc: "Har biri 500 000 UZS dan uch xil ta'm — mehmonga va oilaga a'lo tanlov",
      presetDuoName: "Bayram dueti · 2 × Grand",
      presetDuoDesc: "Tantanalar va Yangi yil uchun 1 000 000 UZS dan ikkita katta banka",
      trayTitle: "Sizning sovg'a to'plamingiz",
      selectedCount: "Tanlandi",
      emptySlot: "Quyidan ta'm tanlang",
      pickFlavorsHint: "To'plamga qo'shish uchun ta'm ustiga bosing",
      occasionPresets: [
        "Yangi yilingiz bilan!",
        "Tug'ilgan kuningiz bilan!",
        "Samimiy minnatdorchilik bilan",
      ],
      cardNoteLabel: "Tabriknoma matni (ixtiyoriy)",
      cardNotePlaceholder: "Masalan: Yangi yilingiz bilan! Eng yaqinlarga mehr bilan…",
      cardPreviewLabel: "To'plamdagi tabriknoma ko'rinishi",
      cardDefaultWish: "Eng samimiy va iliq tilaklar bilan…",
      addSetBtn: "To'plamni savatga qo'shish",
      addedSetBtn: "To'plam savatga qo'shildi",
      viewBagBtn: "Savatni ochish",
      clearSlots: "Tozalash",
    },
    ritual: {
      eyebrow: "OCHILISH RITUALI",
      title: "Olti detaldan iborat sovg'a san'ati",
      subtitle:
        "SPLENDØRO qadog'ining har bir detali MotoMoto agentligi bilan hamkorlikda shunday yaratilganki, uni tashlab yuborib bo'lmaydi — oltin qog'ozdan tortib o'yma naqshli metall qoshiqqacha.",
      plateCaption:
        "To'plam oq to'qima sumka yoki yulduzli mato xaltachada surguchli muhr bilan topshiriladi.",
      steps: [
        {
          roman: "I",
          title: "Oq to'qima sumka va yulduzli xaltacha",
          subtitle: "Birinchi taassurot",
          detail:
            "Lentalari bor nafis oq sumka va SPLENDØRO yulduzlar naqshi tushirilgan mato xaltacha sovg'ani ochmasdanoq hashamat hissini beradi.",
        },
        {
          roman: "II",
          title: "Oltin qog'oz va surguch muhr",
          subtitle: "Bayramona syurpriz effekti",
          detail:
            "Shitirlovchi oltin qog'oz, atlas lenta va muhr ochilish jarayonini mehmonlar Instagram Stories'ga oladigan kichik marosimga aylantiradi.",
        },
        {
          roman: "III",
          title: "Kolleksion metall banka",
          subtitle: "180°C gacha chidamli · Zanglamaydi",
          detail:
            "Mustahkam krem rangli banka ikkinchi hayot uchun yaratilgan: u oksidlanmaydi va duxovkada 180°C gacha haroratga bardosh beradi.",
        },
        {
          roman: "IV",
          title: "O'yma naqshli metall qoshiq",
          subtitle: "Plastik yoki yog'och emas",
          detail:
            "SPLENDØRO nomi o'yib yozilgan og'ir metall desert qoshig'i har bir qatlamni zavq bilan tatib ko'rish uchun maxsus tayyorlangan.",
        },
        {
          roman: "V",
          title: "Mato salfetka va magnit",
          subtitle: "Uyda qoladigan qulay buyumlar",
          detail:
            "Ko'zoynak yoki avtomobil uchun ham qo'l keladigan qayta ishlatiluvchi mato salfetka hamda esdalik magnit.",
        },
        {
          roman: "VI",
          title: "Muassis imzoli eslatma kartasi",
          subtitle: "With love from Gulshoda Gulyamova",
          detail:
            "Saqlash bo'yicha maslahatlar, konsyerj aloqalari va Gulshoda Gulyamovaning shaxsiy imzosi tushirilgan karta.",
        },
      ],
    },
    story: {
      eyebrow: "BREND TARIXI",
      title: "Splendid + Oro: hayrat va oltin uyg'unligi",
      etymology: "18 DEKABR 2025 · TOSHKENT · 12 KUNDA O'ZINI OQLAGAN LOYIHA",
      etymologyMeaning: "«Hayratlanarli oltin»",
      leadParagraph:
        "SPLENDØRO Toshkentdagi ikki oilaviy qandolat olamining birlashuvidan tug'ildi — Gulshoda Gulyamovaning Oro Cakes vizual san'ati hamda Laziz Gulyamovning L’Artisan texnologik mahorati.",
      paragraphs: [
        "2025-yil dekabrda metall bankalardagi yumshoq desertlar loyihasi ishga tushirilganda, qopqoqdagi yulduzlardan tortib qoshiq shakligacha barcha detallar MotoMoto studiyasi bilan millimetrigacha ishlab chiqildi.",
        "Ilk Yangi yil mavsumida 250 ga yaqin banka sotildi va $18 000 sarmoya atigi 12 kunda qoplandi. Asosiy qoida o'zgarmas: 100% Yevropa masalliqlari, bunda desert tannarxi uning hashamatli qadog'idan ikki baravar qimmat turadi.",
      ],
      founders: [
        {
          name: "Gulshoda Gulyamova",
          role: "G'oya, vizual estetika va bezak",
          project: "Oro Cakes & Oro Café asoschisi",
        },
        {
          name: "Laziz Gulyamov",
          role: "Retseptura, ta'm balansi va texnologiya",
          project: "L’Artisan Gelato asoschisi",
        },
      ],
      milestones: [
        { value: "12 kun", label: "Sarmoyani to'liq qoplash muddati" },
        { value: "52.4K", label: "Instagram auditoriyasi" },
        { value: "250+", label: "Ilk Yangi yilda sotilgan bankalar" },
        { value: "2×", label: "Desert qiymati qadoqdan 2 baravar yuqori" },
      ],
      pressLinkLabel: "Spot.uz da to'liq intervyuni o'qish",
    },
    corporate: {
      eyebrow: "YANGI YIL VA KORPORATIV KONSYERJ",
      title: "Yil davomida esda qoladigan biznes sovg'alari",
      subtitle:
        "Hamkorlar, rahbariyat va VIP mijozlar uchun Toshkentda korporativ to'plamlar. Kompaniya tabriknomasi, aniq sanaga bron qilish va ehtiyotkor logistika.",
      features: [
        "20–31 dekabr sanalariga 5 tadan 100+ tagacha partiyalarni bron qilish",
        "Kompaniya nomidan maxsus tabriknoma joylash imkoniyati",
        "Grand (1M) va Petite (500K) formatlarini moslashuvchan jamlash",
        "Shaxsiy konsyerj bilan tezkor kelishuv",
      ],
      quantityLabel: "Bankalar soni",
      customQtyLabel: "Boshqa son",
      formatMixLabel: "To'plam formati",
      mixOptions: {
        grand: "Faqat Grand (1M)",
        petite: "Faqat Petite (500K)",
        mixed: "Aralash 50/50",
      },
      companyLabel: "Kompaniya yoki mas'ul shaxs ismi",
      companyPlaceholder: "Masalan: Orient Capital / Aziza",
      dateLabel: "Topshirish sanasi",
      noteLabel: "Ta'mlar yoki tabriknoma bo'yicha izoh",
      notePlaceholder: "Masalan: Paris Dark va Dubai Sunrise, korporativ tabrik",
      estimateLabel: "Taxminiy partiya byudjeti",
      estimateSub: "Aniq mavjudlik va tayyorlash muddatini konsyerj tasdiqlaydi",
      submitBtn: "So'rovni Telegram @splendoro_uz ga yuborish",
      copiedToast: "Matn nusxalandi va @splendoro_uz xabariga joylandi",
      callConcierge: "Konsyerjga qo'ng'iroq",
      telegramLabels: {
        header: "SPLENDØRO — Korporativ so'rov",
        company: "Kompaniya / Mas'ul shaxs",
        qty: "Soni",
        pcs: "dona",
        format: "Format",
        budget: "Taxminiy byudjet",
        date: "Topshirish sanasi",
        note: "Izoh / tabriknoma",
      },
    },
    logistics: {
      eyebrow: "MANZILLAR, YETKAZIB BERISH VA SAQLASH",
      title: "Qayerdan olish va qanday saqlash kerak",
      cards: [
        {
          title: "Toshkentda xarid qilish",
          items: [
            "Oldindan buyurtma orqali studiyadan olib ketish (10:00–22:00)",
            "«Рыбное Местечко» (@rmmart_uz) gastromarketidagi aylanuvchi vitrinalar",
            "Tez kunda Tashkent City Mall da orolcha nuqtasi ochiladi",
          ],
        },
        {
          title: "Shahar va viloyatlar",
          items: [
            "Toshkent bo'ylab: Yandex Delivery (naqd to'lovda Millennium Taxi) — yetkazish haqi mijoz tomonidan to'lanadi",
            "Samarqand va Buxoro: kichik Petite bankalar jo'natiladi (logistikani mijoz ustaxona tavsiyasi bilan tashkil etadi)",
          ],
        },
        {
          title: "Saqlash qoidalari",
          items: [
            "Yumshoq desertlar va atelye nashrlarini sovutgichda (+2°C..+6°C) saqlang",
            "L’Artisan × Splendoro jelatolari muzlatgichda (-18°C) saqlanadi; viloyatlarga quruq muzli termoboks kerak",
          ],
        },
      ],
      faqEyebrow: "KONSYERJ MA'LUMOTNOMASI",
      faqTitle: "Oldindan buyurtma bo'yicha savollar",
      faqs: [
        {
          q: "Bitta banka necha kishiga mo'ljallangan?",
          a: "Grand bankasi (1 000 000 UZS) oilaviy dasturxon va mehmonlar davrasi uchun, Petite (500 000 UZS) esa ikki kishi yoki bir nechta ta'mni sinab ko'rish uchun mo'ljallangan.",
        },
        {
          q: "Buyurtmani qanday rasmiylashtirish va to'lash mumkin?",
          a: "Ta'mlarni tanlab Telegram @splendoro_uz ga yuboring (har kuni 10:00–22:00). Konsyerj mavjudligini tasdiqlab, qulay to'lov usulini (Click, Payme, karta o'tkazmasi yoki Millennium Taxi orqali naqd) kelishadi.",
        },
        {
          q: "Oldindan to'lovsiz band qilish mumkinmi?",
          a: "Tayyor bankalar mavjudligini aniqlab, o'sha kuni olib ketish uchun band qilib qo'yish mumkin. Katta bayram partiyalari oldindan bron qilinadi.",
        },
        {
          q: "Samarqand va Buxoroga qanday yuboriladi?",
          a: "Viloyatlarga kichik Petite bankalar jo'natiladi. Tashishni mijoz tashkil qiladi, ustaxonamiz esa xavfsiz yetkazish — jumladan sovuq jelatolar uchun quruq muzli termoboks bo'yicha aniq yo'riqnoma beradi.",
        },
        {
          q: "Metall bankani keyinchalik ishlatsa bo'ladimi?",
          a: "Ha, banka zanglamaydi, uy xo'jaligida saqlash uchun qulay va duxovkada 180°C gacha haroratga chidaydi.",
        },
        {
          q: "Shakar qo'shilmagan / PP desertlar chiqadimi?",
          a: "Ha, 2–3 xil maxsus PP-desertdan iborat alohida mini-liniya ustida ish olib borilmoqda. Yangiliklarni @splendoro.uz sahifasida kuzating.",
        },
      ],
    },
    cart: {
      title: "Sizning savatingiz",
      emptyTitle: "Sovg'a savatingiz bo'sh",
      emptySub:
        "Kolleksiyadan mualliflik ta'mlarini tanlang yoki 3 ta Petite bankadan iborat to'plam yig'ing.",
      browseBtn: "Kolleksiyaga o'tish",
      clearAll: "Tozalash",
      setLabel: "To'plam",
      fulfillmentLabel: "Qabul qilish usuli",
      fulfillmentOptions: {
        pickup: {
          title: "Studiyadan olib ketish",
          desc: "Toshkent · Tayyor bo'lganda (10:00–22:00)",
        },
        tashkent: {
          title: "Toshkent bo'ylab yetkazish",
          desc: "Yandex Delivery yoki Millennium Taxi",
        },
        regional: {
          title: "Samarqand / Buxoro",
          desc: "Viloyatga jo'natish (kichik bankalar)",
        },
      },
      tashkentFeeNote:
        "Kuryer yetkazib berish xizmati (Yandex / Millennium Taxi) alohida to'lanadi.",
      regionalAdvisoryTitle: "Viloyatlarga jo'natish shartlari",
      regionalGrandWarning:
        "Samarqand va Buxoroga odatda kichik Petite (500 000 UZS) bankalar jo'natiladi. Konsyerj buyurtmani moslashtirishga yordam beradi.",
      regionalFrozenWarning:
        "Savatda L’Artisan muzdek jelatosi (-18°C) bor: viloyatga tashish uchun quruq muzli termoboks talab etiladi.",
      regionalGeneralNote:
        "Boshqa shaharga tashish logistikasini mijoz ustaxonamiz tavsiyalariga ko'ra tashkil etadi.",
      dateLabel: "Istalgan sana",
      timeLabel: "Qulay vaqt",
      timeWindowHint: "Buyurtmalar qabuli: 10:00–22:00",
      paymentLabel: "To'lov usuli",
      paymentOptions: {
        click: "Click",
        payme: "Payme",
        card: "Kartaga o'tkazma",
        cash: "Naqd (Millennium Taxi)",
      },
      paymentConfirmNote:
        "Mavjudlik va to'lov havolasini konsyerj Telegram orqali yuboradi.",
      giftNoteLabel: "Tabriknoma yoki buyurtma izohi",
      giftNotePlaceholder: "Tabriknoma matni yoki yetkazib berish tafsilotlari…",
      subtotalLabel: "Desertlar jami",
      sendTelegramBtn: "Buyurtmani Telegram @splendoro_uz ga yuborish",
      copyBtn: "Buyurtma matnini nusxalash",
      copiedConfirm: "Buyurtma matni nusxalandi",
      callBtn: "Qo'ng'iroq +998 77 117-67-67",
      telegramLabels: {
        header: "SPLENDØRO — Yangi oldindan buyurtma",
        card: "Tabriknoma",
        subtotal: "Desertlar jami",
        fulfillment: "Qabul qilish",
        dateTime: "Sana va vaqt",
        payment: "To'lov usuli",
        note: "Izoh / tabriknoma",
      },
    },
    footer: {
      hoursLabel: "Oldindan buyurtma har kuni",
      sisterLabel: "Oilaviy loyihalar",
      preOrderLabel: "Telegram konsyerj",
      rights: "SPLENDØRO · Mualliflik sovg'a desertlari · Toshkent",
      demoNote:
        "Raqamli butik · Click / Payme va Telegram-konsyerjga tayyor",
    },
  },
  en: {
    ui: {
      cursorView: "View",
      scrollCue: "Scroll to taste",
      galleryView: "Gallery",
      indexView: "Index",
      stageEyebrow: "Flavor Stage · Maison Selection",
      stageSwitchHint: "Select a creation to explore",
      inBagShort: "in order",
      undoAction: "Undo",
      removeFromOrder: "Remove from order",
      addedToOrder: "Added to order",
      swipeHint: "Swipe flavors",
    },
    nav: {
      collection: "Collection",
      giftSets: "Gift Sets",
      ritual: "The Ritual",
      story: "Maison",
      corporate: "Corporate",
      bag: "Boutique Bag",
      openMenu: "Menu",
      closeMenu: "Close",
      openBag: "Open Bag",
      itemsLabel: "items",
    },
    hero: {
      announcement:
        "18 DEC 2025 – 2026 · FIRST ANNIVERSARY · NEW YEAR GIFT PRE-ORDERS OPEN",
      eyebrow: "TASHKENT · ARTISANAL DESSERTS IN COLLECTIBLE TINS",
      title: "A dessert unboxed like a piece of fine jewelry",
      subtitle:
        "Multi-person layered soft desserts crafted from European ingredients, sealed inside heirloom metal tins designed to remain in every home.",
      ctaPrimary: "Explore Flavors",
      ctaSecondary: "Curate a Gift Set",
      grandLabel: "Grand Tin · 1 000 000 UZS",
      petiteLabel: "Petite Tin · 500 000 UZS",
      pressStrip: [
        { label: "Spot.uz Feature", value: "Recouped $18K in 12 Days" },
        { label: "Instagram @splendoro.uz", value: "52.4K Followers" },
        { label: "Partner Showcase", value: "Rybnoe Mestechko" },
        { label: "Pre-Order Desk", value: "Daily 10:00–22:00" },
      ],
    },
    collection: {
      eyebrow: "THE TASTING REPERTOIRE",
      title: "Signature Collection",
      subtitle:
        "Signature layer compositions, L’Artisan cold gelato, and limited atelier releases — each served with our engraved brushed-metal spoon.",
      flagshipHeading: "Maison Flagships",
      allHeading: "Complete Palette",
      categories: {
        all: "All Creations",
        signature: "Signature Line",
        gelato: "L'Artisan Gelato",
        atelier: "Atelier Limited",
      },
      badges: {
        flagship: "#1 Bestseller",
        bestseller: "Bestseller",
        favorite: "Patron Favorite",
        cold: "L'Artisan -18°C",
        limited: "Limited Edition",
      },
      sizes: {
        grand: { name: "Grand", tag: "1 000 000 UZS" },
        petite: { name: "Petite", tag: "500 000 UZS" },
      },
      temperature: {
        chilled: "Chilled +2..+6°C",
        frozen: "Frozen -18°C",
      },
      confirmAvailabilityNote: "Batch availability confirmed by concierge",
      grandOnlyNote: "Grand Format Only",
      addToBag: "Add to Bag",
      addedFeedback: "Added",
      tastingNotesBtn: "Tasting Notes",
      layersHeading: "Layer Architecture",
      profileLabels: {
        intensity: "Intensity",
        sweetness: "Sweetness",
        richness: "Richness",
      },
      storageLabel: "Care & Storage",
      storageChilled: "Keep refrigerated (+2°C to +6°C)",
      storageFrozen: "Keep frozen strictly at -18°C",
      closeModal: "Close",
    },
    trio: {
      eyebrow: "BESPOKE GIFT COMPOSER",
      title: "Curate a Tasting Set",
      subtitle:
        "Why choose just one flavor? Compose a trio of Petite tins for effortless discovery, or pair two Grand tins for celebratory entertaining.",
      insightQuote:
        "“Placed before small tins in different flavors, nobody stops at one — guests naturally reach to discover three.”",
      presetTrioName: "Tasting Trio · 3 × Petite",
      presetTrioDesc: "Three distinct flavors at 500 000 UZS each — ideal for hosting & gifting",
      presetDuoName: "Grand Celebration Duo · 2 × Grand",
      presetDuoDesc: "Two generous 1 000 000 UZS tins for New Year & formal gatherings",
      trayTitle: "Your Curated Set",
      selectedCount: "Slots filled",
      emptySlot: "Select a flavor below",
      pickFlavorsHint: "Tap any eligible flavor to place into your set",
      occasionPresets: [
        "Happy New Year!",
        "Happy Birthday!",
        "With warmest gratitude",
      ],
      cardNoteLabel: "Handwritten Gift Card Message (optional)",
      cardNotePlaceholder: "E.g. Warmest New Year wishes from our family to yours…",
      cardPreviewLabel: "Enclosed Boutique Card Preview",
      cardDefaultWish: "With warmth and brightest wishes…",
      addSetBtn: "Add Curated Set to Bag",
      addedSetBtn: "Curated Set Added",
      viewBagBtn: "Open Bag",
      clearSlots: "Reset",
    },
    ritual: {
      eyebrow: "THE ART OF UNBOXING",
      title: "Six tactile chapters in every keepsake box",
      subtitle:
        "Co-designed to the millimeter with branding studio MotoMoto so not a single element gets discarded — from rustling gold paper to the engraved metal spoon.",
      plateCaption:
        "Presented inside a structured white woven gift tote and celestial drawstring pouch with gold wax seal.",
      steps: [
        {
          roman: "I",
          title: "Woven Gift Tote & Celestial Pouch",
          subtitle: "First impression",
          detail:
            "A structured white perforated gift tote with ribbon ties and an all-over celestial-printed fabric drawstring pouch establish the gift before the lid even lifts.",
        },
        {
          roman: "II",
          title: "Gold Tissue & Embossed Wax Seal",
          subtitle: "Choreographed ASMR unboxing",
          detail:
            "Crisp rustling champagne-gold paper, tied ribbons, and an antique gold wax seal create the sensory ritual guests immediately capture and share.",
        },
        {
          roman: "III",
          title: "Heirloom Metal Tin (180°C Oven-Safe)",
          subtitle: "Zero oxidation, built to keep",
          detail:
            "Finished in matte ivory with a brushed gold rim, each non-oxidizing tin withstands up to 180°C for home baking or lifelong keepsake storage.",
        },
        {
          roman: "IV",
          title: "Engraved Brushed-Metal Spoon",
          subtitle: "Never plastic or wood",
          detail:
            "A weighted metallic spoon custom-engraved with the SPLENDØRO mark ensures every layered spoonful feels genuinely ceremonial.",
        },
        {
          roman: "V",
          title: "Reusable Cloth Napkin & Magnet",
          subtitle: "Designed for daily life",
          detail:
            "A fine fabric napkin meant to be kept for eyewear, travel, or table settings, paired with a signature brand magnet.",
        },
        {
          roman: "VI",
          title: "Signed Atelier Care Card",
          subtitle: "With love from Gulshoda Gulyamova",
          detail:
            "A printed atelier note detailing storage temperatures, concierge contacts, and founder Gulshoda Gulyamova's personal signature.",
        },
      ],
    },
    story: {
      eyebrow: "THE MAISON",
      title: "Splendid + Oro: where delight meets gold",
      etymology: "EST. 18 DEC 2025 · TASHKENT · FULL PAYBACK IN 12 DAYS",
      etymologyMeaning: "“Splendid Gold”",
      leadParagraph:
        "SPLENDØRO unites two acclaimed Tashkent confectionery ateliers — Gulshoda Gulyamova's artistic Oro Cakes and Laziz Gulyamov's artisanal L’Artisan gelato lab.",
      paragraphs: [
        "Launched on December 18, 2025, every curve of the packaging and tin was engineered down to the millimeter with Tashkent studio MotoMoto and custom-crafted overseas over a two-month production cycle.",
        "250+ tins sold during the opening fortnight, recouping the $18,000 launch investment in just 12 days. Yet the culinary discipline stays paramount: 100% European ingredients costing twice as much as the collectible packaging itself.",
      ],
      founders: [
        {
          name: "Gulshoda Gulyamova",
          role: "Creative Direction, Visuals & Finishing",
          project: "Founder of Oro Cakes & Oro Café",
        },
        {
          name: "Laziz Gulyamov",
          role: "Flavor Architecture & Food Technology",
          project: "Founder of L’Artisan Gelato",
        },
      ],
      milestones: [
        { value: "12 Days", label: "Launch Investment Payback" },
        { value: "52.4K", label: "Instagram Community" },
        { value: "250+", label: "Opening Holiday Tins" },
        { value: "2×", label: "Ingredient Cost vs. Packaging" },
      ],
      pressLinkLabel: "Read the Spot.uz Feature",
    },
    corporate: {
      eyebrow: "NEW YEAR & CORPORATE CONCIERGE",
      title: "Executive gifting remembered all year",
      subtitle:
        "Tailored batch reservations for Tashkent executives, diplomatic circles, and valued clients — complete with bespoke greeting cards and coordinated dispatch.",
      features: [
        "Scheduled batch reservations from 5 to 100+ tins for Dec 20–31",
        "Custom company greeting cards enclosed in every gift tote",
        "Flexible mix of Grand (1M UZS) and Petite (500K UZS) formats",
        "Direct coordination via dedicated Telegram concierge",
      ],
      quantityLabel: "Tin Quantity",
      customQtyLabel: "Custom Qty",
      formatMixLabel: "Format Selection",
      mixOptions: {
        grand: "All Grand (1M)",
        petite: "All Petite (500K)",
        mixed: "Mixed 50/50",
      },
      companyLabel: "Company or Contact Name",
      companyPlaceholder: "E.g. Orient Capital / Aziza",
      dateLabel: "Target Delivery Date",
      noteLabel: "Flavor Preferences or Card Note",
      notePlaceholder: "E.g. Paris Dark & Dubai Sunrise, branded holiday greeting",
      estimateLabel: "Estimated Batch Total",
      estimateSub: "Final availability & production schedule confirmed by concierge",
      submitBtn: "Send Brief to Telegram @splendoro_uz",
      copiedToast: "Brief copied to clipboard — ready in Telegram @splendoro_uz",
      callConcierge: "Call Concierge",
      telegramLabels: {
        header: "SPLENDØRO — Corporate Inquiry",
        company: "Company / Contact",
        qty: "Quantity",
        pcs: "tins",
        format: "Format",
        budget: "Estimated Budget",
        date: "Target Date",
        note: "Preferences / Card",
      },
    },
    logistics: {
      eyebrow: "BOUTIQUES, DISPATCH & CARE",
      title: "Acquisition, Delivery & Storage Etiquette",
      cards: [
        {
          title: "Where to Acquire in Tashkent",
          items: [
            "Atelier pickup by advance pre-order (daily 10:00–22:00)",
            "Rotating partner showcases at «Рыбное Местечко» (@rmmart_uz)",
            "Upcoming boutique island at Tashkent City Mall",
          ],
        },
        {
          title: "City & Regional Care",
          items: [
            "Tashkent: Yandex Delivery (or Millennium Taxi for cash orders) — delivery paid separately by client",
            "Samarkand & Bukhara: regular dispatch of Petite tins (logistics arranged by client with atelier care guidance)",
          ],
        },
        {
          title: "Storage Protocol",
          items: [
            "Keep soft desserts and limited atelier editions refrigerated (+2°C to +6°C)",
            "Keep L’Artisan × Splendoro gelato frozen strictly at -18°C; intercity transport requires dry-ice thermobox",
          ],
        },
      ],
      faqEyebrow: "CONCIERGE GUIDE",
      faqTitle: "Frequently Asked Before Pre-Ordering",
      faqs: [
        {
          q: "How many people does one tin serve?",
          a: "The Grand tin (1 000 000 UZS) is crafted as a generous multi-person centerpiece, while Petite (500 000 UZS) suits two guests or tasting multiple flavors side by side.",
        },
        {
          q: "How do pre-orders and payment work?",
          a: "Compose your order here and tap Send to Telegram @splendoro_uz (10:00–22:00). Our concierge confirms live batch availability and arranges Click, Payme, card transfer, or cash via Millennium Taxi.",
        },
        {
          q: "Can I reserve a tin without prepayment?",
          a: "For same-day pickup of in-stock flavors, our concierge can hold a tin for you. Large holiday batches and corporate orders require advance reservation.",
        },
        {
          q: "How do Samarkand & Bukhara deliveries work?",
          a: "Regional dispatches are tailored for Petite tins. Clients coordinate intercity transport while our atelier advises on proper handling, including dry-ice thermoboxes for frozen L’Artisan items.",
        },
        {
          q: "Are the metal tins genuinely reusable?",
          a: "Yes — they do not oxidize and tolerate oven temperatures up to 180°C, making them lasting kitchen bakeware or keepsake boxes.",
        },
        {
          q: "Are lighter / sugar-conscious options planned?",
          a: "Yes — a dedicated 2–3 dessert healthy mini-collection is currently in development, separate from the classic line. Watch @splendoro.uz for release dates.",
        },
      ],
    },
    cart: {
      title: "Boutique Bag",
      emptyTitle: "Your gift bag is empty",
      emptySub:
        "Select artisanal flavors from the collection or compose a bespoke 3-Petite Tasting Trio.",
      browseBtn: "Explore Collection",
      clearAll: "Clear",
      setLabel: "Curated Set",
      fulfillmentLabel: "Fulfillment Method",
      fulfillmentOptions: {
        pickup: {
          title: "Atelier Pickup",
          desc: "Tashkent · Ready for collection (10:00–22:00)",
        },
        tashkent: {
          title: "Tashkent Delivery",
          desc: "Yandex Delivery or Millennium Taxi",
        },
        regional: {
          title: "Samarkand / Bukhara",
          desc: "Regional dispatch (Petite tins)",
        },
      },
      tashkentFeeNote:
        "Courier fare (Yandex Delivery / Millennium Taxi) is paid separately upon dispatch.",
      regionalAdvisoryTitle: "Regional Cold-Chain Advisory",
      regionalGrandWarning:
        "Regional shipments to Samarkand & Bukhara standardly use Petite tins (500 000 UZS). Our concierge will advise on options.",
      regionalFrozenWarning:
        "Your bag contains frozen L’Artisan gelato (-18°C): intercity transport requires an insulated thermobox with dry ice.",
      regionalGeneralNote:
        "Intercity logistics are arranged by the client following our atelier's packing guidelines.",
      dateLabel: "Preferred Date",
      timeLabel: "Preferred Window",
      timeWindowHint: "Pre-order desk open 10:00–22:00",
      paymentLabel: "Preferred Payment",
      paymentOptions: {
        click: "Click",
        payme: "Payme",
        card: "Card Transfer",
        cash: "Cash (Millennium Taxi)",
      },
      paymentConfirmNote:
        "Live availability and payment link are confirmed directly by our concierge in Telegram.",
      giftNoteLabel: "Gift Card Message or Delivery Note",
      giftNotePlaceholder: "Write a personalized card note or gate instructions…",
      subtotalLabel: "Desserts Subtotal",
      sendTelegramBtn: "Send Pre-Order via Telegram @splendoro_uz",
      copyBtn: "Copy Order Summary",
      copiedConfirm: "Order summary copied to clipboard",
      callBtn: "Call +998 77 117-67-67",
      telegramLabels: {
        header: "SPLENDØRO — New Pre-Order",
        card: "Card",
        subtotal: "Desserts Subtotal",
        fulfillment: "Fulfillment",
        dateTime: "Date & Time",
        payment: "Payment",
        note: "Gift Card / Delivery Note",
      },
    },
    footer: {
      hoursLabel: "Pre-Orders Daily",
      sisterLabel: "Sister Houses",
      preOrderLabel: "Telegram Concierge",
      rights: "SPLENDØRO · Luxury Gift Desserts · Tashkent",
      demoNote:
        "Digital Flagship · Click / Payme & Telegram Concierge Ready",
    },
  },
};
