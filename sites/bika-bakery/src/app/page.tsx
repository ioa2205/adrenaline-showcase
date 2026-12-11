"use client";

import React, { useCallback, useState } from "react";
import { MenuItem } from "@/data/catalog";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteNav } from "@/components/SiteNav";
import { PourHero } from "@/components/PourHero";
import { Manifesto } from "@/components/Manifesto";
import { Collection } from "@/components/Collection";
import { Thursday } from "@/components/Thursday";
import { Vitrine } from "@/components/Vitrine";
import { Celebrations } from "@/components/Celebrations";
import { Addresses } from "@/components/Addresses";
import { Finale } from "@/components/Finale";
import { PastrySheet } from "@/components/PastrySheet";
import { CartDrawer } from "@/components/CartDrawer";

export default function HomePage() {
  const [sheet, setSheet] = useState<{ item: MenuItem; variantKey: string } | null>(null);

  const inspect = useCallback((item: MenuItem, variantKey: string) => {
    setSheet({ item, variantKey });
  }, []);
  const closeSheet = useCallback(() => setSheet(null), []);

  return (
    <LanguageProvider>
      <CartProvider>
        <SmoothScrollProvider>
          <SiteNav />
          <main className="w-full overflow-x-clip">
            <PourHero />
            <Manifesto />
            <Collection onInspect={inspect} />
            <Thursday />
            <Vitrine onInspect={inspect} />
            <Celebrations />
            <Addresses />
          </main>
          <Finale />
          <PastrySheet
            item={sheet?.item ?? null}
            initialVariantKey={sheet?.variantKey ?? "slice"}
            onClose={closeSheet}
          />
          <CartDrawer />
        </SmoothScrollProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
