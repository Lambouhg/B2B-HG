"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const safe = images.length > 0 ? images : [];
  const current = safe[active] ?? safe[0];

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
        {current ? (
          <Image
            key={current}
            src={current}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover fade-up"
          />
        ) : null}
      </div>

      {safe.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {safe.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-md border-2 transition-colors",
                idx === active
                  ? "border-foreground"
                  : "border-transparent hover:border-border",
              )}
              aria-label={`Show image ${idx + 1}`}
              aria-pressed={idx === active}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
