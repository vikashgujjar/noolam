import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryArches, CategoryHero, CategoryStory } from "@/components/CategoryLanding";
import { Suspense } from "react";
import { ShopView, ShopViewFromUrl } from "@/components/ShopView";
import { categories, categoryBySlug, inCategory } from "@/lib/catalog";
import { CONTENT } from "@/lib/categoryContent";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const category = categoryBySlug((await params).category);
  if (!category) return {};
  return { title: category.name, description: `${category.blurb} ${CONTENT[category.slug].story}`, openGraph: { images: [CONTENT[category.slug].hero] } };
}

export default async function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  const category = categoryBySlug((await params).category);
  if (!category) notFound();
  const content = CONTENT[category.slug];
  const list = inCategory(category.slug);
  return (
    <div className="page">
      <CategoryHero name={category.name} content={content} count={list.length} from={Math.min(...list.map((p) => p.price))} crumbs={[{ label: "Shop", href: "/shop" }, { label: category.name }]} />
      <CategoryArches current={category.slug} />
      {/* The static page carries the full grid; the browser then applies any filters in the address. */}
      <Suspense fallback={<ShopView products={list} current={category.slug} feature={content.feature} />}>
        <ShopViewFromUrl products={list} current={category.slug} feature={content.feature} />
      </Suspense>
      <CategoryStory content={content} current={category.slug} />
    </div>
  );
}
