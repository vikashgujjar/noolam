import { Bridal } from "@/components/Bridal";
import { Hero } from "@/components/Hero";
import { MuseFilm } from "@/components/MuseFilm";
import { MuseReels } from "@/components/MuseReels";
import { PickASilk } from "@/components/PickASilk";
import { Preloader } from "@/components/Preloader";
import { Rack } from "@/components/Rack";
import { ScrollEffects } from "@/components/ScrollEffects";
import { SixMoods } from "@/components/SixMoods";
import { Ticker } from "@/components/Ticker";
import { TryTheLook } from "@/components/TryTheLook";

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <Ticker />
      <SixMoods />
      <TryTheLook />
      <PickASilk />
      <Rack />
      <MuseFilm />
      <MuseReels />
      <Bridal />
      <ScrollEffects />
    </>
  );
}
