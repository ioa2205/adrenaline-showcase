import type { Metadata, Viewport } from "next";
import { Noto_Serif_Display, Ysabeau_Office } from "next/font/google";
import "./globals.css";

const display = Noto_Serif_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-display-src",
  display: "swap",
});

const text = Ysabeau_Office({
  subsets: ["latin", "latin-ext", "cyrillic"],
  style: ["normal", "italic"],
  variable: "--font-text-src",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#24120E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bika-three.vercel.app"),
  title: "Bika Bakery — авторские торты и выпечка в Ташкенте",
  description:
    "Кондитерское ателье Bika Bakery: D-Cake с кремом D Cream, Наполеон, маковая бабка и леопардовый кофе по четвергам. Рецептура Диоры Усмановой. Доставка по Ташкенту 11:30–22:30.",
  openGraph: {
    title: "Bika Bakery — Authentic old school recipes",
    description:
      "D-Cake, Наполеон, маковая бабка. Восемь адресов в Ташкенте, доставка 11:30–22:30, заказ в Telegram.",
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
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Hide intro elements only when JS is running, so the page stays readable without it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rm');",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
