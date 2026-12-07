export interface StudioInfo {
  phonePrimaryRaw: string;
  phonePrimaryDisplay: string;
  telegramHandle: string;
  telegramUrl: string;
  channelHandle: string;
  channelUrl: string;
  hours: string;
  mapQueryUrl: string;
}

export const BRAND = {
  code: "SF",
  name: "SAMO FLOWERS",
  displayName: "Samo Flowers",
  since: "2021",
  city: "Tashkent",
  country: "Uzbekistan",
  rating: "5.0",
  dailyHours: "09:00 – 01:00",
  instagramHandle: "@samoflowersuz",
  instagramUrl: "https://www.instagram.com/samoflowersuz/",
  telegramMainHandle: "@samoflowers",
  telegramMainUrl: "https://t.me/samoflowers",
  telegramChannelHandle: "@samoflowersuz",
  telegramChannelUrl: "https://t.me/samoflowersuz",
  defaultTelegramOrderHandle: "samoflowers",
  taplinkUrl: "https://taplink.cc/samoflowersuz",
  jewelryCollabHandle: "@raysilver1",
  jewelryCollabUrl: "https://t.me/raysilver1",
  studio: {
    phonePrimaryRaw: "+998999200777",
    phonePrimaryDisplay: "+998 99 920 07 77",
    telegramHandle: "@samoflowers",
    telegramUrl: "https://t.me/samoflowers",
    channelHandle: "@samoflowersuz",
    channelUrl: "https://t.me/samoflowersuz",
    hours: "09:00 – 01:00",
    mapQueryUrl: "https://yandex.uz/maps/org/samo_flowers/30880769806/",
  } satisfies StudioInfo,
};
