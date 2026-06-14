import type { Metadata } from "next";
import Image from "next/image";
import {
  PencilRuler,
  Factory,
  FileSearch,
  PackageCheck,
  Ship,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { OemForm } from "@/components/oem/oem-form";
import { projects } from "@/lib/content/projects";
import Link from "next/link";
import { BrandPill } from "@/components/brand/brand-pill";
import { StatsBand } from "@/components/brand/stats-band";

export const metadata: Metadata = {
  title: {
    absolute:
      "OEM ODM Outdoor Furniture Manufacturing · Vietnam · Hoang Gia",
  },
  description:
    "End-to-end OEM and ODM outdoor furniture manufacturing from Vietnam. Brief to container — in-house design, engineering, sampling, tooling, production, QC, and global logistics.",
  alternates: { canonical: "/oem-odm" },
  openGraph: {
    title: "OEM ODM Outdoor Furniture Manufacturing · Vietnam · Hoang Gia",
    description:
      "From brief to container — in-house design, engineering, tooling, QC, and global logistics. 17+ years.",
    url: "/oem-odm",
  },
};

type Step = {
  n: string;
  icon: LucideIcon;
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    n: "01",
    icon: FileSearch,
    title: "Brief & concept",
    body: "We start with a kickoff call to map your moodboard, target retail price, MOQ, and lead time. You leave with a written scope and a sample plan.",
  },
  {
    n: "02",
    icon: PencilRuler,
    title: "Design & engineering",
    body: "Our in-house design and engineering team translates references into manufacturable drawings — dimensions, materials, hardware, and finish callouts.",
  },
  {
    n: "03",
    icon: Sparkles,
    title: "Prototype & sampling",
    body: "Photographed samples typically within four to six weeks. Revisions reviewed live on video, with material swaps and finish iterations as needed.",
  },
  {
    n: "04",
    icon: Factory,
    title: "Tooling",
    body: "We tool to your final spec — dies for cast aluminum, custom weaves for wicker, finish lines for proprietary colors.",
  },
  {
    n: "05",
    icon: PackageCheck,
    title: "Production & QC",
    body: "Documented in-line and end-of-line QC, with your inspection rep welcome on the floor. Loading photos for every container.",
  },
  {
    n: "06",
    icon: Ship,
    title: "Logistics",
    body: "Direct relationships with the major lines for Asia, EU, and US lanes. Door-to-door options on request.",
  },
];

const capabilities = [
  { value: "30 +", label: "Tooling engineers" },
  { value: "5 ha", label: "Total facility" },
  { value: "4 wks", label: "Typical sampling" },
  { value: "10 –14", label: "Wks production lead time" },
];

const materialLibrary = [
  {
    name: "Powder-coated aluminum",
    detail: "20 + house finishes plus custom matching",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Steel & stainless steel",
    detail:
      "Galvanized and bead-blasted finishes for outdoor structural frames and indoor framework",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "FSC teak & hardwoods",
    detail: "Chain-of-custody, certified plantations",
    image:
      "https://images.unsplash.com/photo-1565623833408-d77e39b88af6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "PE wicker & rope",
    detail: "Olefin, HDPE, polyester weave families — UV stable",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Poly-wood & ceramic tops",
    detail: "Recycled HDPE planks, large-format porcelain",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Performance fabric & cushions",
    detail:
      "Sunbrella, marine-grade polyester, custom embroidery for branded retail",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
  },
];

const oemProjects = projects
  .filter((p) => p.type === "Distributor" || p.type === "Hospitality")
  .slice(0, 3);

export default function OemPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-secondary/40">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=2400&q=80"
            alt="Production floor"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>
        <div className="container-page relative flex min-h-[55vh] flex-col justify-end py-20 md:min-h-[65vh] md:py-28">
          <div className="max-w-3xl text-background fade-up">
            <BrandPill>OEM · ODM Partner</BrandPill>
            <h1 className="mt-6 font-serif text-background">
              Your collection,
              <br />
              manufactured end-to-end.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85">
              We co-develop outdoor collections — and indoor extensions of
              the same programs — with brands, distributors, and design
              studios. We own the path from brief to container-on-vessel.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities — yellow brand moment */}
      <StatsBand stats={capabilities} caption="In-house capability" />

      {/* Process timeline */}
      <section className="bg-background">
        <div className="container-page py-24 md:py-32">
          <div className="max-w-xl">
            <p className="eyebrow">The process</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">Six steps. One owner.</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Each step has a named owner on our side — you talk to the same
              person for design questions as you do for QC and shipping.
            </p>
          </div>

          <ol className="mt-16 grid gap-px overflow-hidden rounded-md bg-border md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="bg-background p-7 md:p-8">
                <div className="flex items-center gap-3 text-[color:var(--brass)]">
                  <s.icon className="size-5" />
                  <span className="font-serif text-base">{s.n}</span>
                </div>
                <h3 className="mt-5 font-serif text-xl text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Material library */}
      <section className="bg-secondary/40">
        <div className="container-page py-24 md:py-32">
          <div className="max-w-xl">
            <p className="eyebrow">Material library</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">A deep bench of materials.</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              We hold large stocks of our core material families, with sample
              chips available on request.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {materialLibrary.map((m) => (
              <div
                key={m.name}
                className="overflow-hidden rounded-md border border-border/60 bg-background"
              >
                <div className="relative aspect-[16/9] bg-secondary">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-foreground">
                    {m.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {m.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini case studies */}
      <section className="bg-background">
        <div className="container-page py-24 md:py-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Selected OEM work</p>
              <div className="hairline mt-3" />
              <h2 className="mt-6">Shipped programs.</h2>
            </div>
            <Link
              href="/projects"
              className="text-sm tracking-wide text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              All projects →
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {oemProjects.map((p) => (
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
                <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {p.region} · {p.year}
                </p>
                <h3 className="mt-2 font-serif text-lg text-foreground">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {p.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-secondary/40">
        <div className="container-page grid gap-12 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-5">
            <p className="eyebrow">Start a project</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">
              Tell us what
              <br />
              you have in mind.
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
              A few lines is enough to start. Our design lead will respond with
              questions, a rough material direction, and a realistic timeline.
            </p>
          </div>
          <div className="md:col-span-7">
            <OemForm />
          </div>
        </div>
      </section>
    </>
  );
}
