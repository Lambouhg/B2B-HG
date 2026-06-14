import type { Metadata } from "next";
import Image from "next/image";
import { projects } from "@/lib/content/projects";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { BrandPill } from "@/components/brand/brand-pill";

export const metadata: Metadata = {
  title: {
    absolute:
      "Outdoor Furniture Projects · Resort Cases · Hoang Gia Vietnam",
  },
  description:
    "Selected outdoor furniture projects — hospitality, residential, restaurant, and distributor programs across Europe, North America, the Middle East, and Asia Pacific.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Outdoor Furniture Projects · Resort Cases · Hoang Gia Vietnam",
    description:
      "Hospitality, residential, restaurant, and distributor programs shipped across 40+ countries.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-secondary/40">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=80"
            alt="Project showcase"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/55" />
        </div>
        <div className="container-page relative flex min-h-[45vh] flex-col justify-end py-20 md:min-h-[55vh] md:py-28">
          <div className="max-w-3xl text-background fade-up">
            <BrandPill>Selected Work</BrandPill>
            <h1 className="mt-6 font-serif text-background">
              Shipped, on schedule.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85">
              Recent outdoor programs for hotels, restaurants, distributors,
              and private residences. Some clients prefer to stay unnamed —
              we honor that.
            </p>
          </div>
        </div>
      </section>

      <ProjectsExplorer projects={projects} />
    </>
  );
}
