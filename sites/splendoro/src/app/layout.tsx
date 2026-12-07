import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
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

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#120E0C",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://maison-dessert-demo.vercel.app"
  ),
  title: "SPLENDØRO — Премиальные подарочные десерты | Ташкент",
  description:
    "Авторские многослойные десерты в коллекционных металлических баночках из европейских ингредиентов. Предзаказ на Новый год и корпоративные подарки в Ташкенте.",
  keywords: [
    "Splendoro",
    "SPLENDØRO",
    "десерты Ташкент",
    "подарочные десерты",
    "Oro Cakes",
    "L'Artisan",
    "luxury desserts Tashkent",
    "новогодние подарки Ташкент",
  ],
  openGraph: {
    title: "SPLENDØRO — Премиальные подарочные десерты | Ташкент",
    description:
      "Десерт, который открывают как ювелирный подарок. Баночки Grand (1 000 000 UZS) и Petite (500 000 UZS), предзаказ 10:00–22:00.",
    type: "website",
    locale: "ru_RU",
    alternateLocale: ["uz_UZ", "en_US"],
    siteName: "SPLENDØRO",
  },
  twitter: {
    card: "summary_large_image",
    title: "SPLENDØRO — Премиальные подарочные десерты | Ташкент",
    description:
      "Авторские мягкие десерты в коллекционных металлических баночках. Ташкент, предзаказ @splendoro_uz.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${manrope.variable} ${pinyon.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F5EFE4] text-[#1C1917] font-sans">
        <LanguageProvider>
          <CartProvider>{children}</CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
