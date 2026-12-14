export type Item = { id: string; name: string; price: number; img: string };

/* ---------- Six Moods ---------- */
export const moods = [
  { name: "Wedding Edit", img: "/images/mood1.webp", href: "/shop/bridal" },
  { name: "Kanchipuram Icons", img: "/images/mood2.webp", href: "/shop/silk-sarees" },
  { name: "Banarasi Heirlooms", img: "/images/mood3.webp", href: "/shop/zari-brocade" },
  { name: "Festive Radiance", img: "/images/mood4.webp", href: "/shop/half-sarees" },
  { name: "Zari Signatures", img: "/images/mood5.webp", href: "/shop/checked-sarees" },
  { name: "Bridal Élan", img: "/images/mood6.webp", href: "/shop/bridal" },
];

/* ---------- Try the Look ---------- */
const kinds = ["Saree", "Blouse", "Choker", "Jhumkas", "Ottiyanam", "Bangles"] as const;
export type Piece = Item & { kind: (typeof kinds)[number] };
export type Look = { id: string; name: string; img: string; pieces: Piece[] };

/** Pieces are listed in the order of `kinds`. */
const look = (id: string, name: string, pieces: [name: string, price: number][]): Look => ({
  id,
  name,
  img: `/images/look-${id}.webp`,
  pieces: pieces.map(([pieceName, price], i) => ({
    id: `look-${id}-${kinds[i].toLowerCase()}`,
    kind: kinds[i],
    name: pieceName,
    price,
    img: `/images/piece-${id}-${kinds[i].toLowerCase()}.webp`,
  })),
});

export const looks: Look[] = [
  look("magenta", "Magenta Shot Silk", [
    ["Magenta Shot Silk with Zari Pallu", 29800],
    ["Violet Silk Blouse", 3900],
    ["Amethyst Temple Choker", 9800],
    ["Amethyst Jhumkas", 4600],
    ["Lotus Motif Ottiyanam", 14500],
    ["Gold and Violet Bangle Stack", 3600],
  ]),
  look("benares", "Benares Gold", [
    ["Benares Gold Tissue Silk", 41800],
    ["Antique Gold Blouse", 4800],
    ["Topaz Temple Choker", 10200],
    ["Topaz Jhumkas", 4900],
    ["Plain Gold Ottiyanam", 13800],
    ["Gold and Amber Bangle Stack", 3900],
  ]),
  look("rani", "Kanchi Rani", [
    ["Rani Pink Kanjivaram with Green Border", 32400],
    ["Temple Green Silk Blouse", 4200],
    ["Emerald Temple Choker", 11400],
    ["Emerald Jhumkas", 5200],
    ["Peacock Motif Ottiyanam", 15600],
    ["Gold and Green Bangle Stack", 3800],
  ]),
  look("palace", "Palace Check", [
    ["Palace Check Silk in Indigo", 19900],
    ["Royal Blue Silk Blouse", 3800],
    ["Sapphire Temple Choker", 9900],
    ["Sapphire Jhumkas", 4800],
    ["Slim Gold Ottiyanam", 12900],
    ["Gold and Blue Bangle Stack", 3500],
  ]),
  look("bengal", "Bengal Garden", [
    ["Bengal Garden Tussar Silk", 24600],
    ["Forest Green Blouse", 3700],
    ["Emerald Petal Choker", 9200],
    ["Garden Jhumkas", 4400],
    ["Vine Motif Ottiyanam", 13200],
    ["Gold and Leaf Bangle Stack", 3400],
  ]),
  look("green", "Temple Green", [
    ["Temple Green Kanjivaram, Tree of Life Pallu", 34500],
    ["Turmeric Silk Blouse", 4200],
    ["Ruby Temple Choker", 9800],
    ["Ruby Jhumkas", 4700],
    ["Peacock Medallion Ottiyanam", 15200],
    ["Gold and Marigold Bangle Stack", 3700],
  ]),
  look("ivory", "Ivory Elephant", [
    ["Ivory Kanjivaram with Elephant Border", 32000],
    ["Dusty Rose Silk Blouse", 4200],
    ["Pink Stone Temple Choker", 9400],
    ["Jhumkas with Pearl Drops", 4600],
    ["Elephant Motif Ottiyanam", 15000],
    ["Gold and Dusty Rose Bangle Stack", 3800],
  ]),
  look("orange", "Saffron Swan", [
    ["Saffron Kanjivaram with Swan Pallu", 33600],
    ["Peacock Teal Silk Blouse", 4300],
    ["Teal Stone Temple Choker", 9600],
    ["Teal Jhumkas", 4700],
    ["Swan Motif Ottiyanam", 15400],
    ["Gold and Teal Bangle Stack", 3800],
  ]),
];

