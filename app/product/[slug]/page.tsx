import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductFaq, RecentlyViewed, Reviews } from "@/components/ProductExtras";
import { ProductView } from "@/components/ProductView";
import { categoryBySlug, lookPieces, productBySlug, products, related } from "@/lib/catalog";
import { sku } from "@/lib/productInfo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.name}: ${p.fabric}. ${p.note}.`, openGraph: { images: [p.img] } };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const category = categoryBySlug(p.category)!;
  const look = p.look ? lookPieces(p.look) : [];
  const more = related(p);
  return (
    <div className="page">
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/shop">Shop</Link>
          </li>
          <li>
            <Link href={`/shop/${category.slug}`}>{category.name}</Link>
          </li>
          <li>
            <span aria-current="page">{p.name}</span>
          </li>
        </ol>
      </nav>
      <ProductView product={p} />

      <ul className="promise-band">
        {[
          ["Handwoven", "Two weavers, one loom, 10 to 20 days"],
          ["Real zari", "Silver-core thread, tested for purity"],
          ["Insured delivery", "Sealed, boxed and signed for"],
          ["7-day returns", "Free pickup from your door"],
        ].map(([t, d]) => (
          <li key={t}>
            <b>{t}</b>
            <span>{d}</span>
          </li>
        ))}
      </ul>

      {look.length > 0 && (
        <section style={{ marginTop: "clamp(60px, 7vw, 110px)" }}>
          <header className="page-head">
            <div>
              <p className="eyebrow">Styled head to toe</p>
              <h2 className="title" style={{ fontSize: "clamp(32px, 3vw, 52px)" }}>
                Complete the <span className="grad grad-deep">look.</span>
              </h2>
            </div>
            <p>The blouse and temple jewellery this silk was styled with.</p>
          </header>
          <ul className="products">
            {look.slice(0, 5).map((q) => (
              <li key={q.id}>
                <ProductCard product={q} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <Reviews product={p} />
      <ProductFaq product={p} />

      {more.length > 0 && (
        <section style={{ marginTop: "clamp(60px, 7vw, 110px)" }}>
          <header className="page-head">
            <div>
              <p className="eyebrow">More {category.name.toLowerCase()}</p>
              <h2 className="title" style={{ fontSize: "clamp(32px, 3vw, 52px)" }}>
                You may <span className="grad">also love</span>
              </h2>
            </div>
            <Link href={`/shop/${category.slug}`} className="link">
              View all {category.name.toLowerCase()}
            </Link>
          </header>
          <ul className="products">
            {more.map((q) => (
              <li key={q.id}>
                <ProductCard product={q} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <RecentlyViewed slug={p.slug} />

      <script
        type="application/ld+json"
        // Product facts for search engines. No ratings: the store has no published reviews.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            sku: sku(p),
            image: p.images,
            description: `${p.fabric}. ${p.note}.`,
            brand: { "@type": "Brand", name: "NOOLAM" },
            color: p.colour,
            material: p.fabric,
            offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition" },
          }).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
