import type { CategorySlug } from "./catalog";

/* Editorial copy and photographs for each category landing page. Edit freely: nothing else depends on the wording. */

export type Feature = { img: string; eyebrow: string; title: string; text: string; href: string; cta: string };

export type CategoryContent = {
  /** Lifestyle photograph for the hero. */
  hero: string;
  /** Headline: the second part is set in gold. */
  headline: [string, string];
  story: string;
  highlights: [string, string][];
  /** The long read under the grid. */
  about: { title: string; paragraphs: string[] };
  faqs: [string, string][];
  /** An editorial tile placed inside the product grid. */
  feature: Feature;
};

const appointment: Feature = {
  img: "/images/bridal7.webp",
  eyebrow: "Bridal appointments",
  title: "Choose your muhurtham silk with us",
  text: "A private room, coffee, and the whole bridal collection brought to you. Bring your mother, your sisters, your doubts.",
  href: "/contact",
  cta: "Book a visit",
};

const tryTheLook: Feature = {
  img: "/images/life3.webp",
  eyebrow: "Styled head to toe",
  title: "See it with the blouse and jewellery",
  text: "Every signature silk comes as a complete look: saree, blouse and temple jewellery, with 10% off the set.",
  href: "/#look",
  cta: "Try the look",
};

export const CONTENT: Record<CategorySlug | "all", CategoryContent> = {
  all: {
    hero: "/images/hero.webp",
    headline: ["Every silk,", "in one place."],
    story: "Kanjivaram sarees, bridal silks, half sarees, blouses and the temple jewellery that finishes them, woven and made in and around Kanchipuram.",
    highlights: [
      ["Handwoven", "On family looms in Kanchipuram"],
      ["Real zari", "Silver-core, gold-plated thread"],
      ["7-day returns", "Free pickup from your door"],
    ],
    about: {
      title: "A silk house, not a marketplace",
      paragraphs: [
        "Every piece on NOOLAM comes from weaving families we know by name. We don’t list anything we haven’t held in daylight, checked thread by thread, and folded ourselves.",
        "Start with a category above, or browse everything and narrow it down by colour, price and offers.",
      ],
    },
    faqs: [
      ["How do I know which saree to choose?", "Start with the occasion: Bridal for the muhurtham, Silk Sarees for festivals and weddings, Checked Sarees for everyday. If you’re unsure, write to us with a photo of your blouse or jewellery and a stylist will suggest three."],
      ["Are prices final?", "Yes. Prices include GST, and WELCOME10 takes 10% off your first order."],
      ["Do you deliver across India?", "Yes, in 4–7 working days, or 2–3 with Express. Delivery is free over ₹5,000."],
    ],
    feature: tryTheLook,
  },
  "silk-sarees": {
    hero: "/images/life1.webp",
    headline: ["Kanjivaram", "silk sarees."],
    story: "Mulberry silk woven on handlooms in Kanchipuram, with contrast borders interlocked by hand and pallus that tell a story: swans, peacocks, temple spires.",
    highlights: [
      ["Korvai weave", "Body and border interlocked by hand"],
      ["10–20 days", "On the loom for every saree"],
      ["Blouse piece", "Attached, in the same weave"],
    ],
    about: {
      title: "What makes a Kanjivaram a Kanjivaram",
      paragraphs: [
        "A true Kanjivaram is woven with three shuttles: one for the body and one for each border, so the border is a separate weave locked into the body, never printed or stitched on. That’s the korvai, and it’s why a Kanjivaram border never frays away from the saree.",
        "The silk is heavier than most, because the yarn is three-ply. The zari is silver thread plated in gold. Together they give the saree its weight, its fall, and the way it catches lamp light.",
      ],
    },
    faqs: [
      ["How heavy is a Kanjivaram?", "Most weigh 700 g to 1 kg. Bridal and brocade sarees can be heavier because of the zari."],
      ["How can I tell real zari?", "Scratch a thread gently on the reverse: real zari shows a red silk core under the silver. Ours is tested for purity before weaving."],
      ["Which colours suit a day wedding?", "Mustards, parrot greens, temple reds and peacock blues glow in daylight. Save deep wines and blacks for evening."],
    ],
    feature: tryTheLook,
  },
  bridal: {
    hero: "/images/bridal7.webp",
    headline: ["Bridal silks,", "for every vow."],
    story: "Heirloom Kanjivarams for the muhurtham, the reception and every ceremony between: heavy zari, temple borders and pallus woven to be handed down.",
    highlights: [
      ["Heirloom zari", "Woven to outlast the wedding"],
      ["Private styling", "Appointments at the silk house"],
      ["Fall and pico", "Finished free on request"],
    ],
    about: {
      title: "Choosing your muhurtham silk",
      paragraphs: [
        "Start four to six months before the wedding. A bridal Kanjivaram is woven to order more often than not, and you’ll want time for the blouse and its fittings.",
        "Traditional muhurtham colours are temple red, arakku (deep red), mustard and green, but there’s no rule any more. Choose what will look like you in the photographs your grandchildren will see.",
      ],
    },
    faqs: [
      ["Can a bridal saree be customised?", "Yes. We can change the border colour, the pallu motif or the body colour on most bridal designs. Allow 6–8 weeks; write to us to start."],
      ["Do you help with the blouse?", "Every bridal saree comes with a blouse piece. Book an appointment and our tailor can take measurements and suggest designs."],
      ["Can I see it in person first?", "Of course. Book a visit to the silk house and we’ll bring the collection to a private room."],
    ],
    feature: appointment,
  },
  "half-sarees": {
    hero: "/images/mood6.webp",
    headline: ["Half sarees,", "for first festivals."],
    story: "Silk pavadai, davani and blouse sets for coming-of-age ceremonies, first Pongals and every festival where she wants to dress like her mother, but her own way.",
    highlights: [
      ["Three pieces", "Pavadai, davani, blouse piece"],
      ["Free size", "Skirt with a drawstring, to 40 inch"],
      ["Pure silk", "Woven like the full saree"],
    ],
    about: {
      title: "The pavadai davani",
      paragraphs: [
        "The half saree is how many South Indian girls first learn to drape: a long silk skirt, a fitted blouse, and a davani (half-length saree) pleated over one shoulder.",
        "Ours are woven in the same silk and zari as our sarees, so they can be worn again and again, and handed to a younger sister or cousin after.",
      ],
    },
    faqs: [
      ["What age is a half saree for?", "Traditionally from about 12 to 18, for the coming-of-age ceremony and festivals. Many women wear them later too."],
      ["Is the skirt stitched?", "Yes. The pavadai is stitched with a drawstring and fits waists up to 40 inches. The blouse piece is unstitched."],
      ["How long is the davani?", "2.5 metres, enough to pleat over the shoulder and tuck at the waist."],
    ],
    feature: { ...tryTheLook, img: "/images/life2.webp", eyebrow: "Festive dressing", title: "Dress the whole family", text: "Silks for mother and daughter, chosen to sit together in every photograph." },
  },
  "checked-sarees": {
    hero: "/images/mood2.webp",
    headline: ["Checked sarees,", "for every day."],
    story: "Kattam checks, palum stripes and windowpanes: the lighter Kanjivarams that go to the office, to the temple and to lunch with the family.",
    highlights: [
      ["Lighter weave", "Easy to drape and wear all day"],
      ["Thin zari", "Borders that stay understated"],
      ["Under ₹20,000", "Most checks in the collection"],
    ],
    about: {
      title: "Kattam: the everyday Kanjivaram",
      paragraphs: [
        "Before the heavy wedding brocades, Kanchipuram was famous for its checks. Kattam (checks) and kodu (stripes) were woven for daily wear, in colours named after fruit, flowers and the sky.",
        "They drape softly, travel well, and look as right with a cotton blouse as with temple jewellery.",
      ],
    },
    faqs: [
      ["Are checked sarees lighter?", "Yes, usually 550–750 g, because the zari is thinner and the weave is simpler."],
      ["Can I wear one to the office?", "That’s what they’re for. Pair one with a plain blouse and small studs."],
      ["Do they need dry cleaning?", "Yes, like all silk. Air them after each wear and they’ll need cleaning far less often."],
    ],
    feature: tryTheLook,
  },
  "zari-brocade": {
    hero: "/images/bridal4.webp",
    headline: ["Zari &", "brocade."],
    story: "The heaviest silks we weave: brocades where the gold covers almost the whole body, for receptions, festive evenings and the photographs that matter.",
    highlights: [
      ["Silver-core zari", "Gold-plated, tested for purity"],
      ["Brocade body", "Gold woven across the saree"],
      ["Evening silks", "Made to catch lamp light"],
    ],
    about: {
      title: "How brocade is woven",
      paragraphs: [
        "In a brocade the zari isn’t only in the border: it’s woven across the body as an extra weft, picked up thread by thread to form the pattern. A fully brocaded saree can take a month on the loom.",
        "Real zari is silver thread wound round a silk core and plated in gold. It ages to a soft antique gold; it never turns green.",
      ],
    },
    faqs: [
      ["Why are brocades heavier?", "There’s far more zari in them. Expect 1–1.3 kg for a fully brocaded saree."],
      ["How do I store a brocade?", "Wrap it in muslin and refold it every three months along different lines, so the zari doesn’t crack."],
      ["Can zari be polished?", "Yes, by a silk specialist dry cleaner. Don’t try it at home."],
    ],
    feature: appointment,
  },
  blouses: {
    hero: "/images/bridal1.webp",
    headline: ["Silk", "blouses."],
    story: "Raw silk and pattu blouses in temple colours, ready-made in seven sizes with margins for your tailor, to pair with any saree in the collection or one you already love.",
    highlights: [
      ["7 sizes", "From 32 to 44 inches"],
      ["1.5 inch margins", "For easy alteration"],
      ["Lined in cotton", "Comfortable all day"],
    ],
    about: {
      title: "Finding the right blouse",
      paragraphs: [
        "A blouse can change a saree completely. A contrast colour makes a plain silk festive; a matching one makes a busy saree calm.",
        "Measure your bust at the fullest point and choose the closest size. Between sizes, go up: every blouse has margins for a tailor to take in.",
      ],
    },
    faqs: [
      ["Which size should I choose?", "Use the size guide: measure your bust and pick the closest size. Between two, choose the larger."],
      ["Can you change the sleeves?", "Yes. Write to us after ordering and we’ll adjust sleeve length and neckline before it ships."],
      ["Can I return a blouse?", "Yes, within 7 days, if it hasn’t been altered."],
    ],
    feature: { ...tryTheLook, img: "/images/mood5.webp" },
  },
  jewellery: {
    hero: "/images/life3.webp",
    headline: ["Temple", "jewellery."],
    story: "Chokers, jhumkas, ottiyanams and bangles in antique temple gold, set with coloured stones and made to sit with Kanjivaram silk.",
    highlights: [
      ["Antique gold finish", "Gold-plated brass, hand-set"],
      ["Made to match", "Each set styled with a silk"],
      ["In its own pouch", "Packed to travel safely"],
    ],
    about: {
      title: "Temple jewellery and silk",
      paragraphs: [
        "Temple jewellery takes its motifs from the gods’ ornaments in South Indian temples: Lakshmi coins, peacocks, lotus and mango shapes. It was first made for Bharatanatyam dancers and brides.",
        "Ours is gold-plated brass with semi-precious stones, finished by hand. Match the stone colour to your saree’s border and it will look as if they were made together, because they were.",
      ],
    },
    faqs: [
      ["Is this real gold?", "No. It’s gold-plated brass with an antique finish, set with semi-precious stones."],
      ["How do I keep it from tarnishing?", "Keep it dry, put on perfume before you wear it, and store each piece in its own pouch."],
      ["Can jewellery be returned?", "For hygiene reasons, only if it arrives damaged. Write to us within 48 hours with a photo."],
    ],
    feature: { ...tryTheLook, img: "/images/bridal5.webp", eyebrow: "Complete the look", title: "Match it to your silk", text: "Every set was styled with one of our signature silks. Buy them together and save 10%." },
  },
};
