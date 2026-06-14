import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/lib/content/site";
import { certifications } from "@/lib/content/certifications";
import { BrandPill } from "@/components/brand/brand-pill";
import { StatsBand } from "@/components/brand/stats-band";
import { CertLogo } from "@/components/brand/cert-logo";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: {
    absolute:
      "About Hoang Gia Co., Ltd. · 17 Years Outdoor Furniture Vietnam",
  },
  description:
    "Hoang Gia Co., Ltd. — 17 years manufacturing outdoor furniture from an 18,000 m² facility in Gia Lai, Vietnam. Aluminum, steel, wood, wicker. FSC and BSCI certified.",
  alternates: { canonical: "/about" },
  openGraph: {
    title:
      "About Hoang Gia Co., Ltd. · 17 Years Outdoor Furniture Vietnam",
    description:
      "Outdoor furniture manufacturer with 17 years of craft. OEM/ODM partner. FSC, BSCI, ISO 9001, TÜV certified.",
    url: "/about",
  },
};

const timeline = [
  {
    year: "2008",
    title: "Workshop founded",
    body: "A small team in Gia Lai begins exporting wicker furniture to European distributors.",
  },
  {
    year: "2014",
    title: "Facility expansion",
    body: "Move into a dedicated production complex, adding aluminum and steel fabrication lines.",
  },
  {
    year: "2018",
    title: "ODM design office",
    body: "In-house design and engineering team set up to co-develop collections with international brands.",
  },
  {
    year: "2022",
    title: "BSCI + FSC certified",
    body: "Independent social compliance audit and chain-of-custody certification across wood streams.",
  },
  {
    year: "2025",
    title: "18,000 m² facility",
    body: "Current footprint shipping 60–80 containers a month to forty countries.",
  },
];

const leadership = [
  {
    name: "Dien Nguyen",
    role: "Co-founder · Operations",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Hoang Tran",
    role: "Co-founder · Sales",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Linh Pham",
    role: "Head of Design",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80",
  },
];

const factoryImages = [
  "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-secondary/40">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1565623833408-d77e39b88af6?auto=format&fit=crop&w=2400&q=80"
            alt="Hoang Gia furniture facility"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/55" />
        </div>
        <div className="container-page relative flex min-h-[60vh] flex-col justify-end py-24 md:min-h-[70vh] md:py-32">
          <div className="max-w-3xl text-background fade-up">
            <BrandPill>About Hoang Gia</BrandPill>
            <h1 className="mt-6 font-serif text-background">
              Seventeen years of craft,
              <br />
              one tide-tested standard.
            </h1>
          </div>
        </div>
      </section>

      {/* Story intro */}
      <section className="bg-background">
        <div className="container-page grid gap-12 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-5">
            <p className="eyebrow">Our story</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">From workshop to global partner.</h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-foreground/85 md:col-span-7">
            <p>
              <span className="font-semibold text-foreground">
                {site.englishName}
              </span>{" "}
              specializes in outdoor furniture manufacturing — aluminum, steel,
              and stainless steel combined with wood, poly-wood, performance
              fabric, and PE wicker. From an 18,000 m² facility in Gia Lai, we
              build for the coastal, tropical, and high-UV environments where
              lesser furniture fails.
            </p>
            <p>
              We comprehensively meet customer needs across both OEM and ODM
              ranges — for outdoor primarily, and indoor extensions of the
              same programs on request. Brands, hotels, and distributors come
              to us with anything from a moodboard to an engineered drawing
              pack; we take it from brief to container-on-vessel against a
              checklist refined over nearly two decades.
            </p>
            <p>
              Material research and trending design sit at the core of our
              work. The goal: deliver modern, economical living to your end
              customers — without compromising the quality that keeps furniture
              looking new after three seasons of sun, salt, and rain.
            </p>
          </div>
        </div>
      </section>

      {/* Brand stats band — yellow brand moment */}
      <StatsBand stats={site.stats} caption="At a glance" />

      {/* Timeline */}
      <section className="bg-background">
        <div className="container-page py-24 md:py-32">
          <div className="max-w-xl">
            <p className="eyebrow">Milestones</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">A seventeen-year arc.</h2>
          </div>

          <ol className="mt-16 space-y-12 border-l border-border md:space-y-16 md:pl-10">
            {timeline.map((t) => (
              <li
                key={t.year}
                className="relative grid gap-3 md:grid-cols-12 md:gap-8"
              >
                <span className="absolute -left-[34px] mt-2 size-2 rounded-full bg-[color:var(--brass)] md:-left-[44px]" />
                <div className="md:col-span-3">
                  <p className="font-serif text-2xl text-foreground">
                    {t.year}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-serif text-xl text-foreground">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Factory grid */}
      <section className="bg-secondary/40">
        <div className="container-page py-24 md:py-32">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow">Inside the factory</p>
              <div className="hairline mt-3" />
              <h2 className="mt-6">Where the work happens.</h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-right">
              Schedule a virtual or on-site walkthrough — we will host you for a
              shift change and a full QC review.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {factoryImages.map((src, idx) => (
              <div
                key={src}
                className={`relative overflow-hidden rounded-md bg-secondary ${
                  idx === 0 ? "md:col-span-2 md:row-span-2 aspect-[4/3]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={src}
                  alt="Factory floor"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-background">
        <div className="container-page py-24 md:py-32">
          <div className="max-w-xl">
            <p className="eyebrow">Leadership</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">A team you talk to directly.</h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {leadership.map((m) => (
              <div key={m.name}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-5 font-serif text-xl text-foreground">
                  {m.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-secondary/40">
        <div className="container-page py-24 md:py-32">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow">Certifications</p>
              <div className="hairline mt-3" />
              <h2 className="mt-6">Audited. Documented. Repeatable.</h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                Our certifications cover responsibly sourced materials,
                independent product testing, and audited social standards across
                every production line.
              </p>
            </div>
            <div className="md:col-span-7">
              <ul
                className="grid gap-px overflow-hidden rounded-md sm:grid-cols-2"
                style={{ backgroundColor: BRAND.ink }}
              >
                {certifications.map((c) => (
                  <li
                    key={c.code}
                    className="p-6 text-white md:p-8"
                    style={{ backgroundColor: BRAND.ink }}
                  >
                    <CertLogo code={c.code} size={110} />
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                      {c.name}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/80">
                      {c.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="container-page grid items-center gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-background/65">
              Want to visit?
            </p>
            <h2 className="mt-4 font-serif text-background">
              Tour the facility — virtually or in person.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <ButtonLink
              href="/contact"
              className="h-12 px-7 text-sm font-semibold"
            >
              Book a tour
              <ArrowRight className="ml-1 size-4" />
            </ButtonLink>
            <ButtonLink
              href="/download-catalog"
              variant="outline"
              className="h-12 border-background/30 bg-transparent px-7 text-sm text-background hover:bg-background/10 hover:text-background"
            >
              Download catalog
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
