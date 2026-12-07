import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { OpeningCurtain } from "@/components/OpeningCurtain";
import { BoutiqueCursor } from "@/components/BoutiqueCursor";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Collection } from "@/components/Collection";
import { TrioComposer } from "@/components/TrioComposer";
import { UnboxingRitual } from "@/components/UnboxingRitual";
import { MaisonStory } from "@/components/MaisonStory";
import { CorporateGifting } from "@/components/CorporateGifting";
import { LogisticsAndFaq } from "@/components/LogisticsAndFaq";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#F5EFE4] text-[#1C1917]">
        <OpeningCurtain />
        <BoutiqueCursor />
        <Navbar />
        <main className="relative z-0">
          <Hero />
          <Collection />
          <TrioComposer />
          <UnboxingRitual />
          <MaisonStory />
          <CorporateGifting />
          <LogisticsAndFaq />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </SmoothScrollProvider>
  );
}
