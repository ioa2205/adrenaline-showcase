import type { Metadata, Viewport } from "next";
import { Golos_Text, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-golos",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#231412",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bika-three.vercel.app"),
  title:
    "BIKA BAKERY — Кондитерское ателье в Ташкенте · Авторские торты и выпечка",
  description:
    "Кондитерское ателье Bika Bakery в Ташкенте. Авторская рецептура Диоры Усмановой: D-Cake, Наполеон, маковая бабка, вафельные трубочки и доставка 11:30–22:30.",
  openGraph: {
    title: "BIKA BAKERY — Кондитерское ателье · Ташкент / Дубай",
    description:
      "Authentic old school recipes: культовые торты, домашняя выпечка, четверговый леопардовый кофе и 8 локаций в Ташкенте.",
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
    <html
      lang="ru"
      className={`${playfair.variable} ${golos.variable} ${jetbrains.variable}`}
    >
      <body className="bg-[#FBF7F4] font-sans text-[#211514] antialiased">
        {children}
      </body>
    </html>
  );
}
