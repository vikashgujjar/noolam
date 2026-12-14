import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/catalog";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/about", "/contact", "/faq", "/shipping-returns", "/size-guide", "/care-guide", "/track-order", "/terms", "/privacy-policy"];
  return [
    ...pages.map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly" as const, priority: p ? 0.6 : 1 })),
    ...categories.map((c) => ({ url: `${BASE}/shop/${c.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: `${BASE}/product/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
