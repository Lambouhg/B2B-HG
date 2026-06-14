import type { Metadata } from "next";
import { Clock, ShieldCheck, Users } from "lucide-react";
import { QuoteForm } from "@/components/quote/quote-form";
import { BrandPill } from "@/components/brand/brand-pill";
import { CertLogo } from "@/components/brand/cert-logo";
import { certifications } from "@/lib/content/certifications";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  title: {
    absolute: "Request a Quote · Outdoor Furniture OEM · Hoang Gia",
  },
  description:
    "Send your outdoor furniture brief — distributor, hospitality, OEM, or large project. A sales engineer at Hoang Gia responds within one business day.",
  alternates: { canonical: "/request-quote" },
  openGraph: {
    title: "Request a Quote · Outdoor Furniture OEM · Hoang Gia",
    description:
      "Distributor, hospitality, or OEM brief. Response within one business day.",
    url: "/request-quote",
  },
};

export default function RequestQuotePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border/60 bg-background">
        <div className="container-page py-16 md:py-20">
          <div className="max-w-3xl">
            <BrandPill>Request a Quote</BrandPill>
            <h1 className="mt-6 font-serif">
              Tell us about your project.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              A short brief — products of interest, indicative volume, target
              timing, shipping destination. We respond within one business day
              with materials, MOQ, and a realistic lead time.
            </p>
          </div>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="bg-secondary/40">
        <div className="container-page grid gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-16">
          <div className="md:col-span-8">
            <QuoteForm />
          </div>

          <aside className="md:col-span-4">
            <div className="sticky top-28 space-y-6">
              <TrustCard
                icon={Clock}
                title="One business day"
                body="A named sales engineer reads every brief. You'll get a real reply, not a templated bounce."
              />
              <TrustCard
                icon={Users}
                title="Talk to a person"
                body="Founders and design leads handle qualified briefs directly. No call centers, no SDR funnels."
              />

              <div className="rounded-md border border-border/70 bg-background p-6">
                <ShieldCheck className="size-5 text-[color:var(--brass)]" />
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground/70">
                  Independently certified
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-3">
                  {certifications.map((c) => (
                    <li key={c.code} className="flex justify-center">
                      <CertLogo code={c.code} size={90} />
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Your details stay with our sales team. No retention beyond
                this brief, no resale, no marketing list. Reach us directly at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-foreground underline-offset-2 hover:underline"
                >
                  {site.email}
                </a>{" "}
                if you prefer email.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function TrustCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-md border border-border/70 bg-background p-6">
      <Icon className="size-5 text-[color:var(--brass)]" />
      <h3 className="mt-4 font-serif text-lg text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}
