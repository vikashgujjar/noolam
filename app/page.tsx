import { BagDrawer } from "@/components/BagDrawer";
import { Bridal } from "@/components/Bridal";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MuseFilm } from "@/components/MuseFilm";
import { MuseReels } from "@/components/MuseReels";
import { Navbar } from "@/components/Navbar";
import { PickASilk } from "@/components/PickASilk";
import { Rack } from "@/components/Rack";
import { ScrollEffects } from "@/components/ScrollEffects";
import { SixMoods } from "@/components/SixMoods";
import { StoreProvider } from "@/components/Store";
import { Ticker } from "@/components/Ticker";
import { TryTheLook } from "@/components/TryTheLook";

export default function Home() {
  return (
    <StoreProvider>
      <a className="skip" href="#archive">
        Skip to the collection
      </a>
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <SixMoods />
        <TryTheLook />
        <PickASilk />
        <Rack />
        <MuseFilm />
        <MuseReels />
        <Bridal />
      </main>
      <Footer />
      <BagDrawer />
      <ScrollEffects />
    </StoreProvider>
  );
}
