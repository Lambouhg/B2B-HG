import { site } from "@/lib/content/site";
import { certifications } from "@/lib/content/certifications";
import { StatsBand } from "@/components/brand/stats-band";

export function TrustStrip() {
  return (
    <>
      {/* Yellow brand moment — stats panel */}
      <StatsBand stats={site.stats} />

      {/* Cert acknowledgment band — cream, restrained */}
      <section className="border-b border-border/60 bg-background">
        <div className="container-page flex flex-col items-center justify-center gap-5 py-10 md:flex-row md:gap-10 md:py-12">
          <p className="eyebrow text-center">Independently certified by</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 md:justify-end">
            {certifications.map((c) => (
              <li
                key={c.code}
                className="font-serif text-xl tracking-wide text-foreground/85"
              >
                {c.code}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
