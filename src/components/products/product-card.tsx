import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/content/products-data";
import { AddToInquiry } from "./add-to-inquiry";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative">
      <Link
        href={`/products/${product.category}/${product.slug}`}
        className="block"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
          <Image
            src={product.cover}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute right-3 top-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <AddToInquiry slug={product.slug} variant="icon" />
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-lg text-foreground leading-tight">
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
              {product.materials.join(" · ")}
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            MOQ {product.moq}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {product.blurb}
        </p>
      </Link>
    </article>
  );
}
