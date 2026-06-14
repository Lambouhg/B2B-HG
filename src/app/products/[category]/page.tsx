import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/content/categories";
import { getProductsByCategory } from "@/lib/content/products-data";
import { ProductsExplorer } from "@/components/products/products-explorer";
import { BrandPill } from "@/components/brand/brand-pill";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schema";

type Params = { category: string };

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  if (!cat) return {};
  const title = `Outdoor ${cat.name} · OEM Wholesale · Hoang Gia Vietnam`;
  const description = `${cat.blurb} OEM and ODM ready. Aluminum, steel, wood, and PE wicker options. Engineered for coastal, tropical, and high-UV environments.`;
  const url = `/products/${cat.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;
  const cat = categories.find((c) => c.slug === category);
  if (!cat) notFound();

  const list = getProductsByCategory(category);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Collections", url: "/products" },
          { name: cat.name, url: `/products/${cat.slug}` },
        ])}
      />

      <section className="relative isolate overflow-hidden bg-secondary/40">
        <div className="absolute inset-0 -z-10">
          <Image
            src={cat.image}
            alt={cat.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/55" />
        </div>
        <div className="container-page relative flex min-h-[45vh] flex-col justify-end py-20 md:min-h-[55vh] md:py-28">
          <div className="max-w-3xl text-background fade-up">
            <BrandPill>Collection</BrandPill>
            <h1 className="mt-6 font-serif text-background">{cat.name}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85">
              {cat.blurb}
            </p>
          </div>
        </div>
      </section>

      <ProductsExplorer products={list} fixedCategory={category} />

      {/* Cross-link: the other collections */}
      <section className="border-t border-border/60 bg-secondary/40">
        <div className="container-page py-20 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Explore other collections</p>
              <div className="hairline mt-3" />
              <h2 className="mt-6 font-serif text-3xl md:text-4xl">
                Four more families.
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm tracking-wide text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              All collections →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories
              .filter((c) => c.slug !== category)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-md bg-secondary"
                >
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-5">
                    <div className="flex items-end justify-between gap-2 text-background">
                      <h3 className="font-serif text-lg">{c.name}</h3>
                      <ArrowUpRight className="size-4 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" />
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
