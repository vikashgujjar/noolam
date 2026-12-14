import type { Product } from "./catalog";
import { categoryBySlug, FREE_SHIPPING_FROM, SHIPPING } from "./catalog";
import { rupees } from "./money";

const SAREE = new Set(["silk-sarees", "bridal", "checked-sarees", "zari-brocade"]);
export const isSaree = (p: Product) => SAREE.has(p.category);

export const sku = (p: Product) => `NL-${p.id.replace(/[^a-z0-9]+/gi, "").toUpperCase().slice(0, 12)}`;

const OCCASION: Record<string, string> = {
  bridal: "Wedding, muhurtham, reception",
  "silk-sarees": "Festivals, weddings, temple visits",
  "zari-brocade": "Receptions, festive evenings",
  "checked-sarees": "Everyday, office, small functions",
  "half-sarees": "Coming-of-age, first festivals",
  blouses: "Pairs with any silk saree",
  jewellery: "Bridal and festive wear",
};

/** The specification table, like the "Product details" block on most silk stores. */
export function specs(p: Product): [string, string][] {
  const common: [string, string][] = [
    ["Product code", sku(p)],
    ["Colour", p.colour],
    ["Occasion", OCCASION[p.category] ?? "Festive"],
  ];
  if (p.category === "jewellery")
    return [
      ...common,
      ["Material", "Gold-plated brass, semi-precious stones"],
      ["Finish", "Antique temple gold, hand-set"],
      ["Collection", categoryBySlug(p.category)!.name],
      ["Care", "Keep dry, away from perfume; store in its pouch"],
      ["Origin", "Made in Tamil Nadu"],
    ];
  if (p.category === "blouses")
    return [
      ...common,
      ["Fabric", p.fabric],
      ["Sizes", (p.sizes ?? [32, 34, 36, 38, 40, 42, 44]).join(", ")],
      ["Fit", "Princess cut, 1.5 inch side margins for alteration"],
      ["Lining", "Cotton, colour-matched"],
      ["Care", "Dry clean only"],
      ["Origin", "Stitched in Kanchipuram"],
    ];
  if (p.category === "half-sarees")
    return [
      ...common,
      ["Fabric", p.fabric],
      ["Set includes", "Pavadai (skirt), davani (dupatta), unstitched blouse piece"],
      ["Skirt", "Free size up to 40 inch waist, with drawstring"],
      ["Davani length", "2.5 metres"],
      ["Care", "Dry clean only"],
      ["Origin", "Handwoven in Kanchipuram"],
    ];
  return [
    ...common,
    ["Fabric", p.fabric],
    ["Weave", "Handloom, korvai (body and border interlocked by hand)"],
    ["Zari", p.category === "checked-sarees" ? "Thin zari border" : "Silver-core zari, gold-plated"],
    ["Saree length", "5.5 metres (6 yards)"],
    ["Blouse piece", "0.8 metre, unstitched, attached"],
    ["Width", "46–48 inches"],
    ["Care", "Dry clean only"],
    ["Origin", "Handwoven in Kanchipuram, Tamil Nadu"],
  ];
}

/** Questions shoppers ask on a product page, answered for this kind of piece. */
export function faqs(p: Product): [string, string][] {
  const ship: [string, string] = [
    "When will it reach me?",
    `Standard delivery takes ${SHIPPING.standard.days} and Express ${SHIPPING.express.days} across India. Standard delivery is free on orders over ${rupees(FREE_SHIPPING_FROM)}. Enter your pincode above to check.`,
  ];
  const ret: [string, string] = ["Can I return it?", "Yes, within 7 days of delivery if it’s unworn and has its tags. We arrange a free pickup. Altered blouses and jewellery can’t be returned unless they arrive damaged."];
  if (p.category === "jewellery")
    return [
      ["Is this real gold?", "No. It’s brass, plated in gold with an antique temple finish and set with semi-precious stones, the way most temple jewellery worn with silk sarees is made."],
      ["Will the plating fade?", "With care it lasts for years. Keep it dry, put perfume on before you wear it, and store each piece in its own pouch."],
      ["Is it adjustable?", "Chokers and ottiyanams have an adjustable thread or hook at the back. Bangles come in the size shown, 2.6 by default; write to us for 2.4 or 2.8."],
      ship,
      ["Can I return jewellery?", "For hygiene reasons jewellery can’t be returned unless it arrives damaged. If it does, write to us within 48 hours with a photo."],
    ];
  if (p.category === "blouses")
    return [
      ["Which size should I order?", "Measure your bust at the fullest point and pick the closest size in our size guide. Between sizes, choose the larger one: there’s a 1.5 inch margin on each side for a tailor."],
      ["Can I have it customised?", "Write to us after ordering with your measurements and we’ll adjust sleeve length and neckline before it ships, at no charge. Customised blouses can’t be returned."],
      ["Will it match my saree?", "It’s woven to pair with the sarees it was styled with. If you’re matching a saree you already own, send us a photo in daylight and we’ll tell you honestly."],
      ship,
      ret,
    ];
  return [
    ["Is this pure silk?", `It’s ${p.fabric.toLowerCase()}, woven on a handloom. Every product page states the fabric, and each saree is checked under daylight before it ships.`],
    ["Is the zari real?", "Our zari is silver thread plated in gold, the traditional way. It softens to an antique glow with age rather than turning green."],
    ["Does it come with a blouse?", isSaree(p) ? "Yes, a 0.8 metre unstitched blouse piece in the same weave is attached to the saree. You can choose a stitched blouse size above, or have it stitched by your own tailor." : "Yes, the set includes an unstitched blouse piece."],
    ["Will the colour look the same as the photo?", "We photograph in daylight, but screens differ, and silk changes colour with the light. For a video of this exact piece in natural light, use “Ask a question” below."],
    ["Does it come with fall and pico done?", "Not by default, so you can wear it straight away or have your tailor finish it. Mention it when you order and we’ll add fall and pico for free."],
    ship,
    ret,
  ];
}
