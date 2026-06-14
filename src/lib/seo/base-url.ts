/**
 * Site base URL — single source of truth for canonical / sitemap /
 * structured data / OG image URLs.
 *
 * In prod: set NEXT_PUBLIC_SITE_URL to the deployed domain.
 * In dev: defaults to the production canonical so JSON-LD URLs match
 * what crawlers will eventually see.
 */
export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hoanggiafurniture.com";

/** Build an absolute URL from a path. Path may start with "/" or not. */
export function absolute(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const trimmedBase = BASE_URL.replace(/\/$/, "");
  const trimmedPath = path.startsWith("/") ? path : `/${path}`;
  return trimmedBase + trimmedPath;
}
