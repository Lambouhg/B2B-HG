export type ProductCategory = {
  slug: string;
  name: string;
  shortName: string;
  blurb: string;
  image: string;
};

export const categories: ProductCategory[] = [
  {
    slug: "sofa-sets",
    name: "Sofa Sets",
    shortName: "Sofas",
    blurb:
      "Modular and sectional outdoor sofa collections in aluminum, wicker, and teak.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "chairs",
    name: "Chairs",
    shortName: "Chairs",
    blurb:
      "Lounge chairs, dining chairs, and accent seats engineered for resort use.",
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "tables",
    name: "Tables",
    shortName: "Tables",
    blurb:
      "Coffee, side, and bar tables with weather-resistant tops and frames.",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "dining-sets",
    name: "Dining Sets",
    shortName: "Dining",
    blurb:
      "Complete outdoor dining collections for hospitality and residential projects.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "relax",
    name: "Relax & Lounge",
    shortName: "Relax",
    blurb:
      "Sun loungers, daybeds, and hammock-style pieces for poolside and garden.",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
  },
];
