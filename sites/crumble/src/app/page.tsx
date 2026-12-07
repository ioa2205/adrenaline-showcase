import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { FlavourMarquee } from "@/components/FlavourMarquee";
import { FlavourIndex } from "@/components/FlavourIndex";
import { BoxBuilder } from "@/components/BoxBuilder";
import { TiramisuSection } from "@/components/TiramisuSection";
import { ArtDesserts } from "@/components/ArtDesserts";
import { Occasions } from "@/components/Occasions";
import { HowToOrder } from "@/components/HowToOrder";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { Toast } from "@/components/Toast";

export default function Home() {
  return (
    <Providers>
      <Nav />
      <main id="main">
        <Hero />
        <FlavourMarquee />
        <FlavourIndex />
        <BoxBuilder />
        <TiramisuSection />
        <ArtDesserts />
        <Occasions />
        <HowToOrder />
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
    </Providers>
  );
}
