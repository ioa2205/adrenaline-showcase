"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/context/LanguageContext";
import { CartProvider } from "@/context/CartContext";
import { BoxProvider } from "@/context/BoxContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <SmoothScrollProvider>
          <CartProvider>
            <BoxProvider>{children}</BoxProvider>
          </CartProvider>
        </SmoothScrollProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
