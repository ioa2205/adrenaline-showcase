import type { Metadata, Viewport } from "next";
import { Fira_Sans, Fira_Sans_Extra_Condensed, Noto_Serif_Display } from "next/font/google";
import type { Lang } from "@/data/brand";
import { META, langPath } from "@/data/meta";
import { LANGS } from "@/data/translations";
import "../globals.css";

// Didone for the Classic edition: variable weight and width, so display sizes can go hairline and narrow.
const didone = Noto_Serif_Display({ subsets: ["latin", "cyrillic"], axes: ["wdth"], variable: "--font-didone", display: "swap" });
const didoneItalic = Noto_Serif_Display({ subsets: ["latin", "latin-ext", "cyrillic"], style: "italic", weight: "300", variable: "--font-didone-i", display: "swap", preload: false });
const firaXc = Fira_Sans_Extra_Condensed({
  weight: "900",
  style: "italic",
  subsets: ["latin", "cyrillic"],
  variable: "--font-fira-xc",
  // block, not swap: the hero word is right-aligned, so a wider fallback would jump on swap (CLS). Tiny and preloaded.
  display: "block",
});
const fira = Fira_Sans({ weight: ["400", "500"], subsets: ["latin", "cyrillic"], variable: "--font-fira", display: "swap" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const asLang = (v: string): Lang => (LANGS.includes(v as Lang) ? (v as Lang) : "ru");

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const m = META[lang];
  return {
    metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: langPath(lang),
      languages: { ru: "/", uz: "/uz", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      locale: m.locale,
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => META[l].locale),
      siteName: "KINGSMAN",
      title: m.ogTitle,
      description: m.ogDescription,
      url: langPath(lang),
    },
    twitter: { card: "summary_large_image", title: m.ogTitle, description: m.ogDescription },
  };
}

export const viewport: Viewport = {
  themeColor: "#e0e4e7",
  colorScheme: "light",
};

// Layout width without the scrollbar, before first paint: the grid math (--col) needs it.
const VW = `(function(){var d=document.documentElement;function s(){d.style.setProperty('--vw',d.clientWidth+'px')}s();addEventListener('resize',s)})()`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = asLang((await params).lang);
  return (
    // --vw is written onto <html> by the inline script before hydration
    <html lang={lang} suppressHydrationWarning className={`${didone.variable} ${didoneItalic.variable} ${firaXc.variable} ${fira.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: VW }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
