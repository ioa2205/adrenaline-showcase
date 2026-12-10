"use client";

import { MotionConfig } from "framer-motion";
import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/chrome/Nav";
import { Runtime } from "@/components/chrome/Runtime";
import { Cursor } from "@/components/chrome/Cursor";
import { Announcer, EditionWipe, FlyLayer } from "@/components/chrome/Overlays";
import { Classic } from "@/components/sections/Classic";
import { Rail } from "@/components/sections/Rail";
import { Shoes } from "@/components/sections/Shoes";
import { Cut } from "@/components/sections/Cut";
import { Sport } from "@/components/sections/Sport";
import { Stores } from "@/components/sections/Stores";
import { Footer } from "@/components/sections/Footer";
import { ProductSheet } from "@/components/shop/ProductSheet";
import { BagDrawer } from "@/components/shop/BagDrawer";
import type { Lang } from "@/data/brand";
import { LangProvider, useLang } from "@/state/lang";
import { useUI } from "@/state/ui";

export function Site({ lang }: { lang: Lang }) {
  return (
    <LangProvider initial={lang}>
      {/* prefers-reduced-motion: Framer skips transforms; GSAP scenes check it themselves */}
      <MotionConfig reducedMotion="user">
        <Page />
      </MotionConfig>
    </LangProvider>
  );
}

function Page() {
  const { t } = useLang();
  const { menu, bag, sheet } = useUI();
  const covered = menu || bag || sheet != null;
  return (
    <>
      <a href="#main" className="skip-link t-micro">
        {t.nav.skip}
      </a>
      <Runtime />
      <Nav />
      <div inert={covered || undefined}>
        <main id="main" tabIndex={-1}>
          <Hero />
          <Classic />
          <Rail />
          <Shoes />
          <Cut />
          <Sport />
          <Stores />
        </main>
        <Footer />
      </div>
      <ProductSheet />
      <BagDrawer />
      <EditionWipe />
      <FlyLayer />
      <Announcer />
      <Cursor />
    </>
  );
}
