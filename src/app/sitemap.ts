import type { MetadataRoute } from "next";
import { products } from "@/lib/content/products-data";
import { categories } from "@/lib/content/categories";
import { projects } from "@/lib/content/projects";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hoanggiafurniture.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Build time — set lastModified to deployment time, not requests
  const now = new Date();

  const marketing: MetadataRoute.Sitemap = (
    [
      { url: BASE_URL, priority: 1.0, changeFrequency: "monthly" },
      { url: `${BASE_URL}/about`, priority: 0.9, changeFrequency: "monthly" },
      { url: `${BASE_URL}/products`, priority: 0.9, changeFrequency: "monthly" },
      { url: `${BASE_URL}/oem-odm`, priority: 0.9, changeFrequency: "monthly" },
      { url: `${BASE_URL}/projects`, priority: 0.8, changeFrequency: "monthly" },
      { url: `${BASE_URL}/contact`, priority: 0.8, changeFrequency: "yearly" },
    ] as const
  ).map((e) => ({ ...e, lastModified: now }));

  const categoryPages: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${BASE_URL}/products/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE_URL}/products/${p.category}/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const projectPages: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${BASE_URL}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...marketing, ...categoryPages, ...productPages, ...projectPages];
}
