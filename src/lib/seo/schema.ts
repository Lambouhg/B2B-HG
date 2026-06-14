import { site } from "@/lib/content/site";
import type { Product } from "@/lib/content/products-data";
import { categories } from "@/lib/content/categories";
import type { Project } from "@/lib/content/projects";
import { absolute, BASE_URL } from "./base-url";

/**
 * Schema generators for Hoang Gia Furniture.
 *
 * Each function returns a plain object ready to be passed to <JsonLd>.
 * Test schemas with the Google Rich Results Test:
 *   https://search.google.com/test/rich-results
 */

/* ---------- Organization (sitewide) ---------- */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: site.name,
    legalName: site.englishName,
    alternateName: site.legalName,
    url: BASE_URL,
    logo: absolute("/icon.svg"),
    foundingDate: "2008",
    founders: [
      { "@type": "Person", name: "Dien Nguyen" },
      { "@type": "Person", name: "Hoang Tran" },
    ],
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line,
      addressLocality: "Xuan An",
      addressRegion: "Gia Lai",
      postalCode: "820000",
      addressCountry: "VN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phones[0],
        contactType: "sales",
        email: site.email,
        areaServed: "Worldwide",
        availableLanguage: ["English", "Vietnamese", "German", "French"],
      },
    ],
    sameAs: [
      site.socials.whatsapp,
      site.socials.zalo,
      site.socials.youtube,
    ],
    knowsAbout: [
      "outdoor furniture manufacturing",
      "OEM outdoor furniture",
      "ODM outdoor furniture",
      "aluminum outdoor furniture",
      "PE wicker outdoor furniture",
      "FSC certified outdoor furniture",
    ],
  };
}

/* ---------- LocalBusiness (Contact page) ---------- */

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#localbusiness`,
    name: site.englishName,
    image: absolute("/icon.svg"),
    url: BASE_URL,
    telephone: site.phones[0],
    email: site.email,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line,
      addressLocality: "Xuan An",
      addressRegion: "Gia Lai",
      postalCode: "820000",
      addressCountry: "VN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: [
      { "@type": "Place", name: "Worldwide" },
    ],
    // Approximate geo for Xuan An, Gia Lai — refine after Google Business
    // Profile registration with the exact verified coordinates.
    geo: {
      "@type": "GeoCoordinates",
      latitude: 13.95,
      longitude: 108.65,
    },
  };
}

/* ---------- Product (per product detail) ---------- */

export function productSchema(product: Product) {
  const cat = categories.find((c) => c.slug === product.category);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [product.cover, ...product.gallery.filter((g) => g !== product.cover)],
    url: absolute(`/products/${product.category}/${product.slug}`),
    brand: { "@type": "Brand", name: site.name },
    manufacturer: {
      "@type": "Organization",
      name: site.englishName,
      url: BASE_URL,
    },
    category: cat ? `Outdoor Furniture · ${cat.name}` : "Outdoor Furniture",
    material: product.materials,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Minimum Order Quantity",
        value: `${product.moq} units`,
      },
      {
        "@type": "PropertyValue",
        name: "Lead time",
        value: `${product.leadTimeWeeks} weeks`,
      },
      {
        "@type": "PropertyValue",
        name: "Packaging",
        value: product.packaging,
      },
      {
        "@type": "PropertyValue",
        name: "Style",
        value: product.style,
      },
      ...product.dimensions.map((d) => ({
        "@type": "PropertyValue",
        name: d.label,
        value: d.value,
      })),
    ],
    // B2B quote-based pricing — omit Offer to avoid signaling false price.
  };
}

/* ---------- BreadcrumbList ---------- */

export type BreadcrumbItem = {
  name: string;
  url: string;
};

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absolute(item.url),
    })),
  };
}

/* ---------- CreativeWork (Project detail) ---------- */

export function projectSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    image: [project.cover, ...project.gallery.filter((g) => g !== project.cover)],
    url: absolute(`/projects/${project.slug}`),
    creator: {
      "@type": "Organization",
      name: site.englishName,
      url: BASE_URL,
    },
    locationCreated: {
      "@type": "Place",
      name: project.region,
    },
    dateCreated: `${project.year}`,
    keywords: [
      "outdoor furniture",
      `${project.type.toLowerCase()} furniture`,
      `${project.region} ${project.type.toLowerCase()}`,
      ...project.materials,
    ],
  };
}
