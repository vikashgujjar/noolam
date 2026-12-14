import { bridals, looks, rackItems, silks, sizes } from "./data";
import type { Item } from "./data";

/* One catalogue for the whole store, built from the pieces the home page already shows. */

export type CategorySlug = "silk-sarees" | "bridal" | "half-sarees" | "checked-sarees" | "zari-brocade" | "blouses" | "jewellery";

export type Category = { slug: CategorySlug; name: string; blurb: string; img: string };

export const categories: Category[] = [
  { slug: "silk-sarees", name: "Silk Sarees", blurb: "Kanjivaram, tussar and shot silks, bordered in real zari.", img: "/images/mood2.webp" },
  { slug: "bridal", name: "Bridal", blurb: "Heirloom silks for the muhurtham and every vow after.", img: "/images/mood6.webp" },
  { slug: "half-sarees", name: "Half Sarees", blurb: "Pavadai sets for first festivals and coming-of-age days.", img: "/images/rack-half-rose.webp" },
  { slug: "checked-sarees", name: "Checked Sarees", blurb: "Kattam checks, palum stripes and windowpanes for every day.", img: "/images/rack-check-madras.webp" },
  { slug: "zari-brocade", name: "Zari & Brocade", blurb: "Heavy brocades woven with silver-core gilded zari.", img: "/images/mood5.webp" },
  { slug: "blouses", name: "Blouses", blurb: "Raw silk and pattu blouses, ready to stitch to your size.", img: "/images/rack-blouse-rani.webp" },
  { slug: "jewellery", name: "Temple Jewellery", blurb: "Chokers, jhumkas, ottiyanams and bangles to finish the look.", img: "/images/piece-ivory-choker.webp" },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export type Product = Item & {
  slug: string;
  category: CategorySlug;
  /** Every category it can be browsed under, its main one first. */
  categories: CategorySlug[];
  /** Price before the discount, when there is one. */
  mrp?: number;
  images: string[];
  /** Studio cut-outs sit on ivory; photographs fill their frame. */
  cutout: boolean;
  colour: string;
  fabric: string;
  note: string;
  /** Sizes for the stitched blouse; `sizeRequired` means one must be picked before it goes in the bag. */
  sizes?: number[];
  sizeRequired?: boolean;
  /** The styled look it belongs to, if any. */
  look?: string;
  badge?: string;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const COLOURS: [RegExp, string][] = [
  [/ivory|jasmine|white/i, "Ivory"],
  [/gold|thanga|turmeric|manjal|marigold|saffron|copper|topaz|amber/i, "Gold"],
  [/rani|rose|pink|magenta|sindoor|coral/i, "Pink"],
  [/maroon|wine|arakku|vermilion|ruby|red|kovil/i, "Red"],
  [/green|emerald|forest|olive|sage|leaf|garden|pachai|vine/i, "Green"],
  [/blue|indigo|sapphire|royal|teal|peacock|midnight/i, "Blue"],
  [/purple|violet|amethyst|plum/i, "Purple"],
];
const colourOf = (name: string) => COLOURS.find(([re]) => re.test(name))?.[1] ?? "Multi";

export const colourSwatch: Record<string, string> = {
  Ivory: "#efe6d2",
  Gold: "#d3a042",
  Pink: "#d63a72",
  Red: "#9e1b2b",
  Green: "#1f7a46",
  Blue: "#264f9e",
  Purple: "#6c3aa0",
  Multi: "conic-gradient(#d3a042, #9e1b2b, #264f9e, #1f7a46, #d3a042)",
};

const roundTo100 = (n: number) => Math.round(n / 100) * 100;

const RACK_TAG: Record<string, CategorySlug> = {
  "Silk Sarees": "silk-sarees",
  "Half Sarees": "half-sarees",
  Blouses: "blouses",
  "Checked Sarees": "checked-sarees",
  "Zari & Brocade": "zari-brocade",
};
const RACK_FABRIC: Record<CategorySlug, string> = {
  "silk-sarees": "Pure Kanjivaram silk with zari border",
  "half-sarees": "Silk pavadai, davani and blouse piece",
  "checked-sarees": "Silk-cotton with woven checks",
  "zari-brocade": "Silk brocade in silver-core gilded zari",
  blouses: "Raw silk blouse fabric, 1 m",
  bridal: "",
  jewellery: "",
};

const rack: Product[] = rackItems.map((r) => {
  const cats = r.tags.map((t) => RACK_TAG[t]).sort((a) => (a === "zari-brocade" ? -1 : 0));
  const category = cats[0];
  return {
    id: r.id,
    name: r.name,
    price: r.price,
    img: r.img,
    slug: slugify(r.name.replace(/^Noolam /, "")),
    category,
    categories: cats,
    images: [r.img, r.back],
    cutout: true,
    colour: colourOf(r.name),
    fabric: RACK_FABRIC[category],
    note: category === "blouses" ? "Ready to stitch to your size" : "Front and back on the rail",
    sizes,
    sizeRequired: true,
  };
});

const LOOK_TITLES: Record<string, string> = Object.fromEntries(silks.map((s) => [s.id.replace("silk-", ""), s.name]));

const signature: Product[] = silks.map((s) => {
  const key = s.id.replace("silk-", "");
  const look = looks.find((l) => l.id === key);
  const piece = look?.pieces.find((p) => p.kind === "Saree");
  return {
    id: s.id,
    name: s.name,
    price: s.price,
    img: s.img,
    slug: slugify(s.name),
    category: "silk-sarees",
    categories: ["silk-sarees"],
    images: [s.img, `/images/piece-${key}-saree.webp`],
    cutout: true,
    colour: colourOf(piece?.name ?? s.name),
    fabric: /tussar/i.test(piece?.name ?? "") ? "Tussar silk" : /tissue/i.test(piece?.name ?? "") ? "Tissue silk" : "Kanjivaram silk",
    note: piece?.name ?? "Signature silk",
    look: key,
    badge: "Signature",
  };
});

const bridal: Product[] = bridals.map((b) => ({
  id: b.id,
  name: b.name,
  price: b.price,
  img: b.img,
  slug: slugify(b.name),
  category: "bridal",
  categories: ["bridal", "silk-sarees"],
  mrp: b.off ? roundTo100(b.price / (1 - b.off / 100)) : undefined,
  images: [b.img],
  cutout: false,
  colour: colourOf(`${b.name} ${b.note}`),
  fabric: b.note.split(" · ")[0],
  note: b.note,
  badge: b.off ? `${b.off}% off` : "Bridal",
}));

const pieces: Product[] = looks.flatMap((l) =>
  l.pieces
    .filter((p) => p.kind !== "Saree")
    .map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      img: p.img,
      slug: slugify(p.name),
      category: (p.kind === "Blouse" ? "blouses" : "jewellery") as CategorySlug,
      categories: [(p.kind === "Blouse" ? "blouses" : "jewellery") as CategorySlug],
      images: [p.img],
      cutout: true,
      colour: colourOf(p.name),
      fabric: p.kind === "Blouse" ? "Silk blouse, ready to stitch" : `Gold-plated ${p.kind.toLowerCase()}`,
      note: `${p.kind} · from the ${LOOK_TITLES[l.id] ?? l.name} look`,
      sizes: p.kind === "Blouse" ? sizes : undefined,
      look: l.id,
    })),
);

