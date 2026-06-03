/**
 * Hoang Gia brand identity — IMMUTABLE.
 *
 * These colors are the registered brand mark. They appear on the logo,
 * loader, and base chrome (header/footer body, footer top strip). They
 * do NOT change with theme variants.
 *
 * For theme-driven surfaces (CTA buttons, hairlines, accent icons,
 * section headings), use the CSS tokens in `src/app/globals.css`
 * instead — `bg-primary`, `text-[color:var(--brass)]`, etc.
 *
 * @see docs/canary-sync-and-theme-plan.md
 */
export const BRAND = {
  /** Brand canary yellow — logo fill, header CTA, accent stripes. */
  yellow: "#F4E13B",
  /** Hover / pressed variant of the brand yellow. */
  yellowDeep: "#E0CC1F",
  /** Brand ink — header/footer base, logo outline, ink-on-yellow text. */
  ink: "#111111",
  /** Brand off-white — page surfaces inside the dark chrome. */
  cream: "#FAFAF7",
} as const;

export type BrandColor = (typeof BRAND)[keyof typeof BRAND];
