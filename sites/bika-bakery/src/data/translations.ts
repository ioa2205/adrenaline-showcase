import { Language } from "@/context/LanguageContext";
import { BadgeKind, MenuCategory } from "@/data/catalog";

export interface TranslationShape {
  nav: {
    vitrine: string;
    menu: string;
    atelier: string;
    story: string;
    locations: string;
    bag: string;
    close: string;
    menuShort: string;
    atelierShort: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Italic: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    vignetteLabel: string;
    floatingTag: string;
    floatingTitle: string;
    floatingPrice: string;
    factLocations: string;
    factDelivery: string;
    factFounder: string;
  };
  vitrine: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prevSlide: string;
    nextSlide: string;
    viewAllBtn: string;
    inspectBtn: string;
    scrollHint: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: Record<MenuCategory, string>;
    ledgerTitle: string;
    thursdayBadge: string;
    thursdayTitle: string;
    thursdayText: string;
    thursdayAddBtn: string;
    addToBag: string;
    inBagLabel: string;
    removeOne: string;
    onRequestNote: string;
    badges: Record<BadgeKind, string>;
  };
  sheet: {
    tastingNotes: string;
    macrosLabel: string;
    chooseVariant: string;
    addToBag: string;
    close: string;
  };
  atelier: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepRecipe: string;
    stepFormat: string;
    stepTouches: string;
    stepInscription: string;
    inscriptionPlaceholder: string;
    livePreviewLabel: string;
    dragHint: string;
    cutawayOn: string;
    cutawayOff: string;
    resetView: string;
    estimatedLabel: string;
    onRequestDesc: string;
    addonsExtraNote: string;
    addCustomBtn: string;
    addedBtn: string;
  };
  story: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    cookbookEyebrow: string;
    cookbookTitle: string;
    cookbookAuthor: string;
    cookbookDesc: string;
    cateringEyebrow: string;
    cateringTitle: string;
    cateringDesc: string;
    eventTypeLabel: string;
    eventTypes: string[];
    guestsLabel: string;
    dateLabel: string;
    quickWeekend: string;
    quickNextWeek: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitTelegramBtn: string;
    copyInquiryBtn: string;
    copiedInquiry: string;
    callDirectlyBtn: string;
    validationError: string;
    telegramHeader: string;
  };
  locations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    deliveryBadge: string;
    filterAll: string;
    filterOpen: string;
    filterMapped: string;
    emptyFilter: string;
    openNow: string;
    closedNow: string;
    hoursLabel: string;
    openMap: string;
    footerTagline: string;
    footerNavTitle: string;
    footerContactTitle: string;
    footerSocialsTitle: string;
    footerCopyright: string;
  };
  cart: {
    title: string;
    clearCartBtn: string;
    emptyTitle: string;
    emptySubtitle: string;
    exploreCta: string;
    removeItemAria: string;
    decreaseQty: string;
    increaseQty: string;
    fulfillmentLabel: string;
    deliveryOption: string;
    pickupOption: string;
    pickupBranchLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    recipientLabel: string;
    recipientPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateAndSlotLabel: string;
    todayLabel: string;
    tomorrowLabel: string;
    customDateLabel: string;
    pickupOnlyTag: string;
    todayClosedBanner: string;
    noSlotsWarning: string;
    cardNoteLabel: string;
    cardNotePlaceholder: string;
    paymentLabel: string;
    payments: string[];
    paymentReadyHint: string;
    subtotalLabel: string;
    includesOnRequestNote: string;
    deliveryNote: string;
    pickupNotePrefix: string;
    sendTelegramBtn: string;
    copyOrderBtn: string;
    copiedConfirm: string;
    validationError: string;
    customDateError: string;
    slotError: string;
    orderHeader: string;
    orderTotal: string;
    orderFulfillment: string;
    orderPickupBranch: string;
    orderAddress: string;
    orderRecipient: string;
    orderPhone: string;
    orderWhen: string;
    orderPayment: string;
    orderCardNote: string;
    onRequestLabel: string;
    inscriptionPrefix: string;
    touchesPrefix: string;
  };
  toast: {
    addedPrefix: string;
    undo: string;
    openBag: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationShape> = {
  ru: {
    nav: {
      vitrine: "Витрина",
      menu: "Меню",
      atelier: "3D Ателье",
      story: "Рецептура",
      locations: "Локации",
      bag: "Корзина",
      close: "Закрыть",
      menuShort: "Меню",
      atelierShort: "Торт 3D",
    },
    hero: {
      eyebrow: "КОНДИТЕРСКОЕ АТЕЛЬЕ · AUTHENTIC OLD SCHOOL RECIPES",
      titleLine1: "Домашние рецепты",
      titleLine2Italic: "в эстетике ателье",
      subtitle:
        "Авторская рецептура Диоры Усмановой: культовый D-Cake, хрустящий Наполеон, маковые бабки и тёплые кофейные ритуалы в 8 точках Ташкента.",
      primaryCta: "Открыть витрину",
      secondaryCta: "Собрать свой торт",
      scrollCue: "Листайте витрину",
      vignetteLabel: "D-Cake · Фирменный крем D Cream",
      floatingTag: "Традиция дома",
      floatingTitle: "Наполеон · D-Cake",
      floatingPrice: "от 35 000 сум",
      factLocations: "8 филиалов в Ташкенте",
      factDelivery: "Доставка 11:30 – 22:30",
      factFounder: "Автор @diora_u · Книга ЭКСМО",
    },
    vitrine: {
      eyebrow: "01 / КУЛЬТОВАЯ ВИТРИНА",
      title: "Десерты, которые возвращают в детство",
      subtitle:
        "Листайте вертикально — витрина плавно раскрывает шесть главных позиций ателье с выбором порции или целого торта.",
      prevSlide: "Предыдущий десерт",
      nextSlide: "Следующий десерт",
      viewAllBtn: "Всё меню",
      inspectBtn: "О вкусе",
      scrollHint: "Листайте дальше",
    },
    menu: {
      eyebrow: "02 / МЕНЮ АТЕЛЬЕ",
      title: "Собранная коллекция Bika Bakery",
      subtitle:
        "Торты целиком и по кусочкам, утренние бабки, бельгийские вафельные трубочки, барное меню и лёгкий сбалансированный бранч.",
      categories: {
        cakes: "Торты",
        pastries: "Выпечка и печенье",
        bar: "Кофе и бар",
        savory: "Полезное",
      },
      ledgerTitle: "Также на витрине ателье",
      thursdayBadge: "КАЖДЫЙ ЧЕТВЕРГ",
      thursdayTitle: "Леопардовый кофе с корицей",
      thursdayText:
        "Во всех 8 филиалах Ташкента каждый четверг — наша фирменная подача кофе с коричным леопардовым принтом.",
      thursdayAddBtn: "Добавить к заказу",
      addToBag: "В корзину",
      inBagLabel: "В заказе",
      removeOne: "Убрать одну позицию",
      onRequestNote:
        "Финальную цену сезонных позиций подтверждает менеджер в @bika_bakery",
      badges: {
        signature: "Хит Bika",
        oldSchool: "Классика",
        thursday: "По четвергам",
        seasonal: "Бар",
        protein: "390 ккал",
      },
    },
    sheet: {
      tastingNotes: "Вкусовой профиль",
      macrosLabel: "КБЖУ на порцию",
      chooseVariant: "Выберите формат",
      addToBag: "Добавить в заказ",
      close: "Закрыть окно",
    },
    atelier: {
      eyebrow: "03 / 3D КОНСТРУКТОР ТОРТОВ",
      title: "Соберите торт для своего стола",
      subtitle:
        "Выберите авторский вкус, формат — дегустационный сет из 4 кусочков, классический или 2-ярусный праздничный торт — и добавьте фирменные детали Bika.",
      stepRecipe: "1. Авторский вкус",
      stepFormat: "2. Формат и ярусы",
      stepTouches: "3. Упаковка и дополнения",
      stepInscription: "4. Пожелание на открытку или торт",
      inscriptionPlaceholder:
        "Например: С днём рождения! Без орехов, тёплая открытка...",
      livePreviewLabel: "ЖИВАЯ 3D-МОДЕЛЬ АТЕЛЬЕ",
      dragHint: "Поверните 360°",
      cutawayOn: "Разрез",
      cutawayOff: "Целиком",
      resetView: "Сброс",
      estimatedLabel: "Итоговая стоимость",
      onRequestDesc:
        "Точный расчёт веса и декора подтвердит менеджер в @bika_bakery",
      addonsExtraNote: "дополнения к заказу",
      addCustomBtn: "Добавить торт в заказ",
      addedBtn: "Добавлено в корзину",
    },
    story: {
      eyebrow: "04 / РЕЦЕПТУРА И КЕЙТЕРИНГ",
      title: "От камерной кухни к 8 пространствам Ташкента и Дубаю",
      p1: "Bika Bakery выросла из уютной домашней кондитерской, где десерты готовили вручную для гостей и ресторанов города. За каждым рецептом стоит почерк Диоры Усмановой (@diora_u) и проверенные годами домашние вкусы — та самая выпечка, которая пахнет детством.",
      p2: "Сегодня наши корнеры открыты в Tashkent City Mall, FoodMall, Teplo Store, DoYoga, IT Park и кофейне на Ниёзбек Йули, а сестринское ателье работает в Дубае (@bikabakery.ae).",
      cookbookEyebrow: "ИЗДАНИЕ ЭКСМО",
      cookbookTitle: "Книга «Домашняя Выпечка»",
      cookbookAuthor: "Диора Усманова",
      cookbookDesc:
        "Фирменная эстетика овальных портретов, домашнего тепла и внимания к текстурам каждого бисквита и крема.",
      cateringEyebrow: "СЛАДКИЕ СТОЛЫ И СОБЫТИЯ",
      cateringTitle: "Кейтеринг и праздничные торты",
      cateringDesc:
        "Эстетичная сервировка десертных столов на открытия, презентации и дни рождения с фирменными коробками Bika.",
      eventTypeLabel: "Формат события",
      eventTypes: [
        "День рождения",
        "Открытие / презентация",
        "Корпоратив",
        "Семейный ужин",
      ],
      guestsLabel: "Гостей (ориентировочно)",
      dateLabel: "Дата события",
      quickWeekend: "Выходные",
      quickNextWeek: "Через неделю",
      nameLabel: "Ваше имя",
      namePlaceholder: "Как к вам обращаться",
      phoneLabel: "Телефон *",
      phonePlaceholder: "+998 90 ...",
      notesLabel: "Пожелания по десертам",
      notesPlaceholder: "D-Cake, меренговый торт, вафельные трубочки, напитки...",
      submitTelegramBtn: "Отправить заявку в Telegram",
      copyInquiryBtn: "Копировать заявку",
      copiedInquiry: "Скопировано",
      callDirectlyBtn: "Позвонить: +998 91 001 61 11",
      validationError: "Пожалуйста, укажите корректный номер телефона.",
      telegramHeader: "ЗАЯВКА НА КЕЙТЕРИНГ / ПРАЗДНИЧНЫЙ ТОРТ — BIKA BAKERY",
    },
    locations: {
      eyebrow: "05 / АДРЕСА И ГРАФИК",
      title: "8 локаций в Ташкенте",
      subtitle:
        "Загляните на кусочек Наполеона с четверговым кофе или заберите предзаказ в удобном корнере города.",
      deliveryBadge: "Ежедневная доставка · 11:30 – 22:30",
      filterAll: "Все локации",
      filterOpen: "Открыто сейчас",
      filterMapped: "На карте",
      emptyFilter: "В данный момент открытых точек по фильтру нет — круглосуточный предзаказ открыт в Telegram.",
      openNow: "Открыто сейчас",
      closedNow: "Сейчас закрыто",
      hoursLabel: "Часы работы",
      openMap: "Яндекс Карты",
      footerTagline: "Домашние рецепты ателье · Ташкент и Дубай",
      footerNavTitle: "Навигация",
      footerContactTitle: "Заказы и кейтеринг",
      footerSocialsTitle: "Каналы ателье",
      footerCopyright: "© 2026 Bika Bakery · Кондитерское ателье · Ташкент",
    },
    cart: {
      title: "Ваш заказ",
      clearCartBtn: "Очистить",
      emptyTitle: "Корзина пока пуста",
      emptySubtitle:
        "Выберите культовый D-Cake, воздушный меренговый торт или тёплую маковую бабку.",
      exploreCta: "Перейти в меню",
      removeItemAria: "Удалить позицию",
      decreaseQty: "Уменьшить количество",
      increaseQty: "Увеличить количество",
      fulfillmentLabel: "Способ получения",
      deliveryOption: "Доставка",
      pickupOption: "Самовывоз",
      pickupBranchLabel: "Выберите филиал самовывоза",
      addressLabel: "Адрес доставки по Ташкенту",
      addressPlaceholder: "Улица, дом, квартира, ориентир",
      recipientLabel: "Имя получателя",
      recipientPlaceholder: "Имя",
      phoneLabel: "Телефон для связи",
      phonePlaceholder: "+998 91 ...",
      dateAndSlotLabel: "Дата и удобный интервал",
      todayLabel: "Сегодня",
      tomorrowLabel: "Завтра",
      customDateLabel: "Другая дата",
      pickupOnlyTag: "только самовывоз",
      todayClosedBanner:
        "Сегодня доступные интервалы уже завершились — выберите «Завтра» или другую дату.",
      noSlotsWarning:
        "Для выбранного филиала и даты нет доступных интервалов.",
      cardNoteLabel: "Текст открытки или комментарий",
      cardNotePlaceholder: "Добавить нежное пожелание к коробке Bika...",
      paymentLabel: "Способ оплаты",
      payments: [
        "Click · по счёту",
        "Payme · по счёту",
        "Наличными / картой при получении",
      ],
      paymentReadyHint:
        "Click и Payme готовы к подключению — менеджер подтвердит оплату в @bika_bakery.",
      subtotalLabel: "Итого по позициям с ценой",
      includesOnRequestNote:
        "+ позиции с уточнением стоимости менеджером",
      deliveryNote: "Доставка по Ташкенту ежедневно с 11:30 до 22:30.",
      pickupNotePrefix: "Самовывоз",
      sendTelegramBtn: "Оформить в Telegram",
      copyOrderBtn: "Копировать",
      copiedConfirm: "Скопировано",
      validationError:
        "Проверьте номер телефона (минимум 9 цифр) и адрес доставки.",
      customDateError: "Пожалуйста, выберите дату в календаре.",
      slotError: "Выберите доступный временной интервал.",
      orderHeader: "НОВЫЙ ЗАКАЗ — BIKA BAKERY",
      orderTotal: "Предварительный итог",
      orderFulfillment: "Получение",
      orderPickupBranch: "Филиал самовывоза",
      orderAddress: "Адрес",
      orderRecipient: "Получатель",
      orderPhone: "Телефон",
      orderWhen: "Время",
      orderPayment: "Оплата",
      orderCardNote: "Комментарий / открытка",
      onRequestLabel: "цена по запросу",
      inscriptionPrefix: "Надпись / пожелание",
      touchesPrefix: "Детали",
    },
    toast: {
      addedPrefix: "Добавлено",
      undo: "Отменить",
      openBag: "Открыть",
    },
  },

  uz: {
    nav: {
      vitrine: "Vitrina",
      menu: "Menyu",
      atelier: "3D Atelye",
      story: "Retseptura",
      locations: "Manzillar",
      bag: "Savat",
      close: "Yopish",
      menuShort: "Menyu",
      atelierShort: "Tort 3D",
    },
    hero: {
      eyebrow: "QANDOLAT ATELYESI · AUTHENTIC OLD SCHOOL RECIPES",
      titleLine1: "Uy retseptlari",
      titleLine2Italic: "atelye nafisligida",
      subtitle:
        "Diora Usmonovaning mualliflik retsepti: afsonaviy D-Cake, qarsildoq Napoleon, ko‘knorli babka va Toshkentning 8 nuqtasida qahva marosimlari.",
      primaryCta: "Vitrinani ochish",
      secondaryCta: "O‘z tortingizni yig‘ing",
      scrollCue: "Pastga aylantiring",
      vignetteLabel: "D-Cake · Maxsus D Cream",
      floatingTag: "Uy an’anasi",
      floatingTitle: "Napoleon · D-Cake",
      floatingPrice: "35 000 so‘mdan",
      factLocations: "Toshkentda 8 ta nuqta",
      factDelivery: "Yetkazib berish 11:30 – 22:30",
      factFounder: "Muallif @diora_u · EKSMO kitobi",
    },
    vitrine: {
      eyebrow: "01 / AFSONAVIY VITRINA",
      title: "Bolalikni eslatadigan shirinliklar",
      subtitle:
        "Pastga aylantiring — vitrina atelyening 6 ta asosiy shirinligini bo‘lak yoki butun tort tanlovi bilan ochib beradi.",
      prevSlide: "Oldingi shirinlik",
      nextSlide: "Keyingi shirinlik",
      viewAllBtn: "Barcha menyu",
      inspectBtn: "Batafsil",
      scrollHint: "Davom eting",
    },
    menu: {
      eyebrow: "02 / ATELYE MENYUSI",
      title: "Bika Bakery kolleksiyasi",
      subtitle:
        "Butun va bo‘lak tortlar, yangi pishirilgan babkalar, Belgiya shokoladli vafli naychalar, ichimliklar bari va yengil nonushta.",
      categories: {
        cakes: "Tortlar",
        pastries: "Pishiriq va pechenye",
        bar: "Qahva va bar",
        savory: "Foydali taomlar",
      },
      ledgerTitle: "Vitrinada yana",
      thursdayBadge: "HAR PAYSHANBA",
      thursdayTitle: "Dolchinli leopard qahva",
      thursdayText:
        "Har payshanba Toshkentdagi barcha 8 filialimizda dolchinli leopard naqshli maxsus qahva tortiladi.",
      thursdayAddBtn: "Buyurtmaga qo‘shish",
      addToBag: "Savatga",
      inBagLabel: "Savatda",
      removeOne: "Bittasini olib tashlash",
      onRequestNote:
        "Mavsumiy pozitsiyalarning yakuniy narxini @bika_bakery menejeri tasdiqlaydi",
      badges: {
        signature: "Bika Hiti",
        oldSchool: "Klassika",
        thursday: "Payshanba",
        seasonal: "Bar",
        protein: "390 kkal",
      },
    },
    sheet: {
      tastingNotes: "Ta’m xususiyatlari",
      macrosLabel: "Porsiyadagi KBYU",
      chooseVariant: "Formatni tanlang",
      addToBag: "Buyurtmaga qo‘shish",
      close: "Yopish",
    },
    atelier: {
      eyebrow: "03 / 3D TORT KONSTRUKTORI",
      title: "Dasturxoningiz uchun tort yig‘ing",
      subtitle:
        "Mualliflik ta’mini, formatni — 4 bo‘lakli degustatsiya, butun klassik yoki 2 qavatli bayram tortini — tanlang va Bika bezaklarini qo‘shing.",
      stepRecipe: "1. Mualliflik ta’mi",
      stepFormat: "2. Format va qavatlar",
      stepTouches: "3. Qadoq va qo‘shimchalar",
      stepInscription: "4. Otkritka yoki tort uchun tilak",
      inscriptionPlaceholder:
        "Masalan: Tug‘ilgan kuningiz bilan! Iliq tilakli otkritka...",
      livePreviewLabel: "JONLI 3D ATELYE MODELI",
      dragHint: "360° aylantiring",
      cutawayOn: "Kesma",
      cutawayOff: "Butun",
      resetView: "Tiklash",
      estimatedLabel: "Taxminiy qiymati",
      onRequestDesc:
        "Bayramona tort vazni va bezagi @bika_bakery orqali kelishiladi",
      addonsExtraNote: "qo‘shimchalar",
      addCustomBtn: "Tortni savatga qo‘shish",
      addedBtn: "Savatga qo‘shildi",
    },
    story: {
      eyebrow: "04 / RETSEPTURA VA KEYTERING",
      title: "Ixcham oshxonadan Toshkentdagi 8 nuqta va Dubaygacha",
      p1: "Bika Bakery shahar restoranlari va mehmonlar uchun qo‘lda shirinliklar tayyorlagan kichik uy qandolatchilik oshxonasidan boshlandi. Har bir retsept ortida Diora Usmonovaning (@diora_u) mualliflik yondashuvi va bolalik xotiralarini uyg‘otuvchi uy ta’mlari turadi.",
      p2: "Bugun nuqtalarimiz Tashkent City Mall, FoodMall, Teplo Store, DoYoga, IT Park va Niyozbek Yo‘lida ochiq, shuningdek Dubayda (@bikabakery.ae) ham faoliyat yuritmoqda.",
      cookbookEyebrow: "EKSMO NASHRI",
      cookbookTitle: "«Uy Pishiriqlari» kitobi",
      cookbookAuthor: "Diora Usmonova",
      cookbookDesc:
        "Oval portretlar estetikasi, uy iliqligi va har bir biskvit hamda krem teksturasiga e’tibor.",
      cateringEyebrow: "SHIRIN DASTURXONLAR",
      cateringTitle: "Keytering va bayram tortlari",
      cateringDesc:
        "Ochilish marosimlari, taqdimotlar va tug‘ilgan kunlar uchun Bika qutilari bilan nafis shirin stollar.",
      eventTypeLabel: "Tadbir turi",
      eventTypes: [
        "Tug‘ilgan kun",
        "Ochilish / taqdimot",
        "Korporativ tadbir",
        "Oilaviy kecha",
      ],
      guestsLabel: "Mehmonlar soni",
      dateLabel: "Tadbir sanasi",
      quickWeekend: "Dam olish kuni",
      quickNextWeek: "Bir haftadan so‘ng",
      nameLabel: "Ismingiz",
      namePlaceholder: "Ismingiz",
      phoneLabel: "Telefon *",
      phonePlaceholder: "+998 90 ...",
      notesLabel: "Shirinliklar bo‘yicha istaklar",
      notesPlaceholder: "D-Cake, merengali tort, vafli naychalar, ichimliklar...",
      submitTelegramBtn: "Telegram orqali so‘rov yuborish",
      copyInquiryBtn: "Nusxalash",
      copiedInquiry: "Nusxalandi",
      callDirectlyBtn: "Qo‘ng‘iroq: +998 91 001 61 11",
      validationError: "Iltimos, to‘g‘ri telefon raqamini kiriting.",
      telegramHeader: "KEYTERING / BAYRAM TORTI SO‘ROVI — BIKA BAKERY",
    },
    locations: {
      eyebrow: "05 / MANZILLAR VA GRAFIK",
      title: "Toshkentdagi 8 ta manzil",
      subtitle:
        "Payshanba qahvasi bilan bir bo‘lak Napoleon tanovul qiling yoki oldindan buyurtmangizni olib keting.",
      deliveryBadge: "Har kuni yetkazib berish · 11:30 – 22:30",
      filterAll: "Barchasi",
      filterOpen: "Hozir ochiq",
      filterMapped: "Xaritada",
      emptyFilter: "Hozircha tanlangan filtr bo‘yicha ochiq nuqta yo‘q — Telegramda oldindan buyurtma berish mumkin.",
      openNow: "Hozir ochiq",
      closedNow: "Hozir yopiq",
      hoursLabel: "Ish vaqti",
      openMap: "Yandex Xarita",
      footerTagline: "Uy retseptlari atelyesi · Toshkent va Dubay",
      footerNavTitle: "Bo‘limlar",
      footerContactTitle: "Buyurtma va keytering",
      footerSocialsTitle: "Rasmiy kanallar",
      footerCopyright: "© 2026 Bika Bakery · Qandolat atelyesi · Toshkent",
    },
    cart: {
      title: "Buyurtmangiz",
      clearCartBtn: "Tozalash",
      emptyTitle: "Savatchangiz hozircha bo‘sh",
      emptySubtitle:
        "Afsonaviy D-Cake, havorang merengali tort yoki issiq ko‘knorli babkani tanlang.",
      exploreCta: "Menyuga o‘tish",
      removeItemAria: "O‘chirish",
      decreaseQty: "Kamaytirish",
      increaseQty: "Ko‘paytirish",
      fulfillmentLabel: "Qabul qilish usuli",
      deliveryOption: "Yetkazib berish",
      pickupOption: "Olib ketish",
      pickupBranchLabel: "Olib ketish filialini tanlang",
      addressLabel: "Toshkent bo‘ylab yetkazish manzili",
      addressPlaceholder: "Ko‘cha, uy, xonadon, mo‘ljal",
      recipientLabel: "Qabul qiluvchi ismi",
      recipientPlaceholder: "Ism",
      phoneLabel: "Aloqa telefoni",
      phonePlaceholder: "+998 91 ...",
      dateAndSlotLabel: "Sana va qulay vaqt oralig‘i",
      todayLabel: "Bugun",
      tomorrowLabel: "Ertaga",
      customDateLabel: "Boshqa sana",
      pickupOnlyTag: "faqat olib ketish",
      todayClosedBanner:
        "Bugungi barcha oraliqlar tugagan — «Ertaga» yoki boshqa sanani tanlang.",
      noSlotsWarning:
        "Tanlangan filial va sana uchun bo‘sh vaqt oralig‘i qolmagan.",
      cardNoteLabel: "Otkritka matni yoki izoh",
      cardNotePlaceholder: "Bika qutisi uchun samimiy tilak yozing...",
      paymentLabel: "To‘lov usuli",
      payments: [
        "Click · hisob bo‘yicha",
        "Payme · hisob bo‘yicha",
        "Naqd yoki karta orqali qabulda",
      ],
      paymentReadyHint:
        "Click va Payme ulanishga tayyor — to‘lovni @bika_bakery menejeri tasdiqlaydi.",
      subtotalLabel: "Narxli pozitsiyalar jami",
      includesOnRequestNote: "+ narxi aniqlanadigan pozitsiyalar",
      deliveryNote: "Toshkent bo‘ylab yetkazib berish har kuni 11:30 dan 22:30 gacha.",
      pickupNotePrefix: "Olib ketish",
      sendTelegramBtn: "Telegramda rasmiylashtirish",
      copyOrderBtn: "Nusxalash",
      copiedConfirm: "Nusxalandi",
      validationError:
        "Telefon raqamini (kamida 9 raqam) va yetkazish manzilini tekshiring.",
      customDateError: "Iltimos, kalendardan sanani tanlang.",
      slotError: "Iltimos, mavjud vaqt oralig‘ini tanlang.",
      orderHeader: "YANGI BUYURTMA — BIKA BAKERY",
      orderTotal: "Dastlabki jami",
      orderFulfillment: "Qabul qilish",
      orderPickupBranch: "Olib ketish filiali",
      orderAddress: "Manzil",
      orderRecipient: "Qabul qiluvchi",
      orderPhone: "Telefon",
      orderWhen: "Vaqt",
      orderPayment: "To‘lov",
      orderCardNote: "Izoh / otkritka",
      onRequestLabel: "narx so‘rov bo‘yicha",
      inscriptionPrefix: "Yozuv / tilak",
      touchesPrefix: "Tafsilotlar",
    },
    toast: {
      addedPrefix: "Qo‘shildi",
      undo: "Bekor qilish",
      openBag: "Ochish",
    },
  },

  en: {
    nav: {
      vitrine: "Vitrine",
      menu: "Menu",
      atelier: "3D Atelier",
      story: "Recipes",
      locations: "Locations",
      bag: "Bag",
      close: "Close",
      menuShort: "Menu",
      atelierShort: "3D Cake",
    },
    hero: {
      eyebrow: "PASTRY ATELIER · AUTHENTIC OLD SCHOOL RECIPES",
      titleLine1: "Authentic old school",
      titleLine2Italic: "pastry atelier",
      subtitle:
        "Signature home recipes by Diora Usmanova: cult-favorite D-Cake, flaky Napoleon, poppy-seed babkas & coffee rituals across 8 Tashkent spots.",
      primaryCta: "Explore Vitrine",
      secondaryCta: "Build Your Cake",
      scrollCue: "Scroll the vitrine",
      vignetteLabel: "D-Cake · Signature D Cream",
      floatingTag: "Home Heritage",
      floatingTitle: "Napoleon · D-Cake",
      floatingPrice: "from 35 000 UZS",
      factLocations: "8 Tashkent cafés & corners",
      factDelivery: "Delivery 11:30 – 22:30",
      factFounder: "Recipes by @diora_u · EKSMO Book",
    },
    vitrine: {
      eyebrow: "01 / SIGNATURE VITRINE",
      title: "Desserts that bring childhood back",
      subtitle:
        "Scroll vertically to glide across six house icons, choosing between an individual slice or a whole celebration cake.",
      prevSlide: "Previous pastry",
      nextSlide: "Next pastry",
      viewAllBtn: "Full Menu",
      inspectBtn: "Notes",
      scrollHint: "Keep scrolling",
    },
    menu: {
      eyebrow: "02 / ATELIER MENU",
      title: "The Bika Bakery Collection",
      subtitle:
        "Whole & sliced layer cakes, morning babkas, strawberry-chocolate wafer rolls, signature bar drinks, and mindful café bowls.",
      categories: {
        cakes: "Cakes",
        pastries: "Pastries & Cookies",
        bar: "Coffee & Bar",
        savory: "Balanced",
      },
      ledgerTitle: "Also at the Counter",
      thursdayBadge: "EVERY THURSDAY",
      thursdayTitle: "Leopard Cinnamon Coffee",
      thursdayText:
        "Every Thursday across all 8 Tashkent locations, baristas dust spiced cinnamon in our signature leopard print.",
      thursdayAddBtn: "Add to Order",
      addToBag: "Add to Bag",
      inBagLabel: "In Bag",
      removeOne: "Remove one",
      onRequestNote:
        "Current seasonal pricing is confirmed by our desk in @bika_bakery",
      badges: {
        signature: "House Icon",
        oldSchool: "Old School",
        thursday: "Thursdays",
        seasonal: "Bar Menu",
        protein: "390 kcal",
      },
    },
    sheet: {
      tastingNotes: "Tasting Profile",
      macrosLabel: "Verified Macros",
      chooseVariant: "Select Format",
      addToBag: "Add to Order",
      close: "Close modal",
    },
    atelier: {
      eyebrow: "03 / 3D CAKE ATELIER",
      title: "Compose a cake for your table",
      subtitle:
        "Pick an iconic flavor, choose a 4-slice tasting platter, classic whole cake, or 2-tier celebration centerpiece, and add Bika signature touches.",
      stepRecipe: "1. Signature Recipe",
      stepFormat: "2. Format & Tiers",
      stepTouches: "3. Packaging & Pairings",
      stepInscription: "4. Card Note or Cake Inscription",
      inscriptionPlaceholder:
        "E.g. Happy Birthday! Warm handwritten card inside...",
      livePreviewLabel: "LIVE 3D ATELIER PREVIEW",
      dragHint: "Drag 360°",
      cutawayOn: "Cutaway",
      cutawayOff: "Whole",
      resetView: "Reset",
      estimatedLabel: "Estimated Total",
      onRequestDesc:
        "Weight and celebration decor quote confirmed directly via @bika_bakery",
      addonsExtraNote: "added pairings",
      addCustomBtn: "Add Custom Cake to Bag",
      addedBtn: "Added to Bag",
    },
    story: {
      eyebrow: "04 / HERITAGE & CATERING",
      title: "From an intimate kitchen to 8 Tashkent spaces & Dubai",
      p1: "Bika Bakery began as a small chamber pastry kitchen baking nostalgic desserts for local restaurants and private tables. Every formula carries Diora Usmanova's (@diora_u) signature touch — authentic old-school flavors meant to feel like home.",
      p2: "Today you will find our vitrines at Tashkent City Mall, FoodMall, Teplo Store, DoYoga, IT Park, and Niyozbek Yuli, alongside our sister atelier in Dubai (@bikabakery.ae).",
      cookbookEyebrow: "PUBLISHED BY EKSMO",
      cookbookTitle: "«Homemade Baking» Book",
      cookbookAuthor: "Diora Usmanova",
      cookbookDesc:
        "Inspired by our cookbook's oval portrait aesthetic, sunlit warmth, and respect for honest butter, cocoa, and cream.",
      cateringEyebrow: "DESSERT TABLES & EVENTS",
      cateringTitle: "Event Catering & Celebration Cakes",
      cateringDesc:
        "Curated pastry spreads and signature pink-brushstroke gift boxes styled for openings, launches, and birthdays.",
      eventTypeLabel: "Event Occasion",
      eventTypes: [
        "Birthday",
        "Brand Launch / Opening",
        "Corporate Gathering",
        "Private Dinner",
      ],
      guestsLabel: "Estimated Guests",
      dateLabel: "Event Date",
      quickWeekend: "Weekend",
      quickNextWeek: "Next Week",
      nameLabel: "Your Name",
      namePlaceholder: "Name",
      phoneLabel: "Phone *",
      phonePlaceholder: "+998 90 ...",
      notesLabel: "Dessert Preferences",
      notesPlaceholder: "D-Cake, Meringue cake, wafer rolls, specialty bar...",
      submitTelegramBtn: "Send Catering Request to Telegram",
      copyInquiryBtn: "Copy Brief",
      copiedInquiry: "Copied",
      callDirectlyBtn: "Call Directly: +998 91 001 61 11",
      validationError: "Please enter a valid contact phone number.",
      telegramHeader: "EVENT CATERING / CUSTOM CAKE REQUEST — BIKA BAKERY",
    },
    locations: {
      eyebrow: "05 / LOCATIONS & HOURS",
      title: "8 Spaces Across Tashkent",
      subtitle:
        "Drop by for a Thursday Leopard Coffee and a slice of Napoleon, or pick up your pre-order from any corner.",
      deliveryBadge: "Daily Delivery · 11:30 – 22:30",
      filterAll: "All Locations",
      filterOpen: "Open Now",
      filterMapped: "Mapped",
      emptyFilter: "No locations are open right now under this filter — Telegram pre-orders remain open 24/7.",
      openNow: "Open Now",
      closedNow: "Closed Now",
      hoursLabel: "Hours",
      openMap: "Yandex Maps",
      footerTagline: "Authentic old school recipes · Tashkent & Dubai",
      footerNavTitle: "Explore",
      footerContactTitle: "Orders & Catering",
      footerSocialsTitle: "Official Channels",
      footerCopyright: "© 2026 Bika Bakery · Pastry Atelier · Tashkent",
    },
    cart: {
      title: "Your Bag",
      clearCartBtn: "Clear",
      emptyTitle: "Your bag is empty",
      emptySubtitle:
        "Add a cult D-Cake slice, fresh-berry Meringue Cake, or a braided Poppy Seed Babka.",
      exploreCta: "Browse Menu",
      removeItemAria: "Remove item",
      decreaseQty: "Decrease quantity",
      increaseQty: "Increase quantity",
      fulfillmentLabel: "Fulfillment",
      deliveryOption: "Delivery",
      pickupOption: "Branch Pick-Up",
      pickupBranchLabel: "Choose Pick-Up Location",
      addressLabel: "Tashkent Delivery Address",
      addressPlaceholder: "Street, building, apartment, landmark",
      recipientLabel: "Recipient Name",
      recipientPlaceholder: "Name",
      phoneLabel: "Contact Phone",
      phonePlaceholder: "+998 91 ...",
      dateAndSlotLabel: "Date & Time Window",
      todayLabel: "Today",
      tomorrowLabel: "Tomorrow",
      customDateLabel: "Custom Date",
      pickupOnlyTag: "pick-up only",
      todayClosedBanner:
        "Today's windows have passed — select Tomorrow or another date.",
      noSlotsWarning: "No available windows for this branch on this date.",
      cardNoteLabel: "Gift Card Message or Note",
      cardNotePlaceholder: "Write a warm note for your Bika box...",
      paymentLabel: "Payment Method",
      payments: [
        "Click · invoice link",
        "Payme · invoice link",
        "Cash or card on delivery",
      ],
      paymentReadyHint:
        "Click & Payme are ready to connect — our desk confirms payment on @bika_bakery.",
      subtotalLabel: "Priced Items Subtotal",
      includesOnRequestNote: "+ items quoted upon confirmation",
      deliveryNote: "Tashkent city delivery runs daily 11:30 – 22:30.",
      pickupNotePrefix: "Pick-Up",
      sendTelegramBtn: "Send Order to Telegram",
      copyOrderBtn: "Copy",
      copiedConfirm: "Copied",
      validationError:
        "Please enter a valid phone number (9+ digits) and delivery address.",
      customDateError: "Please choose a calendar date.",
      slotError: "Please choose an available time window.",
      orderHeader: "NEW ORDER — BIKA BAKERY",
      orderTotal: "Estimated Subtotal",
      orderFulfillment: "Method",
      orderPickupBranch: "Pick-Up Branch",
      orderAddress: "Address",
      orderRecipient: "Recipient",
      orderPhone: "Phone",
      orderWhen: "Schedule",
      orderPayment: "Payment",
      orderCardNote: "Card / Note",
      onRequestLabel: "price on request",
      inscriptionPrefix: "Note / Inscription",
      touchesPrefix: "Details",
    },
    toast: {
      addedPrefix: "Added",
      undo: "Undo",
      openBag: "View Bag",
    },
  },
};
