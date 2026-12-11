import { Language } from "@/context/LanguageContext";

export interface SiteCopy {
  nav: {
    collection: string;
    vitrine: string;
    thursday: string;
    celebrations: string;
    addresses: string;
    menu: string;
    close: string;
    bag: string;
    language: string;
    home: string;
  };
  hero: {
    srTitle: string;
    tagline: string;
    lead: string;
    facts: [string, string];
    cta: string;
    secondary: string;
    photoCaption: string;
  };
  manifesto: {
    text: string;
    credit: string;
  };
  collection: {
    title: string;
    look: string;
    add: string;
    details: string;
    of: string;
  };
  thursday: {
    title: string;
    text: string;
    today: string;
    tomorrow: string;
    countdown: (n: number) => string;
    cta: string;
  };
  vitrine: {
    title: string;
    lead: string;
    open: string;
    add: string;
    added: string;
    priceNote: string;
  };
  celebrations: {
    title: string;
    lead: string;
    wholeFrom: string;
    formTitle: string;
    eventLabel: string;
    eventTypes: string[];
    guestsLabel: string;
    dateLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submit: string;
    call: string;
    copy: string;
    copied: string;
    validation: string;
    telegramHeader: string;
  };
  addresses: {
    title: string;
    dubai: string;
    delivery: string;
    all: string;
    openOnly: string;
    openUntil: string;
    closedOpensAt: string;
    map: string;
    mapPending: string;
    empty: string;
  };
  finale: {
    line: string;
    order: string;
    call: string;
    instagram: string;
    deliveryHours: string;
    rights: string;
    note: string;
  };
}

function ruDays(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "день";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "дня";
  return "дней";
}

