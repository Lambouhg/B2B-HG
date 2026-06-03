import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";

const steps = [
  { n: "01", label: "Brief & Concept" },
  { n: "02", label: "Design & Engineering" },
  { n: "03", label: "Prototype & Sampling" },
  { n: "04", label: "Tooling" },
  { n: "05", label: "Production & QC" },
  { n: "06", label: "Logistics" },
];

export function OemTeaser() {
  return (
    <section className="bg-secondary/40">
      <div className="container-page grid items-center gap-12 py-24 md:grid-cols-12 md:py-32">
        <div className="md:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md md:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1600&q=80"
              alt="Hoang Gia production floor"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-6 md:pl-8 lg:pl-14">
          <p className="eyebrow">OEM · ODM</p>
          <div className="hairline mt-3" />
          <h2 className="mt-6">
            Your collection,
            <br />
            engineered end-to-end.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            From a moodboard to a fully tooled production line. We co-develop
            with brands and design studios, owning the path from brief to
            container-on-vessel.
          </p>

          <ol className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5">
            {steps.map((s) => (
              <li key={s.n} className="flex items-baseline gap-4">
                <span className="font-serif text-base text-[color:var(--brass)]">
                  {s.n}
                </span>
                <span className="text-sm text-foreground/85">{s.label}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <ButtonLink
              href="/oem-odm"
              variant="outline"
              className="h-11 px-6 text-sm"
            >
              Explore the process
              <ArrowRight className="ml-1 size-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
