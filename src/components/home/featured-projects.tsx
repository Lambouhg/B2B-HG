import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content/projects";

export function FeaturedProjects() {
  return (
    <section className="bg-background">
      <div className="container-page py-24 md:py-32">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Selected Work</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">Shipped, on schedule.</h2>
          </div>
          <Link
            href="/projects"
            className="text-sm tracking-wide text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            All projects →
          </Link>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
                <Image
                  src={p.cover}
                  alt={p.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {p.region} · {p.type} · {p.year}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-foreground">
                    {p.title}
                  </h3>
                </div>
                <ArrowUpRight className="mt-1 size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
