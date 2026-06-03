export type ProductMaterial =
  | "Aluminum"
  | "Wicker"
  | "Teak"
  | "Polywood"
  | "Iron"
  | "Rope"
  | "Ceramic";

export type ProductStyle = "Modern" | "Classic" | "Tropical" | "Coastal";

export type UseCase =
  | "Poolside"
  | "Garden"
  | "Balcony"
  | "Restaurant"
  | "Hotel"
  | "Residential";

export type Product = {
  slug: string;
  name: string;
  category: string; // category slug
  blurb: string;
  description: string;
  materials: ProductMaterial[];
  style: ProductStyle;
  useCases: UseCase[];
  finishes: string[];
  colors: string[];
  dimensions: { label: string; value: string }[];
  moq: number;
  leadTimeWeeks: number;
  packaging: string;
  cover: string;
  gallery: string[];
  related: string[];
};

export const products: Product[] = [
  // SOFA SETS
  {
    slug: "marseille-modular-sofa",
    name: "Marseille Modular Sofa",
    category: "sofa-sets",
    blurb: "Powder-coated aluminum frame, hand-woven rope back.",
    description:
      "A modular outdoor sofa system built on a marine-grade aluminum frame with hand-woven Olefin rope detailing. Quick-dry foam cushions, removable Sunbrella covers, and a tool-free linking system for unlimited configurations.",
    materials: ["Aluminum", "Rope"],
    style: "Modern",
    useCases: ["Hotel", "Residential", "Poolside"],
    finishes: ["Matte Black", "Champagne", "Warm Bronze"],
    colors: ["Sand", "Charcoal", "Ivory"],
    dimensions: [
      { label: "Module width", value: "82 cm" },
      { label: "Depth", value: "92 cm" },
      { label: "Seat height", value: "42 cm" },
      { label: "Total height", value: "76 cm" },
    ],
    moq: 30,
    leadTimeWeeks: 10,
    packaging: "Knock-down · 3 cartons per module",
    cover:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["capri-lounge-set", "nice-coffee-table", "ibiza-sun-lounger"],
  },
  {
    slug: "capri-lounge-set",
    name: "Capri Lounge Set",
    category: "sofa-sets",
    blurb: "Synthetic wicker over aluminum, tropical proportions.",
    description:
      "A four-piece lounge set inspired by Mediterranean villa terraces. UV-stable synthetic wicker over an aluminum frame, with deep seats and adjustable back angle.",
    materials: ["Wicker", "Aluminum"],
    style: "Tropical",
    useCases: ["Hotel", "Garden", "Residential"],
    finishes: ["Driftwood", "Espresso", "Stone Grey"],
    colors: ["Cream", "Sage", "Terracotta"],
    dimensions: [
      { label: "Sofa width", value: "210 cm" },
      { label: "Depth", value: "88 cm" },
      { label: "Seat height", value: "40 cm" },
    ],
    moq: 20,
    leadTimeWeeks: 12,
    packaging: "Knock-down · 4 cartons per set",
    cover:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["marseille-modular-sofa", "bali-lounge-chair", "phuket-daybed"],
  },
  {
    slug: "riviera-sectional",
    name: "Riviera Sectional",
    category: "sofa-sets",
    blurb: "FSC teak frame with marine-grade upholstery.",
    description:
      "A heritage piece with a hand-finished FSC-certified teak frame and removable marine-grade upholstered cushions. Anchored seat construction with stainless steel hardware throughout.",
    materials: ["Teak"],
    style: "Coastal",
    useCases: ["Residential", "Garden", "Hotel"],
    finishes: ["Natural Teak", "Weathered Grey"],
    colors: ["Ecru", "Navy", "Stone"],
    dimensions: [
      { label: "Sectional width", value: "280 cm" },
      { label: "Chaise depth", value: "172 cm" },
      { label: "Seat height", value: "42 cm" },
    ],
    moq: 15,
    leadTimeWeeks: 14,
    packaging: "Knock-down · 5 cartons per sectional",
    cover:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["sorrento-bar-table", "algarve-dining-set", "provence-bistro-chair"],
  },

  // CHAIRS
  {
    slug: "lima-dining-chair",
    name: "Lima Dining Chair",
    category: "chairs",
    blurb: "Stackable aluminum chair for high-traffic dining.",
    description:
      "An architectural dining chair in cast and extruded aluminum. Stackable up to ten units, with a sculpted seat tested to 200 kg static load.",
    materials: ["Aluminum"],
    style: "Modern",
    useCases: ["Restaurant", "Hotel", "Balcony"],
    finishes: ["Matte Black", "Champagne", "White Sand"],
    colors: ["Solid"],
    dimensions: [
      { label: "Width", value: "54 cm" },
      { label: "Depth", value: "58 cm" },
      { label: "Seat height", value: "46 cm" },
      { label: "Stack height (x10)", value: "162 cm" },
    ],
    moq: 50,
    leadTimeWeeks: 8,
    packaging: "Stacked · 10 units per carton",
    cover:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["cannes-dining-table", "saint-tropez-dining-set", "provence-bistro-chair"],
  },
  {
    slug: "bali-lounge-chair",
    name: "Bali Lounge Chair",
    category: "chairs",
    blurb: "Hand-woven wicker lounge with adjustable back.",
    description:
      "A relaxed lounge chair with hand-woven synthetic wicker and a five-position reclining back. Marine-grade aluminum frame, drainable cushion.",
    materials: ["Wicker", "Aluminum"],
    style: "Tropical",
    useCases: ["Poolside", "Garden", "Residential"],
    finishes: ["Driftwood", "Mocha"],
    colors: ["Sand", "Charcoal", "Ivory"],
    dimensions: [
      { label: "Width", value: "78 cm" },
      { label: "Depth", value: "92 cm" },
      { label: "Seat height", value: "38 cm" },
    ],
    moq: 30,
    leadTimeWeeks: 10,
    packaging: "Assembled · 1 unit per carton",
    cover:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["capri-lounge-set", "phuket-daybed", "ibiza-sun-lounger"],
  },
  {
    slug: "provence-bistro-chair",
    name: "Provence Bistro Chair",
    category: "chairs",
    blurb: "Powder-coated iron bistro chair, hand-finished.",
    description:
      "A bistro classic re-engineered with electro-galvanized iron rod and a multi-layer powder coat. Folds flat for storage, weighs 4.8 kg.",
    materials: ["Iron"],
    style: "Classic",
    useCases: ["Restaurant", "Balcony", "Garden"],
    finishes: ["Olive Green", "Antique Brass", "Black"],
    colors: ["Solid"],
    dimensions: [
      { label: "Width", value: "44 cm" },
      { label: "Depth", value: "50 cm" },
      { label: "Folded thickness", value: "6 cm" },
    ],
    moq: 80,
    leadTimeWeeks: 7,
    packaging: "Folded · 20 units per carton",
    cover:
      "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["sorrento-bar-table", "lima-dining-chair"],
  },

  // TABLES
  {
    slug: "nice-coffee-table",
    name: "Nice Coffee Table",
    category: "tables",
    blurb: "Polywood top on aluminum, hospitality-grade.",
    description:
      "A low coffee table with a slatted recycled-polywood top and an aluminum understructure. Thermally stable, no expansion under direct sun.",
    materials: ["Polywood", "Aluminum"],
    style: "Modern",
    useCases: ["Hotel", "Residential", "Poolside"],
    finishes: ["Driftwood Polywood", "Espresso Polywood"],
    colors: ["Two-tone"],
    dimensions: [
      { label: "Width", value: "120 cm" },
      { label: "Depth", value: "70 cm" },
      { label: "Height", value: "38 cm" },
    ],
    moq: 40,
    leadTimeWeeks: 8,
    packaging: "Knock-down · 1 carton per unit",
    cover:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["marseille-modular-sofa", "cannes-dining-table"],
  },
  {
    slug: "sorrento-bar-table",
    name: "Sorrento Bar Table",
    category: "tables",
    blurb: "Solid teak bar table for poolside hospitality.",
    description:
      "A bar-height table in solid FSC teak, finished with three layers of marine sealant. Supports a level of polish and patina that ages gracefully.",
    materials: ["Teak"],
    style: "Coastal",
    useCases: ["Hotel", "Restaurant", "Poolside"],
    finishes: ["Natural Teak", "Weathered Grey"],
    colors: ["Wood"],
    dimensions: [
      { label: "Width", value: "180 cm" },
      { label: "Depth", value: "65 cm" },
      { label: "Bar height", value: "110 cm" },
    ],
    moq: 20,
    leadTimeWeeks: 12,
    packaging: "Knock-down · 1 carton per unit",
    cover:
      "https://images.unsplash.com/photo-1495433324511-bf8e92934d90?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1495433324511-bf8e92934d90?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["provence-bistro-chair", "riviera-sectional"],
  },
  {
    slug: "cannes-dining-table",
    name: "Cannes Dining Table",
    category: "tables",
    blurb: "Aluminum frame, large-format ceramic top.",
    description:
      "Dining table with a single-piece large-format porcelain ceramic top, scratch and UV resistant, mounted on a flush-welded aluminum frame.",
    materials: ["Aluminum", "Ceramic"],
    style: "Modern",
    useCases: ["Hotel", "Restaurant", "Residential"],
    finishes: ["Matte Black Frame", "Champagne Frame"],
    colors: ["Travertine", "Slate", "Carrara"],
    dimensions: [
      { label: "Length", value: "240 cm" },
      { label: "Depth", value: "100 cm" },
      { label: "Height", value: "75 cm" },
    ],
    moq: 15,
    leadTimeWeeks: 11,
    packaging: "Knock-down · 2 cartons per unit",
    cover:
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["lima-dining-chair", "saint-tropez-dining-set", "nice-coffee-table"],
  },

  // DINING SETS
  {
    slug: "saint-tropez-dining-set",
    name: "Saint Tropez 6-Seater",
    category: "dining-sets",
    blurb: "Complete dining set with aluminum frame and ceramic top.",
    description:
      "A turn-key dining solution: one Cannes-spec ceramic-top table, six Lima dining chairs, and a coordinated parasol mount. Specified for hospitality.",
    materials: ["Aluminum", "Ceramic"],
    style: "Modern",
    useCases: ["Restaurant", "Hotel", "Residential"],
    finishes: ["Matte Black", "Champagne"],
    colors: ["Travertine", "Slate"],
    dimensions: [
      { label: "Table", value: "220 × 100 × 75 cm" },
      { label: "Chairs", value: "6 × Lima" },
    ],
    moq: 10,
    leadTimeWeeks: 12,
    packaging: "Knock-down · 4 cartons per set",
    cover:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["cannes-dining-table", "lima-dining-chair"],
  },
  {
    slug: "algarve-dining-set",
    name: "Algarve 8-Seater",
    category: "dining-sets",
    blurb: "Solid teak dining set with bench option.",
    description:
      "Long-format teak dining set seating eight, optionally configurable with a bench on the back side. Crafted from FSC-certified teak with stainless hardware.",
    materials: ["Teak"],
    style: "Coastal",
    useCases: ["Garden", "Residential", "Restaurant"],
    finishes: ["Natural Teak", "Weathered Grey"],
    colors: ["Wood"],
    dimensions: [
      { label: "Table", value: "260 × 100 × 75 cm" },
      { label: "Chairs", value: "6 + optional 2-seat bench" },
    ],
    moq: 8,
    leadTimeWeeks: 14,
    packaging: "Knock-down · 5 cartons per set",
    cover:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["sorrento-bar-table", "riviera-sectional"],
  },

  // RELAX & LOUNGE
  {
    slug: "ibiza-sun-lounger",
    name: "Ibiza Sun Lounger",
    category: "relax",
    blurb: "Five-position aluminum lounger, hospitality-tested.",
    description:
      "A pool deck workhorse — five-position back, removable arm and wheel options, all in marine-grade aluminum. Tested to a quarter million resort cycles.",
    materials: ["Aluminum"],
    style: "Modern",
    useCases: ["Poolside", "Hotel"],
    finishes: ["Matte Black", "White Sand", "Champagne"],
    colors: ["Cushion: Cream, Charcoal, Sand"],
    dimensions: [
      { label: "Length", value: "200 cm" },
      { label: "Width", value: "70 cm" },
      { label: "Stack height (x6)", value: "118 cm" },
    ],
    moq: 30,
    leadTimeWeeks: 9,
    packaging: "Stacked · 6 units per pallet",
    cover:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["marseille-modular-sofa", "phuket-daybed", "santorini-hammock-lounger"],
  },
  {
    slug: "phuket-daybed",
    name: "Phuket Daybed",
    category: "relax",
    blurb: "Round wicker daybed with retractable canopy.",
    description:
      "A 180 cm round daybed in synthetic wicker over an aluminum frame, with a retractable canopy for half or full shade. Includes mattress and four bolsters.",
    materials: ["Wicker", "Aluminum"],
    style: "Tropical",
    useCases: ["Poolside", "Hotel", "Residential"],
    finishes: ["Driftwood", "Espresso"],
    colors: ["Ivory", "Sand"],
    dimensions: [
      { label: "Diameter", value: "180 cm" },
      { label: "Total height", value: "210 cm" },
    ],
    moq: 12,
    leadTimeWeeks: 13,
    packaging: "Knock-down · 4 cartons per unit",
    cover:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["bali-lounge-chair", "capri-lounge-set"],
  },
  {
    slug: "santorini-hammock-lounger",
    name: "Santorini Hammock Lounger",
    category: "relax",
    blurb: "Rope hammock seat on a freestanding aluminum arch.",
    description:
      "A freestanding hammock lounger — woven Olefin rope seat suspended from a powder-coated aluminum arch. No anchoring required; designed for terraces.",
    materials: ["Rope", "Aluminum"],
    style: "Modern",
    useCases: ["Garden", "Residential", "Poolside"],
    finishes: ["Matte Black", "Champagne"],
    colors: ["Sand", "Charcoal"],
    dimensions: [
      { label: "Width", value: "120 cm" },
      { label: "Depth", value: "150 cm" },
      { label: "Height", value: "210 cm" },
    ],
    moq: 18,
    leadTimeWeeks: 11,
    packaging: "Knock-down · 2 cartons per unit",
    cover:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    ],
    related: ["ibiza-sun-lounger", "marseille-modular-sofa"],
  },
];

export const allMaterials: ProductMaterial[] = [
  "Aluminum",
  "Wicker",
  "Teak",
  "Polywood",
  "Iron",
  "Rope",
  "Ceramic",
];

export const allStyles: ProductStyle[] = [
  "Modern",
  "Classic",
  "Tropical",
  "Coastal",
];

export const allUseCases: UseCase[] = [
  "Poolside",
  "Garden",
  "Balcony",
  "Restaurant",
  "Hotel",
  "Residential",
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug);
}

export function getRelatedProducts(slugs: readonly string[]): Product[] {
  return slugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));
}