/* ---------- Pick a Silk ---------- */
export type SilkCard = Item & { title: [string, string]; bg: string; ink: string };

const silk = (look: string, title: [string, string], price: number, bg: string, ink = "#fff6e4"): SilkCard => ({
  id: `silk-${look}`,
  name: title.join(" "),
  title,
  price,
  img: `/images/look-${look}.webp`,
  bg: `linear-gradient(170deg, ${bg})`,
  ink,
});

export const silks: SilkCard[] = [
  silk("orange", ["Saffron", "Swan"], 33600, "#12908b, #0a5f64"),
  silk("magenta", ["Magenta", "Shot Silk"], 29800, "#7f3bb3, #5a2390"),
  silk("palace", ["Palace", "Check"], 19900, "#b3262f, #861824"),
  silk("bengal", ["Bengal", "Garden"], 24600, "#f5ae49, #e0902a", "#3a1f08"),
  silk("rani", ["Kanchi", "Rani"], 32400, "#c81d4c, #960f36"),
  silk("benares", ["Benares", "Gold"], 41800, "#f4bf16, #d99f04", "#3a1f08"),
  silk("ivory", ["Ivory", "Elephant"], 32000, "#27a457, #167a3c"),
  silk("green", ["Temple", "Green"], 34500, "#f28a3c, #d5601d"),
];

/* ---------- The Rack ---------- */
export const rackFilters = ["All pieces", "Silk Sarees", "Half Sarees", "Blouses", "Checked Sarees", "Zari & Brocade"] as const;
export type RackFilter = (typeof rackFilters)[number];
export type RackItem = Item & { back: string; tags: RackFilter[]; blouse: boolean };

const rack = (id: string, name: string, price: number, ...tags: RackFilter[]): RackItem => ({
  id: `rack-${id}`,
  name: `Noolam ${name}`,
  price,
  img: `/images/rack-${id}.webp`,
  back: `/images/rack-${id}-back.webp`,
  tags,
  blouse: tags.includes("Blouses"),
});

