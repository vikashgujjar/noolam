import type { Metadata } from "next";
import { CategoryArches, CategoryHero, CategoryStory } from "@/components/CategoryLanding";
import { Suspense } from "react";
import { ShopView, ShopViewFromUrl } from "@/components/ShopView";
import { products } from "@/lib/catalog";
import { CONTENT } from "@/lib/categoryContent";

export const metadata: Metadata = {
  title: "Shop all silks",
  description: "Every NOOLAM piece in one place: Kanjivaram silk sarees, bridal silks, half sarees, blouses and temple jewellery.",
};

export default function ShopPage() {
  return (
    <div className="page">
      <CategoryHero name="All" content={CONTENT.all} count={products.length} from={Math.min(...products.map((p) => p.price))} crumbs={[{ label: "Shop" }]} />
      <CategoryArches />
      <Suspense fallback={<ShopView products={products} feature={CONTENT.all.feature} />}>
        <ShopViewFromUrl products={products} feature={CONTENT.all.feature} />
      </Suspense>
      <CategoryStory content={CONTENT.all} />
    </div>
  );
}
