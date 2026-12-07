import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#171314",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://atelier-flora-demo.vercel.app"),
  title: "SAMO FLOWERS — Цветочный бутик в Ташкенте",
  description:
    "Цветочный бутик Samo Flowers в Ташкенте (ул. Нурафшон, массив Богкуча, 8, м. Тинчлик). Авторские букеты из роз, гортензий и пионов. Работаем ежедневно с 09:00 до 01:00, заказы в Telegram @samoflowers.",
  openGraph: {
    title: "SAMO FLOWERS — Цветочный бутик · Ташкент",
    description:
      "Авторские букеты, корзины, свадебная флористика и индивидуальная сборка. Доставка по Ташкенту с 09:00 до 01:00.",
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
    <html lang="ru" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-[#FAF7F2] font-sans text-[#171314] antialiased">
        {children}
      </body>
    </html>
  );
}
