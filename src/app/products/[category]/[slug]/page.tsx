import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/content/products-data";
import { categories } from "@/lib/content/categories";
import { ProductGallery } from "@/components/products/product-gallery";
import { AddToInquiry } from "@/components/products/add-to-inquiry";
import { ProductCard } from "@/components/products/product-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Separator } from "@/components/ui/separator";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, productSchema } from "@/lib/seo/schema";

type Params = { category: string; slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return {};
  const materials = p.materials.slice(0, 2).join(" + ");
  const title = `${p.name} · ${materials} · OEM Outdoor · Hoang Gia`;
  const description = `${p.blurb} ${p.style} outdoor. MOQ ${p.moq} units, ${p.leadTimeWeeks}-week lead time. OEM and ODM ready.`;
  const url = `/products/${p.category}/${p.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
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

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || product.category !== category) notFound();

  const cat = categories.find((c) => c.slug === product.category);
  const related = getRelatedProducts(product.related);

  return (
    <>
      <JsonLd data={productSchema(product)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Collections", url: "/products" },
          ...(cat
            ? [{ name: cat.name, url: `/products/${cat.slug}` }]
            : []),
          {
            name: product.name,
            url: `/products/${product.category}/${product.slug}`,
          },
        ])}
      />

      <section className="bg-background">
        <div className="container-page pt-10 md:pt-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1 text-xs text-muted-foreground"
          >
            <Link
              href="/products"
              className="transition-colors hover:text-foreground"
            >
              Collections
            </Link>
            <ChevronRight className="size-3.5" />
            {cat && (
              <>
                <Link
                  href={`/products/${cat.slug}`}
                  className="transition-colors hover:text-foreground"
                >
                  {cat.name}
                </Link>
                <ChevronRight className="size-3.5" />
              </>
            )}
            <span className="text-foreground/80">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-page grid gap-10 py-10 md:grid-cols-2 md:gap-14 md:py-16">
          <ProductGallery images={product.gallery} alt={product.name} />

          <div className="md:pl-4 lg:pl-8">
            <p className="eyebrow">{cat?.name}</p>
            <div className="hairline mt-3" />
            <h1 className="mt-6">{product.name}</h1>

            <p className="mt-6 text-base leading-relaxed text-foreground/85">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {product.materials.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-foreground/80"
                >
                  {m}
                </span>
              ))}
              <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-foreground/80">
                {product.style}
              </span>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 rounded-md border border-border/70 bg-secondary/30 p-5">
              <Spec label="MOQ" value={`${product.moq} units`} />
              <Spec label="Lead time" value={`${product.leadTimeWeeks} wks`} />
              <Spec label="Packaging" value={product.packaging.split("·")[0].trim()} />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <AddToInquiry slug={product.slug} variant="wide" />
              <ButtonLink
                href="/request-quote"
                variant="outline"
                className="h-11 w-full text-sm"
              >
                Request a quote
              </ButtonLink>
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              All MOQ and lead times are indicative. Final quotation depends on
              configuration, shipping destination, and current factory load.
            </p>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-secondary/30">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="eyebrow">Specifications</p>
              <div className="hairline mt-3" />
              <h2 className="mt-6 font-serif text-3xl">Built to the
                last centimeter.</h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Configuration, finish, and color can all be adjusted for OEM
                production. Talk to our team about custom dimensions.
              </p>
            </div>

            <div className="md:col-span-8">
              <SpecTable
                title="Dimensions"
                rows={product.dimensions.map((d) => [d.label, d.value])}
              />
              <Separator className="my-8" />
              <SpecTable
                title="Finishes"
                rows={product.finishes.map((f, i) => [
                  i === 0 ? "Frame finish" : "Also available",
                  f,
                ])}
              />
              <Separator className="my-8" />
              <SpecTable
                title="Colors / upholstery"
                rows={product.colors.map((c, i) => [
                  i === 0 ? "Primary" : "Also available",
                  c,
                ])}
              />
              <Separator className="my-8" />
              <SpecTable
                title="Use cases"
                rows={[["Suitable for", product.useCases.join(", ")]]}
              />
              <Separator className="my-8" />
              <SpecTable
                title="Logistics"
                rows={[
                  ["Packaging", product.packaging],
                  ["MOQ", `${product.moq} units`],
                  ["Lead time", `${product.leadTimeWeeks} weeks`],
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-background">
          <div className="container-page py-20 md:py-28">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Related</p>
                <div className="hairline mt-3" />
                <h2 className="mt-6 font-serif text-3xl">
                  Pairs well with.
                </h2>
              </div>
              <Link
                href="/products"
                className="text-sm tracking-wide text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                Browse all →
              </Link>
            </div>

            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-serif text-base text-foreground">{value}</p>
    </div>
  );
}

function SpecTable({
  title,
  rows,
}: {
  title: string;
  rows: [string, string][];
}) {
  return (
    <div>
      <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        {title}
      </p>
      <dl className="divide-y divide-border/70">
        {rows.map(([label, value], i) => (
          <div
            key={`${label}-${i}`}
            className="grid grid-cols-3 gap-4 py-3 text-sm"
          >
            <dt className="col-span-1 text-muted-foreground">{label}</dt>
            <dd className="col-span-2 text-foreground/90">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
