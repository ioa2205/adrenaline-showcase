"use client";

import React, { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { EditionItem, SizeKey } from "@/data/catalog";
import { Masthead } from "@/components/Masthead";
import { Cover } from "@/components/Cover";
import { Contents } from "@/components/Contents";
import { CoverStories } from "@/components/CoverStories";
import { TheEdit } from "@/components/TheEdit";
import { GiftGuide } from "@/components/GiftGuide";
import { Backstage } from "@/components/Backstage";
import { SocietyPages } from "@/components/SocietyPages";
import { Colophon } from "@/components/Colophon";
import { EditionSheet } from "@/components/EditionSheet";
import { CartDrawer } from "@/components/CartDrawer";

export default function HomePage() {
  const [inspect, setInspect] = useState<{ edition: EditionItem; size: SizeKey } | null>(null);
  const onInspect = useCallback((edition: EditionItem, size: SizeKey) => setInspect({ edition, size }), []);
  const onClose = useCallback(() => setInspect(null), []);

  return (
    <LanguageProvider>
      <CartProvider>
        <SmoothScrollProvider>
          <MotionConfig reducedMotion="user">
            <Masthead />
            <main className="relative">
              <Cover onInspect={onInspect} />
              <Contents />
              <CoverStories onInspect={onInspect} />
              <TheEdit onInspect={onInspect} />
              <GiftGuide onInspect={onInspect} />
              <Backstage />
              <SocietyPages />
            </main>
            <Colophon />
            <EditionSheet edition={inspect?.edition ?? null} initialSize={inspect?.size ?? "M"} onClose={onClose} />
            <CartDrawer />
          </MotionConfig>
        </SmoothScrollProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
