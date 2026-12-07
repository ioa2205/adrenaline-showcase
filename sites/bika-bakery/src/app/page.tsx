"use client";

import React, { useCallback, useState } from "react";
import { MenuItem } from "@/data/catalog";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { AtelierNav } from "@/components/AtelierNav";
import { AtelierHero } from "@/components/AtelierHero";
import { VitrineShowcase } from "@/components/VitrineShowcase";
import { MenuCatalog } from "@/components/MenuCatalog";
import { CakeAtelier3D } from "@/components/CakeAtelier3D";
import { StoryAndCatering } from "@/components/StoryAndCatering";
import { LocationsAndFooter } from "@/components/LocationsAndFooter";
import { PastrySheet } from "@/components/PastrySheet";
import { CartDrawer } from "@/components/CartDrawer";

export default function HomePage() {
  const [sheetState, setSheetState] = useState<{
    item: MenuItem;
    variantKey: string;
  } | null>(null);

  const handleInspectItem = useCallback(
    (item: MenuItem, variantKey: string) => {
      setSheetState({ item, variantKey });
    },
    []
  );

  const handleCloseSheet = useCallback(() => {
    setSheetState(null);
  }, []);

  return (
    <LanguageProvider>
      <CartProvider>
        <SmoothScrollProvider>
          <AtelierNav />
          <main className="w-full overflow-x-clip">
            <AtelierHero />
            <VitrineShowcase onInspectItem={handleInspectItem} />
            <MenuCatalog onInspectItem={handleInspectItem} />
            <CakeAtelier3D />
            <StoryAndCatering />
          </main>
          <LocationsAndFooter />
          <PastrySheet
            item={sheetState?.item ?? null}
            initialVariantKey={sheetState?.variantKey ?? "slice"}
            onClose={handleCloseSheet}
          />
          <CartDrawer />
        </SmoothScrollProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
