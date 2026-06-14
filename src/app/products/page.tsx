import type { Metadata } from "next";
import Image from "next/image";
import { products } from "@/lib/content/products-data";
import { ProductsExplorer } from "@/components/products/products-explorer";
import { BrandPill } from "@/components/brand/brand-pill";

export const metadata: Metadata = {
  title: {
    absolute: "Outdoor Furniture Catalog · OEM ODM · Hoang Gia Vietnam",
  },
  description:
    "Full Hoang Gia outdoor furniture catalog — modular sofas, dining sets, sun loungers, tables, daybeds. Aluminum, steel, wood, PE wicker. OEM and ODM ready.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Outdoor Furniture Catalog · OEM ODM · Hoang Gia Vietnam",
    description:
      "5 collections, modular sofas to sun loungers. Aluminum, steel, wood, PE wicker. OEM/ODM ready.",
    url: "/products",
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-secondary/40">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=2400&q=80"
            alt="Outdoor furniture catalog"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/55" />
        </div>
        <div className="container-page relative flex min-h-[40vh] flex-col justify-end py-20 md:min-h-[50vh] md:py-28">
          <div className="max-w-3xl text-background fade-up">
            <BrandPill>Collections</BrandPill>
            <h1 className="mt-6 font-serif text-background">
              The full outdoor catalog.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85">
              {products.length} products across five collections, all available
              for OEM rebranding or co-development.
            </p>
          </div>
        </div>
      </section>

      <ProductsExplorer products={products} />
    </>
  );
}
