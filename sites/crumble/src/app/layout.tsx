import type { Metadata, Viewport } from "next";
import { Geologica, Marck_Script, Unbounded } from "next/font/google";
import { BRAND } from "@/data/brand";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

const geologica = Geologica({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-geologica",
  display: "swap",
});

const marck = Marck_Script({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-marck",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#8E1421",
  width: "device-width",
  initialScale: 1,
};

const description =
  "Crumble — авторские кукисы, тирамису и арт-десерты в Ташкенте. Соберите бокс из 3 или 6 кукисов и отправьте заказ в Telegram. Доставка по Ташкенту.";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: "Crumble — кукисы, тирамису и арт-десерты · Ташкент",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Crumble — не то, чем кажется",
    description,
    locale: "ru_RU",
    alternateLocale: ["uz_UZ", "en_US"],
    type: "website",
    siteName: "Crumble Pastry",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crumble — не то, чем кажется",
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: BRAND.fullName,
  url: BRAND.siteUrl,
  areaServed: { "@type": "City", name: "Tashkent" },
  sameAs: [BRAND.instagramUrl, BRAND.telegramChannelUrl],
  servesCuisine: "Desserts",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${unbounded.variable} ${geologica.variable} ${marck.variable}`}>
      <body className="bg-paper font-sans text-espresso antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
