import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

export function CtaStrip() {
  return (
    <section className="bg-foreground text-background">
      <div className="container-page grid items-center gap-10 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.22em] text-background/65">
            Ready to source?
          </p>
          <h2 className="mt-4 font-serif text-background">
            Tell us about your project.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-background/80">
            A sales engineer responds within one business day — with material
            options, indicative MOQ, and a realistic timeline.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          <ButtonLink
            href="/request-quote"
            className="h-12 px-7 text-sm font-semibold"
          >
            Request a Quote
            <ArrowRight className="ml-1 size-4" />
          </ButtonLink>
          <ButtonLink
            href="/contact"
            variant="outline"
            className="h-12 border-background/30 bg-transparent px-7 text-sm text-background hover:bg-background/10 hover:text-background"
          >
            Contact sales
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
