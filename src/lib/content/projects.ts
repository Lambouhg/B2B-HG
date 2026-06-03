export type ProjectRegion =
  | "Europe"
  | "North America"
  | "Asia Pacific"
  | "Middle East";

export type ProjectType =
  | "Hospitality"
  | "Residential"
  | "Restaurant"
  | "Distributor";

export type Project = {
  slug: string;
  title: string;
  client: string;
  region: ProjectRegion;
  type: ProjectType;
  year: number;
  cover: string;
  summary: string;
  scope: { label: string; value: string }[];
  description: string[];
  materials: string[];
  gallery: string[];
  quote?: { body: string; attribution: string };
};

export const projects: Project[] = [
  {
    slug: "coastal-resort-mediterranean",
    title: "Coastal Resort Collection",
    client: "Confidential — Mediterranean group",
    region: "Europe",
    type: "Hospitality",
    year: 2025,
    cover:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
    summary:
      "1,200 outdoor pieces produced and shipped within 14 weeks for a four-property resort group.",
    description: [
      "A four-property resort group needed a coherent outdoor program: pool decks, restaurant terraces, and villa balconies — all readable as a single brand without feeling repetitive across properties.",
      "We co-developed three sub-collections sharing a frame language and color palette, then sequenced production to meet a staggered opening schedule across two countries.",
    ],
    scope: [
      { label: "Properties", value: "4" },
      { label: "Pieces", value: "1,200" },
      { label: "Lead time", value: "14 weeks" },
      { label: "Containers", value: "9" },
    ],
    materials: ["Aluminum", "FSC Teak", "Wicker", "Marine-grade Fabric"],
    gallery: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    ],
    quote: {
      body: "Hoang Gia held the timeline through two shipping disruptions — and the units arrived on the dock unmarked, with full unpacking documentation.",
      attribution: "Procurement Director, Resort Group",
    },
  },
  {
    slug: "private-villa-southern-france",
    title: "Private Villa, Côte d'Azur",
    client: "Atelier d'Architecture (France)",
    region: "Europe",
    type: "Residential",
    year: 2024,
    cover:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
    summary:
      "Bespoke teak and powder-coated aluminum dining and lounge sets, co-designed with the studio.",
    description: [
      "A private villa on the Côte d'Azur required a single-family outdoor program designed in collaboration with the architect of record.",
      "We translated their sketches into engineered drawings, prototyped two materials options on-site, then produced and shipped the final collection in a single container.",
    ],
    scope: [
      { label: "Site", value: "Single villa" },
      { label: "Pieces", value: "48" },
      { label: "Lead time", value: "11 weeks" },
      { label: "Containers", value: "1" },
    ],
    materials: ["FSC Teak", "Powder-coated Aluminum", "Sunbrella"],
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
    ],
    quote: {
      body: "Their engineering team picked up our brief end-to-end. We approved samples once.",
      attribution: "Principal Architect, France",
    },
  },
  {
    slug: "rooftop-restaurant-dubai",
    title: "Rooftop Restaurant Fit-Out",
    client: "Hospitality group, UAE",
    region: "Middle East",
    type: "Restaurant",
    year: 2024,
    cover:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
    summary:
      "Heat-tolerant finishes and custom cushions delivered in two staged shipments.",
    description: [
      "A rooftop restaurant in Dubai needed seating that could survive 45°C summers while reading as a premium destination.",
      "We re-engineered our Lima dining chair with a heat-reflective topcoat, then matched it with custom drink-resistant Sunbrella cushions in the brand's house palette.",
    ],
    scope: [
      { label: "Pieces", value: "180" },
      { label: "Lead time", value: "9 weeks" },
      { label: "Shipments", value: "2 staged" },
    ],
    materials: ["Aluminum (heat-reflective)", "Sunbrella", "Ceramic Tops"],
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "us-distributor-private-label",
    title: "US Distributor Private Label",
    client: "Confidential — US distributor",
    region: "North America",
    type: "Distributor",
    year: 2024,
    cover:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80",
    summary:
      "A 22-SKU private-label collection from concept to first 6-container shipment in seven months.",
    description: [
      "A US distributor wanted a private-label collection to sit between their entry tier and the high-end European brands they carry.",
      "We led the program from moodboard to first shipment: design, sampling, tooling, packaging design, and barcode-ready inventory labels.",
    ],
    scope: [
      { label: "SKUs", value: "22" },
      { label: "Lead time", value: "7 months end-to-end" },
      { label: "First shipment", value: "6 containers" },
    ],
    materials: ["Aluminum", "Polywood", "Rope", "Wicker"],
    gallery: [
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1600&q=80",
    ],
    quote: {
      body: "From brief to first PO in seven months. Our category buyer used the word 'professional' three times in one meeting.",
      attribution: "VP of Sourcing, US Distributor",
    },
  },
  {
    slug: "boutique-hotel-bali",
    title: "Boutique Hotel, Ubud",
    client: "Independent hotelier, Indonesia",
    region: "Asia Pacific",
    type: "Hospitality",
    year: 2023,
    cover:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    summary:
      "Tropical wicker and teak program for a 28-key boutique hotel, including custom daybeds.",
    description: [
      "A 28-key boutique hotel in Ubud commissioned a tropical program with locally sourced teak detailing and our wicker for the daybeds and lounge sets.",
      "Local installation team trained over a four-day handover.",
    ],
    scope: [
      { label: "Keys", value: "28" },
      { label: "Pieces", value: "160" },
      { label: "Lead time", value: "12 weeks" },
    ],
    materials: ["Wicker", "FSC Teak", "Cushion (washable)"],
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
    ],
  },
  {
    slug: "scandinavian-design-house",
    title: "Scandinavian Design House — Outdoor Line",
    client: "Confidential — Nordic design brand",
    region: "Europe",
    type: "Distributor",
    year: 2023,
    cover:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    summary:
      "First outdoor collection for an established Scandinavian indoor design house.",
    description: [
      "A Scandinavian indoor design house wanted to extend their identity into an outdoor line — but didn't have the engineering for marine-grade construction.",
      "We took their indoor language, re-engineered it for outdoor durability, then jointly published a technical specification sheet for their dealer network.",
    ],
    scope: [
      { label: "SKUs", value: "12" },
      { label: "Lead time", value: "10 months" },
      { label: "Dealer markets", value: "11 EU countries" },
    ],
    materials: ["Powder-coated Aluminum", "FSC Oak (under-roof use)", "Rope"],
    gallery: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1600&q=80",
    ],
    quote: {
      body: "Their team treated our brand language as if it were their own. The drawings came back better than the brief.",
      attribution: "Creative Director, Nordic Brand",
    },
  },
];

export const projectRegions: ProjectRegion[] = [
  "Europe",
  "North America",
  "Asia Pacific",
  "Middle East",
];

export const projectTypes: ProjectType[] = [
  "Hospitality",
  "Residential",
  "Restaurant",
  "Distributor",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