export const rackItems: RackItem[] = [
  rack("royal", "Royal Blue Butta Silk", 28500, "Silk Sarees"),
  rack("check-magenta", "Magenta Gold Check", 18900, "Checked Sarees"),
  rack("blouse-saffron", "Saffron Raw Silk Blouse", 3600, "Blouses"),
  rack("ivory", "Ivory Jasmine Silk", 26400, "Silk Sarees"),
  rack("half-rose", "Rose and Leaf Half Saree", 21500, "Half Sarees"),
  rack("brocade-gold", "Temple Gold Brocade", 32000, "Zari & Brocade", "Silk Sarees"),
  rack("check-madras", "Madras Evening Check", 17800, "Checked Sarees"),
  rack("blouse-rani", "Rani Pink Silk Blouse", 3800, "Blouses"),
  rack("temple-purple", "Purple Temple Border Silk", 31200, "Silk Sarees"),
  rack("half-marigold", "Marigold Half Saree", 22400, "Half Sarees"),
  rack("brocade-wine", "Wine Zari Brocade", 38600, "Zari & Brocade", "Silk Sarees"),
  rack("blouse-teal", "Peacock Teal Blouse", 3700, "Blouses"),
  rack("check-olive", "Olive and Plum Check", 16900, "Checked Sarees"),
  rack("emerald", "Emerald Butta Silk", 29600, "Silk Sarees"),
  rack("half-violet", "Violet Dusk Half Saree", 23800, "Half Sarees"),
  rack("blouse-maroon", "Muhurtham Maroon Blouse", 4200, "Blouses"),
  rack("brocade-copper", "Copper Vine Brocade", 35400, "Zari & Brocade", "Silk Sarees"),
  rack("check-forest", "Forest Kattam Check", 18200, "Checked Sarees"),
  rack("vermilion", "Vermilion Temple Border Silk", 30800, "Silk Sarees"),
  rack("blouse-sage", "Sage Raw Silk Blouse", 3500, "Blouses"),
  rack("half-teal", "Teal and Coral Half Saree", 22900, "Half Sarees"),
  rack("check-rose", "Rose Palum Check", 19400, "Checked Sarees"),
  rack("brocade-midnight", "Midnight Zari Brocade", 39800, "Zari & Brocade", "Silk Sarees"),
  rack("blouse-indigo", "Indigo Silk Blouse", 3900, "Blouses"),
  rack("check-indigo", "Indigo Windowpane Check", 17400, "Checked Sarees"),
];

export const sizes = [34, 36, 38, 40, 42];

/* ---------- The Muse ---------- */
export const filmColumns: [string[], string[]] = [
  ["/images/bridal1.webp", "/images/life1.webp", "/images/bridal6.webp", "/images/mood3.webp"],
  ["/images/life2.webp", "/images/life3.webp", "/images/bridal3.webp", "/images/mood1.webp"],
];

export type Reel = {
  no: string;
  title: string;
  fabric: string;
  place: string;
  /** Length of the video file, shown on the card before it loads. */
  seconds: number;
  poster: string;
  video: string;
};

const reel = (n: number, title: string, fabric: string, place: string, seconds: number): Reel => ({
  no: `0${n}`,
  title,
  fabric,
  place,
  seconds,
  poster: `/images/reel${n}.webp`,
  video: `/video/reel${n}.mp4`,
});

export const reels: Reel[] = [
  reel(1, "Ponni Kanjivaram", "Tissue Kanjivaram", "Lamp room, Kanchipuram", 12),
  reel(2, "Marina Morning", "Hand-block cotton", "Mylapore to the sea", 14),
  reel(3, "Kaali Banarasi", "Banarasi Katan", "Studio, Varanasi red", 12),
  reel(4, "Pachai Pattu", "Kanjivaram silk", "The bride’s chamber", 15),
  reel(5, "Galli Sindoor", "Georgette silk", "Old-city lanes", 13),
];

/* ---------- Bridal ---------- */
/** `price` is what the customer pays; `off` is the percentage already taken off. */
export type BridalItem = Item & { note: string; off?: number };

const bridal = (n: number, name: string, note: string, price: number, off?: number): BridalItem => ({
  id: `bridal-${n}`,
  name,
  note,
  price,
  off,
  img: `/images/bridal${n}.webp`,
});

export const bridals: BridalItem[] = [
  bridal(1, "Manjal Kalyanam Pattu", "Pattu · Red-gold pallu", 27300),
  bridal(2, "Thozhi Tissue Pair", "Tissue silk · Pastel pallu", 34200, 10),
  bridal(3, "Arakku Muhurtham Pattu", "Kanjivaram · Indigo-gold pallu", 46500),
  bridal(4, "Thanga Tissue", "Gold tissue · Self zari pallu", 38700, 12),
  bridal(5, "Kovil Maroon", "Soft silk · Maroon pallu", 24900),
  bridal(6, "Sindoori Kanjivaram", "Kanjivaram · Vermilion-gold pallu", 42800),
  bridal(7, "Bandhani Vow", "Bandhani silk · Gota pallu", 31300, 8),
];
