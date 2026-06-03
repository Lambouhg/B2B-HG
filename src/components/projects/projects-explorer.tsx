"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  type Project,
  type ProjectRegion,
  type ProjectType,
  projectRegions,
  projectTypes,
} from "@/lib/content/projects";
import { cn } from "@/lib/utils";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [region, setRegion] = useState<ProjectRegion | "All">("All");
  const [type, setType] = useState<ProjectType | "All">("All");

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (region === "All" || p.region === region) &&
          (type === "All" || p.type === type),
      ),
    [projects, region, type],
  );

  return (
    <div className="container-page py-12 md:py-16">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-border/70 py-5">
        <FilterRow
          label="Region"
          options={["All", ...projectRegions]}
          value={region}
          onChange={(v) => setRegion(v as ProjectRegion | "All")}
        />
        <FilterRow
          label="Type"
          options={["All", ...projectTypes]}
          value={type}
          onChange={(v) => setType(v as ProjectType | "All")}
        />
        <p className="ml-auto text-xs text-muted-foreground">
          {filtered.length} of {projects.length} projects
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-md border border-border/70 bg-secondary/30 p-10 text-center">
          <p className="font-serif text-xl text-foreground">
            No projects match those filters.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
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
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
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
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                {p.summary}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              value === opt
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-background text-foreground/75 hover:bg-secondary",
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