export const COPY: Record<Language, SiteCopy> = {
  ru: {
    nav: {
      collection: "Коллекция",
      vitrine: "Витрина",
      thursday: "Леопардовый четверг",
      celebrations: "Торты на заказ",
      addresses: "Адреса",
      menu: "Меню",
      close: "Закрыть",
      bag: "Корзина",
      language: "Язык",
      home: "Bika Bakery, на главную",
    },
    hero: {
      srTitle: "Bika Bakery, кондитерское ателье в Ташкенте",
      tagline: "Authentic old school recipes",
      lead: "Домашние торты по авторской рецептуре Диоры Усмановой.",
      facts: ["Восемь адресов в Ташкенте", "Доставка с 11:30 до 22:30"],
      cta: "Выбрать торт",
      secondary: "Заказать в Telegram",
      photoCaption: "D-Cake с кремом D\u00a0Cream",
    },
    manifesto: {
      text: "Мы не придумываем новые десерты. Мы печём те, что пекли дома, и доводим их до уровня ателье.",
      credit: "Рецептура Диоры Усмановой, автора книги «Домашняя выпечка» (ЭКСМО).",
    },
    collection: {
      title: "Коллекция",
      look: "N°",
      add: "В корзину",
      details: "О торте",
      of: "из",
    },
    thursday: {
      title: "Leopard is the new black",
      text: "Каждый четверг во всех точках Bika: кофе, корица и пенка, расписанная леопардом.",
      today: "Сегодня четверг. Леопард уже в чашках.",
      tomorrow: "Завтра четверг.",
      countdown: (n) => `До четверга ${n} ${ruDays(n)}.`,
      cta: "Где выпить",
    },
    vitrine: {
      title: "Витрина",
      lead: "Торты целиком и по кусочку, выпечка к кофе, бар и лёгкий бранч.",
      open: "Подробнее",
      add: "Добавить",
      added: "В корзине",
      priceNote: "Цену позиций «по запросу» подтверждает менеджер в Telegram.",
    },
    celebrations: {
      title: "Торт к вашему столу",
      lead: "Целые торты печём к нужной дате, от D-Cake до Наполеона. Для открытий, дней рождения и семейных ужинов собираем сладкие столы в фирменных коробках.",
      wholeFrom: "Целый D-Cake",
      formTitle: "Расскажите о празднике",
      eventLabel: "Повод",
      eventTypes: ["День рождения", "Открытие", "Корпоратив", "Семейный ужин"],
      guestsLabel: "Гостей",
      dateLabel: "Дата",
      nameLabel: "Имя",
      namePlaceholder: "Как к вам обращаться",
      phoneLabel: "Телефон",
      phonePlaceholder: "+998 __ ___ __ __",
      notesLabel: "Пожелания",
      notesPlaceholder: "Какие торты, надпись, цвета",
      submit: "Отправить в Telegram",
      call: "Позвонить",
      copy: "Скопировать текст",
      copied: "Скопировано",
      validation: "Укажите телефон, минимум 9 цифр.",
      telegramHeader: "Заявка на праздник — Bika Bakery",
    },
    addresses: {
      title: "Восемь адресов в Ташкенте",
      dubai: "И один в Дубае",
      delivery: "Доставка по Ташкенту каждый день с 11:30 до 22:30.",
      all: "Все",
      openOnly: "Открыто сейчас",
      openUntil: "Открыто до",
      closedOpensAt: "Закрыто, откроется в",
      map: "Карта",
      mapPending: "Точку пришлём в чате",
      empty: "Сейчас все точки закрыты. Предзаказ в Telegram принимаем круглосуточно.",
    },
    finale: {
      line: "Закажите к столу",
      order: "Заказать в Telegram",
      call: "Позвонить",
      instagram: "Instagram",
      deliveryHours: "Доставка 11:30–22:30",
      rights: "© 2026 Bika Bakery, Ташкент",
      note: "Концепт сайта. Цены и адреса сверяйте с менеджером.",
    },
  },
  uz: {
    nav: {
      collection: "Kolleksiya",
      vitrine: "Vitrina",
      thursday: "Leopard payshanba",
      celebrations: "Buyurtma tortlar",
      addresses: "Manzillar",
      menu: "Menyu",
      close: "Yopish",
      bag: "Savat",
      language: "Til",
      home: "Bika Bakery, bosh sahifa",
    },
    hero: {
      srTitle: "Bika Bakery, Toshkentdagi qandolat atelyesi",
      tagline: "Authentic old school recipes",
      lead: "Diora Usmonovaning mualliflik retseptlari bo‘yicha uy tortlari.",
      facts: ["Toshkentda sakkizta manzil", "Yetkazib berish 11:30 dan 22:30 gacha"],
      cta: "Tort tanlash",
      secondary: "Telegramda buyurtma",
      photoCaption: "D\u00a0Cream kremli D-Cake",
    },
    manifesto: {
      text: "Biz yangi desert o‘ylab topmaymiz. Uyda pishirilganlarini pishiramiz va ularni atelye darajasiga yetkazamiz.",
      credit: "Retseptura muallifi — «Домашняя выпечка» (ЭКСМО) kitobi muallifi Diora Usmonova.",
    },
    collection: {
      title: "Kolleksiya",
      look: "N°",
      add: "Savatga",
      details: "Tort haqida",
      of: "/",
    },
    thursday: {
      title: "Leopard is the new black",
      text: "Har payshanba barcha Bika nuqtalarida: qahva, dolchin va leopard naqshli ko‘pik.",
      today: "Bugun payshanba. Leopard allaqachon chashkalarda.",
      tomorrow: "Ertaga payshanba.",
      countdown: (n) => `Payshanbagacha ${n} kun.`,
      cta: "Qayerda ichish mumkin",
    },
    vitrine: {
      title: "Vitrina",
      lead: "Butun va bo‘lak tortlar, qahvaga pishiriqlar, bar va yengil branch.",
      open: "Batafsil",
      add: "Qo‘shish",
      added: "Savatda",
      priceNote: "«So‘rov bo‘yicha» narxlarni menejer Telegramda tasdiqlaydi.",
    },
    celebrations: {
      title: "Dasturxoningiz uchun tort",
      lead: "Butun tortlarni kerakli sanaga pishiramiz, D-Cake’dan Napoleongacha. Ochilishlar, tug‘ilgan kunlar va oilaviy kechalar uchun firmaviy qutilarda shirin stollar tayyorlaymiz.",
      wholeFrom: "Butun D-Cake",
      formTitle: "Bayram haqida yozing",
      eventLabel: "Sabab",
      eventTypes: ["Tug‘ilgan kun", "Ochilish", "Korporativ", "Oilaviy kecha"],
      guestsLabel: "Mehmonlar",
      dateLabel: "Sana",
      nameLabel: "Ism",
      namePlaceholder: "Sizga qanday murojaat qilaylik",
      phoneLabel: "Telefon",
      phonePlaceholder: "+998 __ ___ __ __",
      notesLabel: "Istaklar",
      notesPlaceholder: "Qaysi tortlar, yozuv, ranglar",
      submit: "Telegramga yuborish",
      call: "Qo‘ng‘iroq qilish",
      copy: "Matnni nusxalash",
      copied: "Nusxalandi",
      validation: "Telefon raqamini kiriting, kamida 9 ta raqam.",
      telegramHeader: "Bayram uchun so‘rov — Bika Bakery",
    },
    addresses: {
      title: "Toshkentda sakkiz manzil",
      dubai: "Va bittasi Dubayda",
      delivery: "Toshkent bo‘ylab har kuni 11:30 dan 22:30 gacha yetkazib beramiz.",
      all: "Hammasi",
      openOnly: "Hozir ochiq",
      openUntil: "Ochiq, yopilish",
      closedOpensAt: "Yopiq, ochilish",
      map: "Xarita",
      mapPending: "Nuqtani chatda yuboramiz",
      empty: "Hozir barcha nuqtalar yopiq. Telegramda oldindan buyurtma kecha-kunduz qabul qilinadi.",
    },
    finale: {
      line: "Dasturxonga buyurtma bering",
      order: "Telegramda buyurtma",
      call: "Qo‘ng‘iroq qilish",
      instagram: "Instagram",
      deliveryHours: "Yetkazib berish 11:30–22:30",
      rights: "© 2026 Bika Bakery, Toshkent",
      note: "Sayt konsepti. Narx va manzillarni menejer bilan aniqlang.",
    },
  },
  en: {
    nav: {
      collection: "Collection",
      vitrine: "The counter",
      thursday: "Leopard Thursday",
      celebrations: "Cakes to order",
      addresses: "Addresses",
      menu: "Menu",
      close: "Close",
      bag: "Bag",
      language: "Language",
      home: "Bika Bakery, home",
    },
    hero: {
      srTitle: "Bika Bakery, a pastry atelier in Tashkent",
      tagline: "Authentic old school recipes",
      lead: "Home-style cakes from Diora Usmanova’s own recipes.",
      facts: ["Eight places in Tashkent", "Delivery from 11:30 to 22:30"],
      cta: "Choose a cake",
      secondary: "Order on Telegram",
      photoCaption: "D-Cake with D\u00a0Cream",
    },
    manifesto: {
      text: "We don’t invent new desserts. We bake the ones we grew up with, and finish them to atelier standard.",
      credit: "Recipes by Diora Usmanova, author of the cookbook «Домашняя выпечка» (Home Baking, Eksmo).",
    },
    collection: {
      title: "Collection",
      look: "N°",
      add: "Add to bag",
      details: "About",
      of: "of",
    },
    thursday: {
      title: "Leopard is the new black",
      text: "Every Thursday at every Bika: coffee, cinnamon and milk foam painted like a leopard.",
      today: "It’s Thursday. The leopard is already in the cups.",
      tomorrow: "Thursday is tomorrow.",
      countdown: (n) => `${n} days to Thursday.`,
      cta: "Where to have one",
    },
    vitrine: {
      title: "The counter",
      lead: "Whole cakes and slices, pastries for coffee, the bar and a light brunch.",
      open: "Details",
      add: "Add",
      added: "In bag",
      priceNote: "Items marked “on request” are priced by our manager on Telegram.",
    },
    celebrations: {
      title: "A cake for your table",
      lead: "We bake whole cakes for the date you need, from D-Cake to Napoleon. For openings, birthdays and family dinners we set dessert tables in Bika boxes.",
      wholeFrom: "Whole D-Cake",
      formTitle: "Tell us about the occasion",
      eventLabel: "Occasion",
      eventTypes: ["Birthday", "Opening", "Company event", "Family dinner"],
      guestsLabel: "Guests",
      dateLabel: "Date",
      nameLabel: "Name",
      namePlaceholder: "What should we call you",
      phoneLabel: "Phone",
      phonePlaceholder: "+998 __ ___ __ __",
      notesLabel: "Wishes",
      notesPlaceholder: "Which cakes, inscription, colours",
      submit: "Send on Telegram",
      call: "Call",
      copy: "Copy text",
      copied: "Copied",
      validation: "Enter a phone number, at least 9 digits.",
      telegramHeader: "Celebration request — Bika Bakery",
    },
    addresses: {
      title: "Eight places in Tashkent",
      dubai: "And one in Dubai",
      delivery: "Delivery across Tashkent every day, 11:30 to 22:30.",
      all: "All",
      openOnly: "Open now",
      openUntil: "Open until",
      closedOpensAt: "Closed, opens at",
      map: "Map",
      mapPending: "Pin sent in chat",
      empty: "Every place is closed right now. Telegram pre-orders are open around the clock.",
    },
    finale: {
      line: "Order for your table",
      order: "Order on Telegram",
      call: "Call",
      instagram: "Instagram",
      deliveryHours: "Delivery 11:30–22:30",
      rights: "© 2026 Bika Bakery, Tashkent",
      note: "Concept website. Please confirm prices and addresses with the manager.",
    },
  },
};
