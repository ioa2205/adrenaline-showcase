import { EditionBadgeKey, EditionCategory } from "@/data/catalog";

export interface TranslationSchema {
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
    filters: Record<EditionCategory, string>;
    badges: Record<EditionBadgeKey, string>;
    addToBag: string;
    inBagLabel: string;
    removeOne: string;
    inspectBtn: string;
    kitIncludedShort: string;
    byRequestEyebrow: string;
    byRequestTitle: string;
    byRequestCta: string;
  };
  sheet: {
    sizeLabel: string;
    stemsLabel: string;
    notesLabel: string;
    kitTitle: string;
    kitItems: [string, string, string, string];
    askSalonBtn: string;
  };
  banquets: {
    eyebrow: string;
    title: string;
    subtitle: string;
    eventTypeLabel: string;
    eventTypes: string[];
    scaleLabel: string;
    scales: string[];
    dateLabel: string;
    phoneLabel: string;
    phonePlaceholder: string;
    commentLabel: string;
    commentPlaceholder: string;
    sendBriefBtn: string;
    copyBriefBtn: string;
    copiedLabel: string;
    validationError: string;
    telegramHeader: string;
  };
  cart: {
    title: string;
    clearCartBtn: string;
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
    slotLabel: string;
    todayLabel: string;
    tomorrowLabel: string;
    customDateLabel: string;
    slots: string[];
    photoBeforeToggle: string;
    anonymousToggle: string;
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
    validationError: string;
    customDateError: string;
    increaseQty: string;
    decreaseQty: string;
    removeItemAria: string;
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
  toast: {
    addedLabel: string;
    undoBtn: string;
    dismissAria: string;
  };
}

