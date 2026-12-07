import type { Metadata, Viewport } from "next";
import { Playfair, Ysabeau_Office } from "next/font/google";
import "./globals.css";

const playfair = Playfair({
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  axes: ["opsz", "wdth"],
  variable: "--font-playfair",
  display: "swap",
});

const ysabeau = Ysabeau_Office({
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  variable: "--font-ysabeau",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6F1EA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://magflowers.vercel.app"),
  title: "M·A·G Flowers — журнал цветов · Выпуск №12, декабрь",
  description:
    "M·A·G Flowers, Ташкент, ул. Шота Руставели, 49. Декабрьский выпуск: зимние пионы, новогодние композиции S/M/L, корзины с орхидеями и 101 алая роза с прозрачными ценами. Ежедневно 09:00–00:00, заказ в Telegram @magflowerstashkent1.",
  openGraph: {
    title: "M·A·G Flowers — журнал цветов · Выпуск №12",
    description:
      "Язык цветов для тех, кто выбирает особенное. Цены как в модной съёмке — под каждым букетом. Ташкент, 09:00–00:00.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${playfair.variable} ${ysabeau.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