/** Featured order: signatures and bridal first, then the rail, then finishing pieces. */
export const products: Product[] = [...signature, ...bridal, ...rack, ...pieces];

// Slugs must be unique for the product routes.
{
  const seen = new Set<string>();
  for (const p of products) {
    if (seen.has(p.slug)) p.slug = `${p.slug}-${p.id.split("-").pop()}`;
    seen.add(p.slug);
  }
}

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

/**
 * Finds the product behind a bag or wishlist id: sized rack lines end in "-38",
 * and a saree bought from Try the Look is the same piece as its signature silk.
 */
export function productForId(id: string): Product | undefined {
  const exact = products.find((p) => p.id === id);
  if (exact) return exact;
  const unsized = id.replace(/-\d{2}$/, "");
  const sized = products.find((p) => p.id === unsized);
  if (sized) return sized;
  const lookSaree = id.match(/^look-(\w+)-saree$/);
  if (lookSaree) return products.find((p) => p.id === `silk-${lookSaree[1]}`);
  return undefined;
}

export const productHref = (p: Product) => `/product/${p.slug}`;

/** Link for anything that can sit in the bag; full looks go back to the Try the Look stage. */
export const hrefForId = (id: string) => {
  const p = productForId(id);
  return p ? productHref(p) : id.startsWith("bundle-") ? "/#look" : "/shop";
};

export const inCategory = (slug: CategorySlug) => products.filter((p) => p.categories.includes(slug));

export const lookPieces = (look: string) => products.filter((p) => p.look === look && p.id !== `silk-${look}`);

export function related(p: Product, n = 4) {
  const same = products.filter((q) => q.id !== p.id && q.category === p.category);
  // Start from the product's own position so neighbours differ from page to page.
  const at = Math.max(0, products.indexOf(p));
  return [...same.filter((q) => products.indexOf(q) > at), ...same.filter((q) => products.indexOf(q) < at)].slice(0, n);
}

export function search(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products.filter((p) => {
    const hay = `${p.name} ${p.note} ${p.fabric} ${p.colour} ${p.categories.map((c) => categoryBySlug(c)?.name).join(" ")}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

export const discount = (p: Product) => (p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0);

/* Store-wide rules shared by the bag, cart and checkout. */
export const FREE_SHIPPING_FROM = 5000;
export const SHIPPING = { standard: { label: "Standard", days: "4–7 working days", fee: 150 }, express: { label: "Express", days: "2–3 working days", fee: 450 } };
export const COUPONS: Record<string, { label: string; rate: number }> = { WELCOME10: { label: "10% off your first order", rate: 0.1 } };

/* Order progress for the demo: it moves along with the days since the order was placed. */
export const ORDER_STEPS = ["Order placed", "Packed at the loom house", "Shipped", "Out for delivery", "Delivered"] as const;

export function orderProgress(date: string, delivery: keyof typeof SHIPPING, now = Date.now()) {
  const days = (now - new Date(date).getTime()) / 86_400_000;
  const span = delivery === "express" ? [0.5, 1, 2, 3] : [1, 2, 5, 7];
  const step = span.filter((d) => days >= d).length;
  const eta = new Date(new Date(date).getTime() + span[3] * 86_400_000);
  return { step, eta };
}

export const PAYMENT_LABELS: Record<string, string> = { upi: "UPI", card: "Card", netbanking: "Net banking", cod: "Cash on delivery" };
