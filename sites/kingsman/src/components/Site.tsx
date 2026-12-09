"use client";

import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/chrome/Nav";
import { Runtime } from "@/components/chrome/Runtime";
import { Announcer, EditionWipe, FlyLayer } from "@/components/chrome/Overlays";
import { Level } from "@/components/sections/Level";
import { ClassicIndex } from "@/components/sections/ClassicIndex";
import { Figure } from "@/components/sections/Figure";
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
      <Page />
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
          <Level />
          <ClassicIndex />
          <Figure />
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
    </>
  );
}
