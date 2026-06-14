import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, getProjectBySlug } from "@/lib/content/projects";
import { ButtonLink } from "@/components/ui/button-link";
import { BrandPill } from "@/components/brand/brand-pill";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, projectSchema } from "@/lib/seo/schema";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProjectBySlug(slug);
  if (!p) return {};
  const title = `${p.title} · ${p.region} ${p.type} ${p.year} · Hoang Gia`;
  const description = p.summary;
  const url = `/projects/${p.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: [p.cover],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [p.cover],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Projects", url: "/projects" },
          { name: project.title, url: `/projects/${project.slug}` },
        ])}
      />

      <section className="relative isolate overflow-hidden bg-secondary/40">
        <div className="absolute inset-0 -z-10">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />
        </div>
        <div className="container-page relative flex min-h-[60vh] flex-col justify-end py-20 md:min-h-[70vh] md:py-28">
          <div className="max-w-3xl text-background fade-up">
            <BrandPill>
              {project.region} · {project.type} · {project.year}
            </BrandPill>
            <h1 className="mt-6 font-serif text-background">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-background/85">
              {project.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Scope */}
      <section className="border-b border-border/60 bg-background">
        <div className="container-page py-14 md:py-16">
          <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
            {project.scope.map((s) => (
              <div key={s.label}>
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  {s.label}
                </p>
                <p className="mt-2 font-serif text-2xl md:text-3xl text-foreground">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="bg-background">
        <div className="container-page grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <p className="eyebrow">Client</p>
            <div className="hairline mt-3" />
            <p className="mt-6 font-serif text-xl text-foreground">
              {project.client}
            </p>

            <p className="mt-10 eyebrow">Materials</p>
            <div className="hairline mt-3" />
            <ul className="mt-6 space-y-2 text-sm text-foreground/85">
              {project.materials.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-foreground/85 md:col-span-8">
            {project.description.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-secondary/40">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-4 md:grid-cols-2">
            {project.gallery.map((src, i) => (
              <div
                key={src}
                className={`relative overflow-hidden rounded-md bg-secondary ${
                  i === 0
                    ? "md:col-span-2 aspect-[16/9]"
                    : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={src}
                  alt={`${project.title} — image ${i + 1}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      {project.quote && (
        <section className="bg-background">
          <div className="container-page py-20 md:py-28">
            <figure className="mx-auto max-w-3xl text-center">
              <blockquote className="font-serif text-2xl leading-snug text-foreground md:text-3xl">
                &ldquo;{project.quote.body}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                — {project.quote.attribution}
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* Prev / next + CTA */}
      <section className="border-t border-border/60 bg-secondary/40">
        <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className="eyebrow">Sourcing something similar?</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl">
              Tell us about your project.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/request-quote" className="h-11 px-6 text-sm">
                Request a Quote
                <ArrowRight className="ml-1 size-4" />
              </ButtonLink>
              <ButtonLink
                href="/oem-odm"
                variant="outline"
                className="h-11 px-6 text-sm"
              >
                Explore OEM / ODM
              </ButtonLink>
            </div>
          </div>

          <div className="md:col-span-5 md:border-l md:border-border/70 md:pl-10">
            <div className="grid grid-cols-2 gap-6">
              <Link
                href={`/projects/${prev.slug}`}
                className="group block"
              >
                <p className="flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <ArrowLeft className="size-3.5" /> Previous
                </p>
                <p className="mt-2 font-serif text-base text-foreground/90 transition-colors group-hover:text-foreground">
                  {prev.title}
                </p>
              </Link>
              <Link
                href={`/projects/${next.slug}`}
                className="group block text-right"
              >
                <p className="flex items-center justify-end gap-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Next <ArrowRight className="size-3.5" />
                </p>
                <p className="mt-2 font-serif text-base text-foreground/90 transition-colors group-hover:text-foreground">
                  {next.title}
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
