export const site = {
  /** Brand / marketing name shown in header, hero, metadata. */
  name: "Hoang Gia Furniture",
  /** English company name — used in formal English contexts (About
   *  story opening, press releases, English legal text). */
  englishName: "Hoang Gia Co., Ltd.",
  /** Full legal Vietnamese entity name. Used in footer copyright and
   *  any document requiring the registered company name. */
  legalName: "Công Ty TNHH SX-TM Hoàng Gia",
  tagline: "Outdoor Furniture, Crafted in Vietnam",
  description:
    "Outdoor furniture manufacturer and OEM/ODM partner for global brands. Aluminum, steel, and stainless steel combined with wood, poly-wood, performance fabric, and PE wicker — for outdoor primarily, with indoor extensions on request. 17+ years, FSC and BSCI certified.",
  email: "sales@hoanggia.de",
  phones: ["+84 906 660 059", "+84 973 224 895"],
  address: {
    line: "Lot C3 Industrial Cluster",
    city: "Xuan An, Gia Lai 820000, Vietnam",
    /** Vietnamese postal address — for shipping labels, customs docs,
     *  and bilingual display on contact. */
    lineVi: "Lô C3 Cụm Công Nghiệp",
    cityVi: "Xuân An, Gia Lai 820000, Việt Nam",
    /** Google Plus Code for precise map pin */
    plusCode: "X5C5+2P Xuan An, Gia Lai, Vietnam",
    /** Embeddable iframe src. Search query is the registered Vietnamese
     *  legal name so the search box at the top of the embed reads
     *  "Công Ty TNHH SX-TM Hoàng Gia" (not a Plus Code). Once the
     *  Google Business Profile is registered, Google will pin precisely
     *  to the listing; until then the pin may be approximate. */
    mapEmbed:
      "https://www.google.com/maps?q=C%C3%B4ng+Ty+TNHH+SX-TM+Ho%C3%A0ng+Gia&output=embed",
    /** Opens Google Maps searching the registered Vietnamese legal name
     *  only — same query as `mapEmbed` so the search box reads
     *  "Công Ty TNHH SX-TM Hoàng Gia" consistently across iframe + tab.
     *  Once registered on Google Business Profile, this surfaces the
     *  rich listing. Keep `directionsUrl` on the Plus Code so routing
     *  is reliable even before the business listing exists. */
    mapUrl:
      "https://www.google.com/maps?q=C%C3%B4ng+Ty+TNHH+SX-TM+Ho%C3%A0ng+Gia",
    /** Opens Google Maps in directions mode with the factory as destination */
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=X5C5%2B2P+Xuan+An,+Gia+Lai,+Vietnam",
  },
  socials: {
    whatsapp: "https://wa.me/84906660059",
    zalo: "https://zalo.me/84906660059",
    youtube: "https://youtube.com/@hoanggiafurniture",
  },
  stats: [
    { value: "17+", label: "Years of Craft" },
    { value: "18,000 m²", label: "Factory Floor" },
    { value: "60–80", label: "Containers / Month" },
    { value: "40+", label: "Export Countries" },
  ],
} as const;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "OEM / ODM", href: "/oem-odm" },
  { label: "Projects", href: "/projects" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
