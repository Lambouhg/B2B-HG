import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { BrandPill } from "@/components/brand/brand-pill";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-secondary/30">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80"
          alt="Outdoor lounge collection at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/15" />
      </div>

      <div className="container-page relative flex min-h-[78vh] flex-col justify-end py-24 md:min-h-[88vh] md:py-32 lg:py-40">
        <div className="max-w-2xl text-background fade-up">
          <BrandPill>Outdoor Furniture · OEM &amp; ODM · Vietnam</BrandPill>
          <h1 className="mt-6 font-serif text-background">
            Outdoor furniture,
            <br />
            crafted in Vietnam.
          </h1>
          <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-background/85">
            Aluminum, steel, and stainless steel combined with wood, poly-wood,
            performance fabric, and PE wicker. Seventeen years of OEM and ODM
            partnership for hospitality groups, distributors, and design houses
            across forty countries — outdoor at our core, indoor extensions on
            request.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink
              href="/request-quote"
              className="h-12 px-7 text-sm font-semibold"
            >
              Request a Quote
              <ArrowRight className="ml-1 size-4" />
            </ButtonLink>
            <ButtonLink
              href="/download-catalog"
              variant="outline"
              className="h-12 border-background/40 bg-transparent px-7 text-sm text-background hover:bg-background/10 hover:text-background"
            >
              <Download className="mr-1 size-4" />
              Download Catalog
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
