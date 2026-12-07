"use client";

import React, { useCallback, useState } from "react";
import { BouquetItem, SizeKey } from "@/data/catalog";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { FloatingDockNav } from "@/components/FloatingDockNav";
import { CoolerGlassHero } from "@/components/CoolerGlassHero";
import { LookbookRunway } from "@/components/LookbookRunway";
import { GalleryArchive } from "@/components/GalleryArchive";
import { BouquetLab3D } from "@/components/BouquetLab3D";
import { StudioProtocol } from "@/components/StudioProtocol";
import { StudiosAndFooter } from "@/components/StudiosAndFooter";
import { BouquetSheet } from "@/components/BouquetSheet";
import { CartDrawer } from "@/components/CartDrawer";

export default function HomePage() {
  const [sheetState, setSheetState] = useState<{
    item: BouquetItem;
    size: SizeKey;
  } | null>(null);

  const handleInspectBouquet = useCallback((item: BouquetItem, size: SizeKey) => {
    setSheetState({ item, size });
  }, []);

  const handleCloseSheet = useCallback(() => {
    setSheetState(null);
  }, []);

  return (
    <LanguageProvider>
      <CartProvider>
        <SmoothScrollProvider>
          <FloatingDockNav />
          <main>
            <CoolerGlassHero onInspectBouquet={handleInspectBouquet} />
            <LookbookRunway onInspectBouquet={handleInspectBouquet} />
            <GalleryArchive onInspectBouquet={handleInspectBouquet} />
            <BouquetLab3D />
            <StudioProtocol />
          </main>
          <StudiosAndFooter />
          <BouquetSheet
            item={sheetState?.item ?? null}
            initialSize={sheetState?.size ?? "M"}
            onClose={handleCloseSheet}
          />
          <CartDrawer />
        </SmoothScrollProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
