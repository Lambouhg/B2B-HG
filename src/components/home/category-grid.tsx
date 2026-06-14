import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/content/categories";

export function CategoryGrid() {
  return (
    <section className="bg-background">
      <div className="container-page py-24 md:py-32">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Collections</p>
            <div className="hairline mt-3" />
            <h2 className="mt-6">Designed for the outdoors.</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-right">
            Five outdoor families engineered for coastal, tropical, and
            high-UV environments — ready for white-label or full custom
            development. Indoor extensions of the same programs are available
            on request.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, idx) => (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              className={`group relative block overflow-hidden rounded-md bg-secondary/60 ${
                idx === 0 ? "lg:row-span-2 lg:aspect-auto" : "aspect-[4/5]"
              }`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <div className="flex items-end justify-between gap-3 text-background">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-background/70">
                      Collection
                    </p>
                    <h3 className="mt-2 font-serif text-2xl md:text-3xl text-background">
                      {cat.name}
                    </h3>
                  </div>
                  <ArrowUpRight className="size-5 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" />
                </div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-background/85">
                  {cat.blurb}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