export const TRANSLATIONS: Record<"ru" | "uz" | "en", TranslationSchema> = {
  ru: {
    catalog: {
      eyebrow: "ПРОЗРАЧНЫЙ КАТАЛОГ · НИКАКИХ СКРЫТЫХ ЦЕН",
      title: "Композиции бутика M·A·G",
      subtitle:
        "Каждая позиция соответствует актуальным подборкам нашего Instagram и Telegram — от ежедневных предложений «Скидка дня» до лимитированных кутюрных букетов.",
      allFilter: "Все",
      filters: {
        bestseller: "Хиты",
        deal: "Скидка дня",
        peonies: "Пионы",
        baskets: "Корзины",
        holiday: "Новогодние S/M/L",
        segment1500: "1.5–2.0M",
        limited: "Limited Edition",
      },
      badges: {
        bestseller: "Bestseller",
        deal: "Скидка дня",
        limited: "Limited Edition",
        seasonal: "Декабрь",
      },
      addToBag: "В корзину",
      inBagLabel: "В корзине",
      removeOne: "Уменьшить количество",
      inspectBtn: "Детали",
      kitIncludedShort: "Подарочный комплект включён",
      byRequestEyebrow: "СЕЗОННЫЕ ПОЗИЦИИ И ОФОРМЛЕНИЕ СОБЫТИЙ",
      byRequestTitle: "Индивидуальный расчёт по свежему привозу",
      byRequestCta: "Уточнить цену дня",
    },
    sheet: {
      sizeLabel: "Выберите размер / формат",
      stemsLabel: "Состав и подача",
      notesLabel: "Ноты букета",
      kitTitle: "Подарочный комплект M·A·G включён",
      kitItems: [
        "Фирменная шляпная коробка M·A·G или вуаль из белой органзы",
        "Фирменная атласная лента M·A·G",
        "Открытка с вашим текстом",
        "Уходовый порошок для продления свежести цветов",
      ],
      askSalonBtn: "Задать вопрос флористу",
    },
    banquets: {
      eyebrow: "IG HIGHLIGHT №1 · БАНКЕТКИ",
      title: "Банкетная флористика и оформление событий",
      subtitle:
        "Длинные цветочные раннеры из гортензий, пионов и ранункулюсов, живой свет свечей и арки для свадеб, никоха, званых ужинов и премиальных приёмов.",
      eventTypeLabel: "Формат события",
      eventTypes: ["Свадьба", "Никох / Традиционное торжество", "Камерный ужин", "Корпоратив / Приём"],
      scaleLabel: "Масштаб зала и столов",
      scales: ["До 15 гостей · раннер", "15–40 гостей · серия столов", "40+ гостей · полное оформление"],
      dateLabel: "Дата события",
      phoneLabel: "Телефон для связи *",
      phonePlaceholder: "+998 90 ___ __ __",
      commentLabel: "Пожелания по цветам и площадке",
      commentPlaceholder: "Ресторан, палитра, нужно ли оформление президиума или входной арки",
      sendBriefBtn: "Отправить бриф в Telegram",
      copyBriefBtn: "Копировать бриф",
      copiedLabel: "Бриф скопирован",
      validationError: "Укажите корректный номер телефона для расчёта сметы.",
      telegramHeader: "Запрос на банкетную флористику · M·A·G Flowers",
    },
    cart: {
      title: "Ваш заказ M·A·G",
      clearCartBtn: "Очистить",
      emptyTitle: "Корзина пока пуста",
      emptySubtitle:
        "Выберите композицию в каталоге или пройдите подарочный гид — он подберёт букет за три касания.",
      exploreCta: "Перейти в каталог",
      fulfillmentLabel: "Способ получения",
      deliveryOption: "Доставка по Ташкенту",
      pickupOption: "Самовывоз из бутика",
      pickupPointLabel: "ул. Шота Руставели, 49 · кофе гостям в подарок",
      addressLabel: "Адрес доставки",
      addressPlaceholder: "Например: Тараса Шевченко, 24, кв. 12",
      recipientLabel: "Имя получателя",
      recipientPlaceholder: "Имя (по желанию)",
      phoneLabel: "Ваш телефон",
      phonePlaceholder: "+998 90 ___ __ __",
      dateLabel: "Дата",
      slotLabel: "Время (работаем 09:00–00:00)",
      todayLabel: "Сегодня",
      tomorrowLabel: "Завтра",
      customDateLabel: "Другая дата",
      slots: ["Ближайшие 90 мин", "09:00–13:00", "13:00–17:00", "17:00–21:00", "21:00–00:00"],
      photoBeforeToggle: "Прислать фото готового букета перед выездом",
      anonymousToggle: "Анонимная доставка (не раскрывать отправителя)",
      cardNoteLabel: "Текст на открытке",
      cardNotePlaceholder: "Пожелание на открытку (до 180 символов)",
      paymentLabel: "Оплата",
      payments: ["Подтвердить с менеджером в Telegram", "Click (подключается)", "Payme (подключается)", "Наличными при получении"],
      paymentHint:
        "Click и Payme скоро подключим. Пока реквизиты для оплаты пришлёт менеджер в Telegram.",
      subtotalLabel: "Итого",
      deliveryNote:
        "Подарочный комплект включён · стоимость курьера по Ташкенту уточняется по району в Telegram.",
      sendTelegramBtn: "Оформить в Telegram",
      copyOrderBtn: "Копировать",
      copiedConfirm: "Скопировано",
      validationError:
        "Пожалуйста, проверьте номер телефона (минимум 9 цифр) и адрес доставки.",
      customDateError: "Выберите дату в календаре.",
      increaseQty: "Увеличить количество",
      decreaseQty: "Уменьшить количество",
      removeItemAria: "Удалить позицию",
      orderHeader: "Новый заказ · M·A·G Flowers Ташкент",
      orderTotal: "Сумма композиций",
      orderFulfillment: "Получение",
      orderAddress: "Адрес",
      orderRecipient: "Получатель",
      orderPhone: "Телефон",
      orderWhen: "Дата и время",
      orderPayment: "Оплата",
      orderOption: "Опция",
      orderCardNote: "Открытка",
      customItemCardPrefix: "Открытка",
    },
    toast: {
      addedLabel: "Добавлено в корзину",
      undoBtn: "Отменить",
      dismissAria: "Закрыть уведомление",
    },
  },
  uz: {
    catalog: {
      eyebrow: "SHAFFOF KATALOG · YASHIRIN NARXLARSIZ",
      title: "M·A·G butik kompozitsiyalari",
      subtitle:
        "Har bir pozitsiya Instagram va Telegram kanallarimizdagi dolzarb turkumlarga mos: «Kun chegirmasi»dan tortib Limited Edition kutyur guldastalargacha.",
      allFilter: "Barchasi",
      filters: {
        bestseller: "Xitlar",
        deal: "Kun chegirmasi",
        peonies: "Pionlar",
        baskets: "Savatlar",
        holiday: "Yangi yil S/M/L",
        segment1500: "1.5–2.0M",
        limited: "Limited Edition",
      },
      badges: {
        bestseller: "Bestseller",
        deal: "Kun chegirmasi",
        limited: "Limited Edition",
        seasonal: "Dekabr",
      },
      addToBag: "Savatga",
      inBagLabel: "Savatda",
      removeOne: "Miqdorni kamaytirish",
      inspectBtn: "Ko‘rish",
      kitIncludedShort: "Sovg‘a to‘plami kiritilgan",
      byRequestEyebrow: "MAVSUMIY NAVLAR VA TADBIR BEZAKLARI",
      byRequestTitle: "Yangi partiya bo‘yicha shaxsiy hisob-kitob",
      byRequestCta: "Bugungi narxni bilish",
    },
    sheet: {
      sizeLabel: "O‘lcham / formatni tanlang",
      stemsLabel: "Tarkibi va taqdimoti",
      notesLabel: "Gul notalari",
      kitTitle: "M·A·G sovg‘a to‘plami narx ichida",
      kitItems: [
        "Firma M·A·G shlyapa qutisi yoki oq organza pardasi",
        "Firma M·A·G atlas lentasi",
        "Sizning matningiz yozilgan tabriknoma",
        "Gullar yangiligini saqlovchi maxsus parvarish kukuni",
      ],
      askSalonBtn: "Floristdan so‘rash",
    },
    banquets: {
      eyebrow: "IG HIGHLIGHT №1 · BANKETLAR",
      title: "Banket floristikasi va tadbir bezaklari",
      subtitle:
        "Gortenziya, pion va ranunkulyuslardan iborat uzun stol kompozitsiyalari, shamlar yog‘dusi hamda to‘y, nikoh va tantanali kechalar uchun bezaklar.",
      eventTypeLabel: "Tadbir turi",
      eventTypes: ["To‘y marosimi", "Nikoh / Oilaviy tantana", "Kechki ziyofat", "Korporativ tadbir"],
      scaleLabel: "Zal va stollar hajmi",
      scales: ["15 mehmonagacha · stol bezagi", "15–40 mehmon · zal qatori", "40+ mehmon · to‘liq dekor"],
      dateLabel: "Tadbir sanasi",
      phoneLabel: "Bog‘lanish uchun telefon *",
      phonePlaceholder: "+998 90 ___ __ __",
      commentLabel: "Rang va maydon bo‘yicha istaklar",
      commentPlaceholder: "Restoran nomi, rang palitrasi, kirish arkasi yoki prezidium kerakligi",
      sendBriefBtn: "Brifni Telegramga yuborish",
      copyBriefBtn: "Nusxalash",
      copiedLabel: "Brif nusxalandi",
      validationError: "Smeta hisobi uchun to‘g‘ri telefon raqamini kiriting.",
      telegramHeader: "Banket floristikasi so‘rovi · M·A·G Flowers",
    },
    cart: {
      title: "Sizning M·A·G buyurtmangiz",
      clearCartBtn: "Tozalash",
      emptyTitle: "Savat hozircha bo‘sh",
      emptySubtitle:
        "Katalogdan guldasta tanlang yoki sovg‘a qo‘llanmasidan o‘ting — u uch bosishda guldasta tanlab beradi.",
      exploreCta: "Katalogga o‘tish",
      fulfillmentLabel: "Qabul qilish usuli",
      deliveryOption: "Toshkent bo‘ylab yetkazish",
      pickupOption: "Salondan olib ketish",
      pickupPointLabel: "Shota Rustaveli ko‘ch., 49 · salonda qahva sovg‘a",
      addressLabel: "Yetkazish manzili",
      addressPlaceholder: "Masalan: Taras Shevchenko, 24, 12-xonadon",
      recipientLabel: "Qabul qiluvchi ismi",
      recipientPlaceholder: "Ism (ixtiyoriy)",
      phoneLabel: "Telefon raqamingiz",
      phonePlaceholder: "+998 90 ___ __ __",
      dateLabel: "Sana",
      slotLabel: "Vaqt (09:00–00:00 ishlaymiz)",
      todayLabel: "Bugun",
      tomorrowLabel: "Ertaga",
      customDateLabel: "Boshqa sana",
      slots: ["Yaqin 90 daqiqa", "09:00–13:00", "13:00–17:00", "17:00–21:00", "21:00–00:00"],
      photoBeforeToggle: "Yuborishdan oldin tayyor guldasta suratini jo‘natish",
      anonymousToggle: "Anonim yetkazib berish (jo‘natuvchini bildirmaslik)",
      cardNoteLabel: "Tabriknoma matni",
      cardNotePlaceholder: "Tabriknoma uchun tilak (180 belgigacha)",
      paymentLabel: "To‘lov",
      payments: ["Menejer bilan Telegramda kelishish", "Click (ulashga tayyor)", "Payme (ulashga tayyor)", "Qabul qilganda naqd"],
      paymentHint:
        "Click va Payme tez orada ulanadi. Hozircha to‘lov rekvizitlarini menejer Telegramda yuboradi.",
      subtotalLabel: "Jami",
      deliveryNote:
        "Sovg‘a to‘plami ichida · Toshkent bo‘ylab kuryer narxi tuman bo‘yicha Telegramda aniqlashtiriladi.",
      sendTelegramBtn: "Telegramda rasmiylashtirish",
      copyOrderBtn: "Nusxalash",
      copiedConfirm: "Nusxalandi",
      validationError:
        "Iltimos, telefon raqamini (kamida 9 ta raqam) va yetkazib berish manzilini tekshiring.",
      customDateError: "Taqvimdan sanani tanlang.",
      increaseQty: "Miqdorni oshirish",
      decreaseQty: "Miqdorni kamaytirish",
      removeItemAria: "Pozitsiyani o‘chirish",
      orderHeader: "Yangi buyurtma · M·A·G Flowers Toshkent",
      orderTotal: "Kompozitsiyalar summasi",
      orderFulfillment: "Qabul usuli",
      orderAddress: "Manzil",
      orderRecipient: "Qabul qiluvchi",
      orderPhone: "Telefon",
      orderWhen: "Sana va vaqt",
      orderPayment: "To‘lov",
      orderOption: "Opsiyalar",
      orderCardNote: "Tabriknoma",
      customItemCardPrefix: "Tabriknoma",
    },
    toast: {
      addedLabel: "Savatga qo‘shildi",
      undoBtn: "Bekor qilish",
      dismissAria: "Bildirishnomani yopish",
    },
  },
  en: {
    catalog: {
      eyebrow: "TRANSPARENT CATALOG · ZERO HIDDEN PRICING",
      title: "Curated boutique editions",
      subtitle:
        "Every arrangement matches our official Instagram and Telegram highlights — from daily drop offers to large-scale collector couture.",
      allFilter: "All",
      filters: {
        bestseller: "Bestsellers",
        deal: "Daily deal",
        peonies: "Peonies",
        baskets: "Orchid Baskets",
        holiday: "Holiday S/M/L",
        segment1500: "1.5–2.0M",
        limited: "Limited Edition",
      },
      badges: {
        bestseller: "Bestseller",
        deal: "Daily Deal",
        limited: "Limited Edition",
        seasonal: "December",
      },
      addToBag: "Add to bag",
      inBagLabel: "In bag",
      removeOne: "Remove one",
      inspectBtn: "Details",
      kitIncludedShort: "Gift kit included",
      byRequestEyebrow: "SEASONAL FLIGHTS & BESPOKE EVENTS",
      byRequestTitle: "Custom quote on current stems & table scaling",
      byRequestCta: "Request today’s quote",
    },
    sheet: {
      sizeLabel: "Select size / edition",
      stemsLabel: "Stem composition",
      notesLabel: "Floral notes",
      kitTitle: "Included M·A·G Gift Kit",
      kitItems: [
        "Signature M·A·G porcelain hatbox or sheer white organza veil",
        "Blush M·A·G satin ribbon",
        "Gift card with your message",
        "Flower care powder to keep the stems fresh longer",
      ],
      askSalonBtn: "Ask florist in Telegram",
    },
    banquets: {
      eyebrow: "IG HIGHLIGHT #1 · BANQUETS",
      title: "Banquet runners & event floristry",
      subtitle:
        "Long candlelit floral runners of hydrangeas, peonies, and ranunculus plus doorway arches tailored for weddings, traditional nikoh dinners, and private galas.",
      eventTypeLabel: "Event format",
      eventTypes: ["Wedding", "Nikoh / Family Reception", "Private Dinner", "Corporate Gala"],
      scaleLabel: "Table & hall scale",
      scales: ["Up to 15 guests · runner", "15–40 guests · multi-table", "40+ guests · full floral scenography"],
      dateLabel: "Event date",
      phoneLabel: "Contact phone *",
      phonePlaceholder: "+998 90 ___ __ __",
      commentLabel: "Palette, venue & floral notes",
      commentPlaceholder: "Venue name, preferred palette, doorway arch or head table request",
      sendBriefBtn: "Send brief to Telegram",
      copyBriefBtn: "Copy brief",
      copiedLabel: "Brief copied",
      validationError: "Please enter a valid phone number so we can prepare a quote.",
      telegramHeader: "Banquet Floristry Inquiry · M·A·G Flowers",
    },
    cart: {
      title: "Your M·A·G Bag",
      clearCartBtn: "Clear bag",
      emptyTitle: "Your bag is currently empty",
      emptySubtitle:
        "Pick an edition from the catalog, or take the gift guide — it finds a bouquet in three taps.",
      exploreCta: "Explore catalog",
      fulfillmentLabel: "Fulfillment method",
      deliveryOption: "Tashkent Delivery",
      pickupOption: "Boutique Pickup",
      pickupPointLabel: "49 Shota Rustaveli St. · complimentary coffee awaits",
      addressLabel: "Delivery address",
      addressPlaceholder: "e.g. 24 Taras Shevchenko St., Apt. 12",
      recipientLabel: "Recipient name",
      recipientPlaceholder: "Name (optional)",
      phoneLabel: "Your phone number",
      phonePlaceholder: "+998 90 ___ __ __",
      dateLabel: "Date",
      slotLabel: "Window (open 09:00–00:00)",
      todayLabel: "Today",
      tomorrowLabel: "Tomorrow",
      customDateLabel: "Custom date",
      slots: ["Within 90 min", "09:00–13:00", "13:00–17:00", "17:00–21:00", "21:00–00:00"],
      photoBeforeToggle: "Send me a photo of the bouquet before dispatch",
      anonymousToggle: "Anonymous delivery (keep sender confidential)",
      cardNoteLabel: "Gift card inscription",
      cardNotePlaceholder: "A short wish for the card (up to 180 characters)",
      paymentLabel: "Payment",
      payments: ["Confirm in Telegram with manager", "Click (ready to connect)", "Payme (ready to connect)", "Cash on receipt"],
      paymentHint:
        "Click and Payme are coming soon. For now, the manager sends payment details in Telegram.",
      subtotalLabel: "Subtotal",
      deliveryNote:
        "Gift kit included · exact Tashkent courier fee confirmed by district in Telegram.",
      sendTelegramBtn: "Order via Telegram",
      copyOrderBtn: "Copy",
      copiedConfirm: "Copied",
      validationError:
        "Please enter a valid phone number (at least 9 digits) and delivery address.",
      customDateError: "Please pick a date from the calendar.",
      increaseQty: "Increase quantity",
      decreaseQty: "Decrease quantity",
      removeItemAria: "Remove item",
      orderHeader: "New Order · M·A·G Flowers Tashkent",
      orderTotal: "Subtotal",
      orderFulfillment: "Method",
      orderAddress: "Address",
      orderRecipient: "Recipient",
      orderPhone: "Phone",
      orderWhen: "Date & window",
      orderPayment: "Payment",
      orderOption: "Preference",
      orderCardNote: "Gift card",
      customItemCardPrefix: "Card",
    },
    toast: {
      addedLabel: "Added to bag",
      undoBtn: "Undo",
      dismissAria: "Dismiss notification",
    },
  },
};
