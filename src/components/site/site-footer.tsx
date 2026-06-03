import Link from "next/link";
import { Logo } from "./logo";
import { nav, site } from "@/lib/content/site";
import { certifications } from "@/lib/content/certifications";
import { BRAND } from "@/lib/brand";

/**
 * SiteFooter — dark chrome slab.
 *
 * Color strategy:
 *  - Body bg + top yellow strip + logo → BRAND identity (immutable)
 *  - Section headings + link hover → `var(--brass)` theme token
 *    (currently canary yellow, shifts if theme changes)
 */
export function SiteFooter() {
  return (
    <footer className="mt-24 text-white" style={{ backgroundColor: BRAND.ink }}>
      {/* Top brand strip — yellow band above the dark slab */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: BRAND.yellow }}
        aria-hidden="true"
      />

      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Logo variant="inverted" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
              {site.description}
            </p>

            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--brass)]">
                Certified by
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {certifications.map((c) => (
                  <li
                    key={c.code}
                    className="font-serif text-base text-white/90"
                  >
                    {c.code}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--brass)]">
              Explore
            </h4>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 transition-colors hover:text-[color:var(--brass)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit + sales */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--brass)]">
              Visit
            </h4>
            <address className="mt-5 not-italic text-sm leading-relaxed text-white/85">
              {site.address.line}
              <br />
              {site.address.city}
            </address>

            <h4 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--brass)]">
              Sales
            </h4>
            <ul className="mt-5 space-y-2 text-sm text-white/85">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="underline-offset-2 transition-colors hover:text-[color:var(--brass)] hover:underline"
                >
                  {site.email}
                </a>
              </li>
              {site.phones.map((p) => (
                <li key={p}>
                  <a
                    href={`tel:${p.replace(/\s/g, "")}`}
                    className="underline-offset-2 transition-colors hover:text-[color:var(--brass)] hover:underline"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hairline divider in dim white */}
        <div className="my-10 h-px w-full bg-white/10" />

        <div className="flex flex-col gap-3 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}. All rights
            reserved.
          </p>
          <p>
            OEM &amp; ODM outdoor furniture, manufactured in Gia Lai, Vietnam.
          </p>
        </div>
      </div>
    </footer>
  );
}
