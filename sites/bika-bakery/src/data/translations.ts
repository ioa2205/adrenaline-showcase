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
